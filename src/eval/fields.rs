//! Number fields and ideals. Retain the field even on a constant result:
//! the trace and norm of a rational depend on the extension degree.

use puremp::{Ideal, Int, NumberField, NumberFieldElement, Order, Poly, Rational};

use super::{
    arity, bounded, int_list, matrix_to_value, option_text, polynomial::coefficients, rat_vec,
};
use crate::ast::Op;
use crate::error::{EResult, EvalError, err};
use crate::value::{self, Value, WORK_BITS, as_int, from_rational, to_i64, to_rational};

fn field(v: &Value) -> EResult<NumberField> {
    match v {
        Value::Field(a) => Ok(a.field()),
        _ => NumberField::new(Poly::new(rat_vec(v)?)).ok_or_else(|| {
            EvalError("a number field needs a nonconstant irreducible rational polynomial".into())
        }),
    }
}

fn order(k: &NumberField) -> EResult<Order> {
    if !k
        .defining_polynomial()
        .coeffs()
        .iter()
        .all(Rational::is_integer)
    {
        return err(
            "the monic defining polynomial must have integer coefficients for ring-of-integers calculations",
        );
    }
    Ok(k.maximal_order())
}

fn element(a: NumberFieldElement) -> Value {
    Value::Field(Box::new(a))
}

fn ideal(a: Ideal) -> Value {
    Value::Ideal(Box::new(a))
}

fn lift(k: &NumberField, a: &Value) -> EResult<NumberFieldElement> {
    match a {
        Value::Field(x) if k.defining_polynomial() == x.field().defining_polynomial() => {
            Ok(*x.clone())
        }
        Value::Field(_) => err("cannot combine elements of different number fields"),
        _ => Ok(k.from_rational(to_rational(a)?)),
    }
}

pub(super) fn binary(op: Op, left: &Value, right: &Value) -> EResult<Value> {
    if let Value::Ideal(a) = left {
        if op == Op::Pow {
            return Ok(ideal(a.pow(bounded(right, 1_000_000, "ideal exponent")?)));
        }
        let Value::Ideal(b) = right else {
            return err("expected two ideals");
        };
        if a.order().field().defining_polynomial() != b.order().field().defining_polynomial() {
            return err("cannot combine ideals of different number fields");
        }
        return match op {
            Op::Add => Ok(ideal(a.add(b))),
            Op::Mul => Ok(ideal(a.mul(b))),
            Op::Eq => Ok(Value::Bool(a.equals(b))),
            Op::Ne => Ok(Value::Bool(!a.equals(b))),
            Op::Ge => Ok(Value::Bool(a.contains(b))),
            Op::Le => Ok(Value::Bool(b.contains(a))),
            _ => {
                err("ideals support +, *, nonnegative powers, equality and containment (>= or <=)")
            }
        };
    }
    let k = match (left, right) {
        (Value::Field(a), _) | (_, Value::Field(a)) => a.field(),
        _ => return err("expected a number field element or two ideals"),
    };
    let a = lift(&k, left)?;
    if op == Op::Pow {
        let e = to_i64(&as_int(right)?)?;
        if e == i64::MIN || (e < 0 && a.is_zero()) {
            return err("invalid number field exponent or division by zero");
        }
        return Ok(element(a.pow(e)));
    }
    let b = lift(&k, right)?;
    match op {
        Op::Add => Ok(element(a.add(&b))),
        Op::Sub => Ok(element(a.sub(&b))),
        Op::Mul => Ok(element(a.mul(&b))),
        Op::Div if b.is_zero() => err("division by zero"),
        Op::Div => Ok(element(a.div(&b))),
        Op::Eq => Ok(Value::Bool(a == b)),
        Op::Ne => Ok(Value::Bool(a != b)),
        _ => err("a number field has no chosen real ordering"),
    }
}

