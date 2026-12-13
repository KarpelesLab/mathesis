//! Univariate polynomial forms hold the indeterminate, as Solve does.
//! Coefficient lists are always in ascending powers, including in number fields.

use puremp::{FactorOverField, Int, ModInt, Poly, Rational};

use super::{binding, eval, eval_bound, rat_vec};
use crate::ast::Expr;
use crate::error::{EResult, EvalError, err};
use crate::mpoly::MPoly;
use crate::solve::expr_to_poly;
use crate::value::{Value, as_int, from_mpoly, from_rational};

pub(super) fn coefficients(p: &Poly<Rational>) -> Value {
    Value::List(p.coeffs().iter().cloned().map(from_rational).collect())
}

fn variable(e: &Expr) -> EResult<&str> {
    match e {
        Expr::Symbol(x) if !super::RESERVED.contains(&x.as_str()) => Ok(x),
        _ => err("expected an indeterminate such as x"),
    }
}

fn free_symbol(e: &Expr) -> Option<&str> {
    match e {
        Expr::Symbol(s) if binding(s).is_none() => variable(e).ok(),
        Expr::Neg(x) => free_symbol(x),
        Expr::Bin(_, a, b) => free_symbol(a).or_else(|| free_symbol(b)),
        _ => None,
    }
}

fn read(e: &Expr, x: &str) -> EResult<Poly<Rational>> {
    if let Some(p) = expr_to_poly(e, x) {
        return Ok(p);
    }
    // Also accept saved polynomials, % and exact session coefficients.
    let v = if matches!(e, Expr::Call(_, _)) {
        eval(e)?
    } else {
        eval_bound(e, vec![(x.to_owned(), Value::Poly(MPoly::var(x)))])?
    };
    if let Value::Poly(p) = v {
        return p
            .as_univariate()
            .filter(|(name, _)| *name == x)
            .map(|(_, p)| p)
            .ok_or_else(|| EvalError(format!("expected a univariate polynomial in {x}")));
    }
    Ok(Poly::constant(crate::value::to_rational(&v)?))
}

fn polynomial(p: &Poly<Rational>, x: &str) -> Value {
    from_mpoly(MPoly::univariate(x, p.coeffs()))
}

/// Preserve the leading scalar, since puremp returns monic factors.
fn factors(p: &Poly<Rational>, x: &str, prime: Option<Int>) -> EResult<Vec<(Value, usize)>> {
    let (lead, factors) = if let Some(prime) = prime {
        if !prime.is_positive() || !prime.is_prime_bpsw() {
            return err("FactorList requires a prime modulus");
        }
        let coeffs = p
            .coeffs()
            .iter()
            .map(|c| {
                let inv = c.denominator().modinv(&prime).ok_or_else(|| {
                    EvalError("coefficient denominator is zero modulo the prime".into())
                })?;
                Ok(ModInt::new(c.numerator().mul(&inv), prime.clone()))
            })
            .collect::<EResult<_>>()?;
        let reduced = Poly::new(coeffs);
        let lift = |c: &ModInt| Rational::from_integer(c.to_int());
        let lead = reduced.leading().map(lift).unwrap_or(Rational::ZERO);
        let factors = reduced
            .factor()
            .into_iter()
            .map(|(f, k)| (Poly::new(f.coeffs().iter().map(lift).collect()), k))
            .collect();
        (lead, factors)
    } else {
        (p.leading().cloned().unwrap_or(Rational::ZERO), p.factor())
    };
    let mut terms = vec![(from_rational(lead), 1)];
    terms.extend(factors.into_iter().map(|(p, k)| (polynomial(&p, x), k)));
    Ok(terms)
}

pub(super) fn form(head: &str, args: &[Expr]) -> EResult<Value> {
    match (head, args) {
        ("Factor", [expr]) => {
            let stored;
            let (x, p) = if let Some(x) = free_symbol(expr) {
                (x, read(expr, x)?)
            } else {
                stored = eval(expr)?;
                match &stored {
                    Value::Poly(p) => p
                        .as_univariate()
                        .ok_or_else(|| EvalError("Factor needs a univariate polynomial".into()))?,
                    n => return super::factor(&as_int(n)?),
                }
            };
            let mut terms = factors(&p, x, None)?;
            if terms.len() == 1 {
                return Ok(terms.remove(0).0);
            }
            if matches!(&terms[0].0, Value::Int(n) if n.is_one()) {
                terms.remove(0);
            }
            Ok(Value::Factored {
                negative: false,
                factors: terms,
            })
        }
        ("CoefficientList", [p, x]) => Ok(coefficients(&read(p, variable(x)?)?)),
        ("FromCoefficientList", [c, x]) => {
            Ok(polynomial(&Poly::new(rat_vec(&eval(c)?)?), variable(x)?))
        }
        ("FactorList", [p, var]) | ("FactorList", [p, var, _]) => {
            let x = variable(var)?;
            let modulus = args.get(2).map(|m| as_int(&eval(m)?)).transpose()?;
            Ok(Value::List(
                factors(&read(p, x)?, x, modulus)?
                    .into_iter()
                    .map(|(p, k)| Value::List(vec![p, Value::Int(Int::from(k as u64))]))
                    .collect(),
            ))
        }
        ("PolynomialGCD" | "PolynomialQuotientRemainder", [a, b, var]) => {
            let x = variable(var)?;
            let (a, b) = (read(a, x)?, read(b, x)?);
            if head == "PolynomialGCD" {
                return Ok(polynomial(&a.gcd(&b), x));
            }
            if b.is_zero() {
                return err("division by the zero polynomial");
            }
            let (q, r) = a.div_rem(&b);
            Ok(Value::List(vec![polynomial(&q, x), polynomial(&r, x)]))
        }
        _ => err(format!(
            "invalid arguments for {head}, see the function reference"
        )),
    }
}
