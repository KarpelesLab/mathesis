//! Arithmetic in finite extensions and at a selected real algebraic root.
//! All coefficient vectors, including a defining polynomial, start at x^0.
use super::{arity, bounded, int_list, int_vec, rat_vec};
use crate::error::{EResult, EvalError, err};
use crate::value::{Value, alg, as_alg, as_int};
use puremp::{Algebraic, GaloisField, Poly};

pub(super) fn field(head: &str, args: &[Value]) -> EResult<Value> {
    arity(
        head,
        args,
        match head {
            "GFModulus" => 2,
            "GFAdd" | "GFSubtract" | "GFMultiply" | "GFDivide" | "GFPower" => 4,
            _ => 3,
        },
    )?;
    let p = as_int(&args[0])?;
    if !p.is_positive() || p.bit_len() > 16 {
        return err("expected a prime below 65536");
    }
    let f = if head == "GFModulus" {
        let k = bounded(&args[1], 12, "extension degree")?;
        if p.bit_len() > 6 && k > 1 {
            return err("automatic modulus search requires a prime below 64");
        }
        GaloisField::create(p, k)
    } else {
        let coeffs = int_vec(&args[1])?;
        if coeffs.len() > 33 {
            return err("maximum modulus degree is 32");
        }
        GaloisField::new(p, &coeffs)
    }
    .ok_or_else(|| {
        EvalError("need a prime and an irreducible monic polynomial of positive degree".into())
    })?;
    if head == "GFModulus" {
        return Ok(int_list(f.modulus().iter().cloned()));
    }
    let element = |v: &Value| {
        let cs = int_vec(v)?;
        if cs.len() > 256 {
            return err("at most 256 coefficients per element");
        }
        Ok(f.element(&cs))
    };
    let x = element(&args[2])?;
    let zero = || EvalError("division by zero in the finite field".into());
    let out = match head {
        "GFReduce" => x,
        "GFFrobenius" => f.frobenius(&x),
        "GFInverse" => x.inv().ok_or_else(zero)?,
        "GFPower" => {
            let n = as_int(&args[3])?;
            if n.bit_len() > 32 || n.is_negative() {
                return err("expected a nonnegative 32-bit exponent");
            }
            x.pow(&n)
        }
        "GFAdd" => x.add(&element(&args[3])?),
        "GFSubtract" => x.sub(&element(&args[3])?),
        "GFMultiply" => x.mul(&element(&args[3])?),
        "GFDivide" => x.mul(&element(&args[3])?.inv().ok_or_else(zero)?),
        _ => unreachable!(),
    };
    Ok(int_list(out.to_coefficients().iter().cloned()))
}

pub(super) fn algebraic(head: &str, args: &[Value]) -> EResult<Value> {
    arity(head, args, 2)?;
    if head == "RealRadical" {
        let n = bounded(&args[1], 32, "root index")? as u32;
        if n == 0 {
            return err("root index must be positive");
        }
        return Ok(alg(as_alg(&args[0])?.checked_rootn(n)?));
    }
    let coefficients = rat_vec(&args[0])?;
    if coefficients.len() > 33 {
        return err("maximum polynomial degree is 32");
    }
    let p = Poly::new(coefficients);
    if head == "AlgebraicRoot" {
        let i = bounded(&args[1], 32, "real root index")?
            .checked_sub(1)
            .ok_or_else(|| EvalError("root indices start at one".into()))?;
        if p.coeffs().len() < 2 {
            return err("expected a nonconstant polynomial");
        }
        return Algebraic::real_root_of(&p, i)
            .map(alg)
            .ok_or_else(|| EvalError("no such real root".into()));
    }
    let a = as_alg(&args[1])?;
    if head == "PolynomialSign" {
        Ok(Value::Int(a.sign_of(&p).into()))
    } else {
        Ok(alg(a.eval_polynomial(&p)))
    }
}
