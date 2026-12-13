//! Exact conversions between the notebook's rationals and puremp's other
//! number formats. Rounded binary results are returned as exact fractions so
//! their error can be measured in the next expression.

use puremp::{
    Decimal, Dyadic, Float, Int, Padic, RadixConverter, Rational, Rounding, RoundingMode,
};

use super::{arity, as_exact_rational, bounded, int_list, int_vec, option_text};
use crate::error::{EResult, EvalError, err};
use crate::value::{Value, as_int, from_rational, to_rational};

pub(super) fn base(head: &str, args: &[Value]) -> EResult<Value> {
    arity(head, args, 2)?;
    let radix = bounded(&args[1], 62, "base")? as u32;
    if radix < 2 {
        return err("base must be between 2 and 62");
    }
    if head == "BaseForm" {
        if matches!(&args[0], Value::List(_)) {
            let values = int_vec(&args[0])?;
            let max_bits = values.iter().map(Int::bit_len).max().unwrap_or(0);
            let converter = RadixConverter::new(radix, u64::from(max_bits));
            let mut converted = Vec::with_capacity(values.len());
            for n in values {
                let mut bytes = Vec::new();
                if n.is_negative() {
                    bytes.push(b'-');
                }
                converter.write_ascii(&n.magnitude_ref(), &mut bytes);
                converted.push(Value::Text(
                    String::from_utf8(bytes).expect("radix digits are ASCII"),
                ));
            }
            return Ok(Value::List(converted));
        }
        let mut out = String::new();
        to_rational(&args[0])?
            .write_radix(&mut out, radix)
            .map_err(|_| EvalError("cannot format this base".into()))?;
        return Ok(Value::Text(out));
    }
    match &args[0] {
        Value::List(xs) if matches!(xs.first(), Some(Value::Text(_))) => {
            let values = xs
                .iter()
                .map(|x| {
                    Int::from_str_radix(option_text(x)?, radix)
                        .map(Value::Int)
                        .map_err(|_| EvalError(format!("invalid base-{radix} integer")))
                })
                .collect::<EResult<_>>()?;
            Ok(Value::List(values))
        }
        Value::List(_) => {
            let mut n = Int::ZERO;
            for digit in int_vec(&args[0])? {
                if digit.is_negative() || digit >= Int::from(radix) {
                    return err("each digit must be nonnegative and smaller than the base");
                }
                n = n.mul_u64(radix.into()).add(&digit);
            }
            Ok(Value::Int(n))
        }
        v => Rational::from_str_radix(option_text(v)?, radix)
            .map(from_rational)
            .map_err(|_| EvalError(format!("invalid base-{radix} number"))),
    }
}

pub(super) fn bytes(head: &str, args: &[Value]) -> EResult<Value> {
    let [x, options @ ..] = args else {
        return err(format!("{head} needs an input"));
    };
    let little = match options
        .first()
        .map(option_text)
        .transpose()?
        .unwrap_or("BigEndian")
    {
        "LittleEndian" => true,
        "BigEndian" => false,
        _ => return err("byte order must be BigEndian or LittleEndian"),
    };
    let signed = match options {
        [_, Value::Bool(b)] => *b,
        [] | [_] => true,
        _ => {
            return err(
                "the optional third argument is True for signed bytes or False for unsigned",
            );
        }
    };
    if head == "IntegerBytes" {
        let n = as_int(x)?;
        let bytes = match (signed, little) {
            (false, _) if n.is_negative() => {
                return err("unsigned bytes require a nonnegative integer");
            }
            (false, false) => n.to_bytes_be(),
            (false, true) => n.to_bytes_le(),
            (true, false) => n.to_signed_bytes_be(),
            (true, true) => n.to_signed_bytes_le(),
        };
        Ok(int_list(bytes.into_iter().map(|b| Int::from(u32::from(b)))))
    } else {
        let Value::List(xs) = x else {
            return err("expected a list of bytes");
        };
        let bytes = xs
            .iter()
            .map(|v| bounded(v, 255, "byte").map(|b| b as u8))
            .collect::<EResult<Vec<_>>>()?;
        Ok(Value::Int(match (signed, little) {
            (false, false) => Int::from_bytes_be(&bytes),
            (false, true) => Int::from_bytes_le(&bytes),
            (true, false) => Int::from_signed_bytes_be(&bytes),
            (true, true) => Int::from_signed_bytes_le(&bytes),
        }))
    }
}

