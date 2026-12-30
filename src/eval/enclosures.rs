//! Held expressions over closed intervals. Converting a rounded scalar to a
//! point here would silently lose the enclosure, so constants and literals
//! are rounded outwards and domain crossings are reported to the caller.
use super::{arity, eval};
use crate::ast::{Expr, Op};
use crate::error::{EResult, EvalError, err};
use crate::value::{Value, as_int, from_rational, to_rational};
use puremp::{
    Ball, Float, Interval, Rational,
    RoundingMode::{TowardNegative, TowardPositive},
};

const PRECISION: u64 = 128;

fn interval(a: Rational, b: Rational, ball: bool) -> EResult<Interval> {
    let (lo, hi) = if ball {
        if b.is_negative() {
            return err("radius must be nonnegative");
        }
        (a.sub(&b), a.add(&b))
    } else {
        if a > b {
            return err("lower endpoint exceeds upper endpoint");
        }
        (a, b)
    };
    Ok(Interval::new(
        Float::from_rational(&lo, PRECISION, TowardNegative),
        Float::from_rational(&hi, PRECISION, TowardPositive),
        PRECISION,
    ))
}

pub(super) fn result(iv: &Interval, ball: bool) -> EResult<Value> {
    let b;
    let (x, y) = if ball {
        b = Ball::from_interval(iv, PRECISION);
        (b.midpoint(), b.radius())
    } else {
        (iv.lower(), iv.upper())
    };
    let exact = |v: &Float| {
        if v.exponent().is_some_and(|e| e.unsigned_abs() > 65536) {
            return err("endpoint too large for exact display");
        }
        v.to_rational()
            .map(from_rational)
            .ok_or_else(|| EvalError("unbounded result".into()))
    };
    Ok(Value::List(vec![exact(x)?, exact(y)?]))
}

pub(super) fn convert(head: &str, args: &[Value]) -> EResult<Value> {
    let ball = head == "BallInterval";
    let pair = match args {
        [Value::List(pair)] => pair.as_slice(),
        _ => args,
    };
    arity(head, pair, 2)?;
    result(
        &interval(to_rational(&pair[0])?, to_rational(&pair[1])?, ball)?,
        !ball,
    )
}

pub(super) fn form(head: &str, args: &[Expr]) -> EResult<Value> {
    let Some((expr, specs)) = args.split_first() else {
        return err("missing expression");
    };
    let ball = head == "BallBounds";
    let mut vars = Vec::new();
    for spec in specs {
        let Expr::List(xs) = spec else {
            return err("expected {variable, a, b}");
        };
        let [Expr::Symbol(name), a, b] = xs.as_slice() else {
            return err("expected {variable, a, b}");
        };
        if super::reserved(name) || vars.iter().any(|(n, _)| *n == name.as_str()) {
            return err("expected a distinct nonreserved variable");
        }
        vars.push((
            name.as_str(),
            interval(to_rational(&eval(a)?)?, to_rational(&eval(b)?)?, ball)?,
        ));
    }
    result(&range(expr, &vars, PRECISION)?, ball)
}

pub(super) fn range(expr: &Expr, vars: &[(&str, Interval)], bits: u64) -> EResult<Interval> {
    let sub = |e: &Expr| range(e, vars, bits);
    if let Expr::Symbol(name) = expr
        && let Some((_, interval)) = vars.iter().find(|(n, _)| *n == name)
    {
        return Ok(interval.clone());
    }
    let out = match expr {
        Expr::Symbol(name) if name == "Pi" || name == "E" => {
            let f = if name == "Pi" {
                Float::checked_pi
            } else {
                Float::checked_e
            };
            Interval::new(f(bits, TowardNegative)?, f(bits, TowardPositive)?, bits)
        }
        Expr::Int(_) | Expr::Decimal { .. } | Expr::Symbol(_) | Expr::Last => {
            Interval::from_rational(&to_rational(&eval(expr)?)?, bits)
        }
        Expr::Neg(x) => sub(x)?.neg(),
        Expr::Bin(Op::Pow, x, n) => {
            if !matches!(n.as_ref(), Expr::Int(_))
                && !matches!(n.as_ref(),Expr::Neg(i) if matches!(i.as_ref(),Expr::Int(_)))
            {
                return err("interval powers need an integer literal exponent");
            }
            let k = as_int(&eval(n)?)?
                .to_i64()
                .filter(|n| n.unsigned_abs() <= 4096)
                .ok_or_else(|| EvalError("power must be between -4096 and 4096".into()))?;
            sub(x)?.checked_powi(k)?
        }
        Expr::Bin(op, a, b) => {
            let (x, y) = (sub(a)?, sub(b)?);
            match op {
                Op::Add => x.add(&y),
                Op::Sub => x.sub(&y),
                Op::Mul => x.mul(&y),
                Op::Div => x
                    .checked_div(&y)
                    .ok_or_else(|| EvalError("divisor contains zero".into()))?,
                _ => return err("expected interval arithmetic"),
            }
        }
        Expr::Call(head, args) if args.len() == 1 => {
            let x = sub(&args[0])?;
            match head.as_str() {
                "Abs" => x.checked_abs()?,
                "Sqrt" => {
                    if x.lower().is_sign_negative() && !x.lower().is_zero() {
                        return err("negative square root in range");
                    }
                    x.sqrt()
                }
                "Exp" => x.checked_exp()?,
                "Log" => x.checked_ln()?,
                "Sin" => x.checked_sin()?,
                "Cos" => x.checked_cos()?,
                "Tan" => x.checked_tan()?,
                "ArcSin" => x.checked_asin()?,
                "ArcCos" => x.checked_acos()?,
                "ArcTan" => x.checked_atan()?,
                "Sinh" => x.checked_sinh()?,
                "Cosh" => x.checked_cosh()?,
                "Tanh" => x.checked_tanh()?,
                "ArcSinh" => x.checked_asinh()?,
                "ArcCosh" => x.checked_acosh()?,
                "ArcTanh" => x.checked_atanh()?,
                "Erf" => x.checked_erf()?,
                "Erfc" => x.checked_erfc()?,
                "Gamma" => x.checked_gamma()?,
                "LogGamma" => x.checked_ln_gamma()?,
                "Zeta" => x.checked_zeta()?,
                _ => return err(format!("no interval extension for {head}")),
            }
        }
        _ => return err("expected arithmetic or a unary interval function"),
    };
    if !out.lower().is_finite() || !out.upper().is_finite() {
        return err("unbounded result");
    }
    Ok(out)
}
