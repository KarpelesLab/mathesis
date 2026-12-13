//! Taylor arithmetic on held expressions. Try exact coefficients first,
//! then use the floating-point recurrences for irrational centers or values.
use super::{bounded, eval};
use crate::ast::{Expr, Op};
use crate::error::{EResult, EvalError, err};
use crate::value::{self, Value};
use puremp::{Taylor, TaylorCoefficient};

fn expand<T: TaylorCoefficient>(
    expr: &Expr,
    var: &str,
    center: &T,
    n: usize,
    convert: fn(&Value) -> EResult<T>,
) -> EResult<Taylor<T>> {
    let child = |e| expand(e, var, center, n, convert);
    let constant = |v| Taylor::constant(v, n);
    let result = match expr {
        Expr::Symbol(name) if name == var => return Ok(Taylor::variable(center.clone(), n)),
        Expr::Symbol(_) | Expr::Int(_) | Expr::Decimal { .. } | Expr::Last => {
            return Ok(constant(convert(&eval(expr)?)?));
        }
        Expr::Neg(e) => {
            return Ok(constant(convert(&Value::Int(puremp::Int::ZERO))?).sub(&child(e)?));
        }
        Expr::Bin(Op::Pow, a, b) => return Ok(child(a)?.pow(super::natural(&eval(b)?)?)),
        Expr::Bin(op, a, b) => {
            let (a, b) = (child(a)?, child(b)?);
            match op {
                Op::Add => return Ok(a.add(&b)),
                Op::Sub => return Ok(a.sub(&b)),
                Op::Mul => return Ok(a.mul(&b)),
                Op::Div => a.checked_div(&b),
                _ => return err("expected an arithmetic expression"),
            }
        }
        Expr::Call(head, args) if args.len() == 1 => {
            let a = child(&args[0])?;
            match head.as_str() {
                "Exp" => a.exp(),
                "Sin" => a.sin(),
                "Cos" => a.cos(),
                "Log" => a.ln(),
                "Sqrt" => a.sqrt(),
                "Tan" => a.sin_cos().and_then(|(s, c)| s.checked_div(&c)),
                _ => return err("supported series functions are Exp, Sin, Cos, Tan, Log and Sqrt"),
            }
        }
        _ => return err("expected an arithmetic expression"),
    };
    result.map_err(|e| EvalError(format!("cannot expand at this point ({e})")))
}

pub(super) fn form(head: &str, args: &[Expr]) -> EResult<Value> {
    let [expr, Expr::List(spec)] = args else {
        return err(format!(
            "{head} expects an expression and {{x, center, order}}"
        ));
    };
    let [Expr::Symbol(x), center, n] = spec.as_slice() else {
        return err("expected {x, center, order}");
    };
    let n = bounded(&eval(n)?, 128, "order")?;
    let a = eval(center)?;
    if let Ok(q) = value::to_rational(&a)
        && let Ok(series) = expand(expr, x, &q, n, value::to_rational)
    {
        return Ok(if head == "TaylorCoefficients" {
            Value::List(
                series
                    .coefficients()
                    .iter()
                    .cloned()
                    .map(value::from_rational)
                    .collect(),
            )
        } else {
            value::from_rational(series.derivative(n).unwrap())
        });
    }
    let series = expand(expr, x, &value::to_float(&a)?, n, value::to_float)?;
    Ok(if head == "TaylorCoefficients" {
        Value::List(
            series
                .coefficients()
                .iter()
                .cloned()
                .map(Value::Real)
                .collect(),
        )
    } else {
        Value::Real(series.derivative(n).unwrap())
    })
}