pub(super) fn decimal(head: &str, args: &[Value]) -> EResult<Value> {
    if head == "TerminatingDecimalQ" {
        arity(head, args, 1)?;
        return Ok(Value::Bool(
            Decimal::from_rational_exact(&to_rational(&args[0])?).is_some(),
        ));
    }
    let d = match args {
        [Value::Text(s)] => s
            .parse::<Decimal>()
            .map_err(|_| EvalError("invalid decimal string".into()))?,
        [x] => Decimal::from_rational_exact(&to_rational(x)?).ok_or_else(|| {
            EvalError("nonterminating decimal, supply a significant digit count".into())
        })?,
        [x, digits] | [x, digits, _] => {
            let digits = bounded(digits, 4096, "significant digits")? as u32;
            if digits == 0 {
                return err("significant digits must be positive");
            }
            let mode = match args
                .get(2)
                .map(option_text)
                .transpose()?
                .unwrap_or("HalfEven")
            {
                "HalfEven" => Rounding::HalfEven,
                "HalfUp" => Rounding::HalfUp,
                "HalfDown" => Rounding::HalfDown,
                "Floor" => Rounding::Floor,
                "Ceiling" => Rounding::Ceiling,
                "Down" => Rounding::Down,
                "Up" => Rounding::Up,
                _ => return err("use HalfEven, HalfUp, HalfDown, Floor, Ceiling, Down or Up"),
            };
            Decimal::from_rational(&as_exact_rational(x)?, digits, mode)
        }
        _ => {
            return err(format!(
                "{head} expects a number, optional significant digits and rounding mode"
            ));
        }
    };
    if head == "ScientificForm" {
        Ok(Value::Text(d.to_scientific_string()))
    } else if head == "EngineeringForm" {
        Ok(Value::Text(d.to_engineering_string()))
    } else if head == "DecimalParts" {
        Ok(int_list([
            d.coefficient().clone(),
            Int::from(d.exponent()),
            Int::from(d.precision()),
        ]))
    } else if d.exponent().unsigned_abs() > 4096 {
        Ok(Value::Text(d.to_exact_string()))
    } else {
        Ok(Value::Decimal(d.to_string()))
    }
}

pub(super) fn from_dyadic(args: &[Value]) -> EResult<Value> {
    arity("FromDyadicParts", args, 1)?;
    let Value::List(parts) = &args[0] else {
        return err("expected {numerator, scale}");
    };
    let [n, k] = parts.as_slice() else {
        return err("expected {numerator, scale}");
    };
    let scale = crate::value::to_i64(&as_int(k)?)?;
    if scale.unsigned_abs() > 1 << 24 {
        return err("dyadic scale is too large");
    }
    Ok(from_rational(Dyadic::new(as_int(n)?, scale).to_rational()))
}

pub(super) fn binary(head: &str, args: &[Value]) -> EResult<Value> {
    if head == "DyadicParts" {
        arity(head, args, 1)?;
        let d = Dyadic::try_from_rational(&as_exact_rational(&args[0])?)
            .ok_or_else(|| EvalError("the denominator must be a power of two".into()))?;
        return Ok(int_list([d.numerator().clone(), Int::from(d.scale())]));
    }
    let [x, bits, options @ ..] = args else {
        return err(format!("{head} expects a number and a bit count"));
    };
    let bits = bounded(bits, 16384, "precision")? as u64;
    let mode = match options {
        [] => RoundingMode::Nearest,
        [v] => match option_text(v)? {
            "Nearest" => RoundingMode::Nearest,
            "Down" => RoundingMode::TowardZero,
            "Up" => RoundingMode::AwayFromZero,
            "Floor" => RoundingMode::TowardNegative,
            "Ceiling" => RoundingMode::TowardPositive,
            _ => return err("use Nearest, Down, Up, Floor or Ceiling"),
        },
        _ => return err("expected one optional rounding mode"),
    };
    let r = as_exact_rational(x)?;
    let exact = if head == "BinaryRound" {
        if bits < 2 {
            return err("precision must be at least two bits");
        }
        Float::from_rational(&r, bits, mode).to_rational()
    } else {
        // Nearest rounds the original fraction directly, including subnormals.
        // Directed modes can compose two roundings in the same direction.
        let machine = match (bits, mode) {
            (32, RoundingMode::Nearest) => Dyadic::from_f32(r.to_f32()),
            (64, RoundingMode::Nearest) => Dyadic::from_f64(r.to_f64()),
            (32, _) => Dyadic::from_f32(Float::from_rational(&r, 24, mode).to_f32_round(mode)),
            (64, _) => Dyadic::from_f64(Float::from_rational(&r, 53, mode).to_f64_round(mode)),
            _ => return err("machine width must be 32 or 64"),
        };
        machine.map(|d| d.to_rational())
    };
    exact
        .map(from_rational)
        .ok_or_else(|| EvalError("nonfinite result at this width".into()))
}

pub(super) fn padic(head: &str, args: &[Value]) -> EResult<Value> {
    arity(head, args, if head == "PadicAbs" { 2 } else { 3 })?;
    let p = as_int(&args[1])?;
    if !p.is_positive() || !p.is_prime_bpsw() {
        return err("the p-adic base must be prime");
    }
    let precision = match args.get(2) {
        Some(n) => bounded(n, 4096, "precision")? as i64,
        None => 1,
    };
    if precision == 0 {
        return err("precision must be positive");
    }
    let x = Padic::from_rational(p, precision, &to_rational(&args[0])?);
    if head == "PadicAbs" {
        return Ok(from_rational(x.abs_value()));
    }
    let v = x
        .valuation()
        .ok_or_else(|| EvalError("zero has no finite p-adic valuation".into()))?;
    Ok(Value::List(vec![
        Value::Int(Int::from(v)),
        int_list(x.digits()),
    ]))
}
