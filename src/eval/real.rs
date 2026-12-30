//! Bridge puremp's own real-function registry. Names, parameter order and
//! evaluation all come from the linked version, including optional modules.
use super::{arity, bounded, int_vec, option_text};
use crate::error::{EResult, EvalError, err};
use crate::value::{NEAR, Value, WORK_BITS, as_int, from_rational, to_float};
use puremp::{Float, RationalApproximation, RealFunction};

pub(super) fn constant(name: &str) -> Option<(&'static str, &'static str)> {
    Some(match name {
        "Tau" => ("tau", r"\tau"),
        "SqrtPi" => ("sqrt_pi", r"\sqrt{\pi}"),
        "InvPi" => ("inv_pi", r"\pi^{-1}"),
        "GoldenRatio" => ("golden_ratio", r"\varphi"),
        "Apery" => ("apery", r"\zeta(3)"),
        "Glaisher" => ("glaisher", "A"),
        "Khinchin" => ("khinchin", "K"),
        "Ln2" => ("ln2", r"\ln 2"),
        _ => return None,
    })
}

pub(super) fn symbol(name: &str) -> EResult<Value> {
    let (id, tex) =
        constant(name).ok_or_else(|| EvalError(format!("undefined symbol `{name}`")))?;
    Ok(Value::Sym {
        text: name.into(),
        tex: tex.into(),
        val: lookup(id)?.evaluate(&[], WORK_BITS, NEAR)?,
    })
}

fn lookup(id: &str) -> EResult<RealFunction> {
    RealFunction::get(id)
        .ok_or_else(|| EvalError(format!("unknown real function {id}, try RealFunctions[]")))
}

pub(super) fn call(head: &str, args: &[Value]) -> EResult<Value> {
    match head {
        "RealFunctions" => {
            let query = match args {
                [] => "",
                [s] => option_text(s)?,
                _ => return err("expected an optional search string"),
            };
            Ok(Value::List(
                RealFunction::ALL
                    .iter()
                    .filter(|f| f.name().contains(query))
                    .map(|f| Value::Text(format!("{}({})", f.name(), f.parameters().join(", "))))
                    .collect(),
            ))
        }
        "RealFunction" => {
            let (name, values, bits) = match args {
                [id, Value::List(v)] => (id, v, 128),
                [id, Value::List(v), p] => {
                    (id, v, bounded(p, WORK_BITS, "precision in bits")? as u64)
                }
                _ => return err("expected RealFunction[\"name\", {arguments}, bits]"),
            };
            let f = lookup(option_text(name)?)?;
            arity(f.name(), values, f.parameters().len())?;
            let inputs = values
                .iter()
                .zip(f.parameters())
                .map(|(x, key)| {
                    if matches!(*key, "n" | "d") && as_int(x)?.bit_len() > 16 {
                        return err("index magnitude must be smaller than 65536");
                    }
                    to_float(x)
                })
                .collect::<EResult<Vec<_>>>()?;
            let y = f.evaluate(&inputs, bits, NEAR)?;
            if !y.is_finite() {
                return err("non-finite result");
            }
            Ok(Value::Real(y))
        }
        "PiDigits" | "PiHexDigits" => {
            arity(head, args, 1)?;
            let n = bounded(&args[0], 16384, "places")? as u32;
            Ok(Value::Text(if head == "PiDigits" {
                Float::pi_digits(n)?
            } else {
                Float::pi_hex_digits(n)?
            }))
        }
        "PiHexBlock" => {
            arity(head, args, 2)?;
            let start = bounded(&args[0], 65536, "offset")? as u64;
            let n = bounded(&args[1], 256, "digits")? as u32;
            Ok(Value::Text(Float::pi_hex_block(start, n)?))
        }
        "BestFraction" | "FractionError" => {
            arity(head, args, 2)?;
            let a =
                RationalApproximation::for_constant(option_text(&args[0])?, &as_int(&args[1])?)?;
            Ok(if head == "BestFraction" {
                from_rational(a.value)
            } else {
                Value::List(vec![
                    from_rational(a.error_lower),
                    from_rational(a.error_upper),
                ])
            })
        }
        "VerifyMachin" => {
            arity(head, args, 2)?;
            let ns = int_vec(&args[0])?
                .iter()
                .map(|n| {
                    n.to_i64()
                        .ok_or_else(|| EvalError("denominator too large".into()))
                })
                .collect::<EResult<Vec<_>>>()?;
            Ok(Value::Bool(puremp::pi::verify_machin(
                &ns,
                &int_vec(&args[1])?,
            )?))
        }
        _ => unreachable!(),
    }
}