pub(super) fn properties(head: &str, args: &[Value]) -> EResult<Value> {
    let [input, options @ ..] = args else {
        return err(format!("{head} expects a number field"));
    };
    let k = field(input)?;
    match (head, options) {
        ("NumberField", []) => Ok(element(k.generator())),
        ("NumberField", [cs]) => Ok(element(k.element(Poly::new(rat_vec(cs)?)))),
        ("FieldSignature", []) => {
            let (r, s) = k.signature();
            Ok(int_list([Int::from(r as u64), Int::from(s as u64)]))
        }
        ("PolynomialDiscriminant", []) => Ok(from_rational(k.discriminant())),
        ("FieldDiscriminant", []) => Ok(Value::Int(order(&k)?.discriminant())),
        ("IntegralBasis", []) => Ok(matrix_to_value(&order(&k)?.integral_basis())),
        ("FieldIndex", []) => Ok(Value::Int(order(&k)?.index())),
        ("PrimeIdealFactors", [p]) => {
            let p = as_int(p)?;
            if !p.is_prime_bpsw() {
                return err("expected a positive rational prime");
            }
            let factors = order(&k)?.factor_prime(&p);
            Ok(Value::List(
                factors
                    .into_iter()
                    .map(|(prime, e)| {
                        Value::List(vec![
                            ideal(prime.ideal().clone()),
                            Value::Int(Int::from(e as u64)),
                            Value::Int(Int::from(prime.residue_degree() as u64)),
                            Value::Int(prime.norm()),
                        ])
                    })
                    .collect(),
            ))
        }
        ("ClassGroup" | "ClassNumber", [] | [_]) => {
            let o = order(&k)?;
            let group = match options.first().map(option_text).transpose()? {
                None => o.class_group(),
                Some("Buchmann") => o.class_group_buchmann(),
                _ => {
                    return err("the optional class group method is Buchmann for quadratic fields");
                }
            }
            .ok_or_else(|| {
                EvalError("class group unavailable for this field or search budget".into())
            })?;
            if head == "ClassNumber" {
                Ok(Value::Int(group.class_number))
            } else {
                Ok(int_list(group.invariant_factors))
            }
        }
        ("UnitGroup", []) => {
            let u = order(&k)?.unit_group();
            Ok(Value::List(vec![
                Value::Int(Int::from(u.rank() as u64)),
                Value::Int(u.torsion_order()),
                element(u.torsion_generator()),
                Value::List(u.fundamental_units().iter().cloned().map(element).collect()),
            ]))
        }
        ("FundamentalUnit", []) => {
            order(&k)?;
            k.fundamental_unit()
                .map(element)
                .ok_or_else(|| EvalError("expected a real quadratic field".into()))
        }
        ("Regulator", []) => {
            let r = order(&k)?.unit_group().regulator(WORK_BITS);
            if !r.is_finite() {
                return err("regulator unavailable for this field");
            }
            value::real(r)
        }
        _ => err(format!("invalid arguments for {head}")),
    }
}

pub(super) fn inspect(head: &str, args: &[Value]) -> EResult<Value> {
    arity(head, args, 1)?;
    if head == "IdealNorm" {
        let Value::Ideal(a) = &args[0] else {
            return err("expected an ideal");
        };
        return Ok(Value::Int(a.norm()));
    }
    let Value::Field(a) = &args[0] else {
        return err("expected an element of NumberField");
    };
    Ok(match head {
        "FieldNorm" => from_rational(a.norm()),
        "FieldTrace" => from_rational(a.trace()),
        "FieldCoordinates" => coefficients(a.poly()),
        "FieldMatrix" => matrix_to_value(&a.mul_matrix()),
        "FieldMinimalPolynomial" => coefficients(&a.min_poly()),
        "FieldCharacteristicPolynomial" => coefficients(&a.char_poly()),
        "AlgebraicIntegerQ" => Value::Bool(a.is_algebraic_integer()),
        "FieldEmbeddings" => Value::List(
            a.embeddings(WORK_BITS)
                .into_iter()
                .map(value::from_complex_float)
                .collect::<EResult<_>>()?,
        ),
        "PrincipalIdeal" => {
            if a.is_zero() || !a.is_algebraic_integer() {
                return err("the generator must be a nonzero algebraic integer");
            }
            let k = a.field();
            let mut coords = a.poly().coeffs().to_vec();
            coords.resize(k.degree(), Rational::ZERO);
            ideal(order(&k)?.principal_ideal(&coords))
        }
        _ => unreachable!(),
    })
}
