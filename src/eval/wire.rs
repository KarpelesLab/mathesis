//! One complete, typed puremp message per notebook byte list. Numerical
//! values use their native representations unless an explicit type is given.
use super::{arity, bounded, int_list, int_matrix, matrix_to_value, option_text, rat_matrix};
use crate::error::{EResult, EvalError, err};
use crate::value::{self, Value, as_int, from_rational, to_float, to_rational};
use puremp::{
    Complex, Decimal, Dyadic, Float, Int, Interval, Limits, Matrix, ModInt, Nat, Rational,
    RoundingMode, Wire,
};

const LIMITS: Limits = Limits::new(65536, 65536, 4096);

fn encode(v: &Value, tag: Option<&str>) -> EResult<Vec<u8>> {
    let bytes = match (v, tag) {
        (Value::Int(n), None | Some("Int")) => n.to_wire_bytes(),
        (Value::Int(n), Some("Nat")) if !n.is_negative() => n.magnitude().to_wire_bytes(),
        (Value::Ratio(q), None) => q.to_wire_bytes(),
        (_, Some("Rational")) => to_rational(v)?.to_wire_bytes(),
        (Value::Real(x) | Value::Sym { val: x, .. }, None) => x.to_wire_bytes(),
        (_, Some("Float")) => to_float(v)?.to_wire_bytes(),
        (Value::Cplx(z), None) => z.to_wire_bytes(),
        (Value::CplxReal(z), None) => z.to_wire_bytes(),
        (Value::List(_), None) => match int_matrix(v) {
            Ok(rows) => Matrix::from_rows(rows).to_wire_bytes(),
            Err(_) => rat_matrix(v)?.to_wire_bytes(),
        },
        (_, Some("Dyadic")) => Dyadic::try_from_rational(&to_rational(v)?)
            .ok_or_else(|| EvalError("the denominator must be a power of two".into()))?
            .to_wire_bytes(),
        (Value::Text(s), Some("Decimal")) => LIMITS.parse_decimal(s)?.to_wire_bytes(),
        (_, Some("Decimal")) => Decimal::from_rational_exact(&to_rational(v)?)
            .ok_or_else(|| EvalError("expected a terminating decimal".into()))?
            .to_wire_bytes(),
        (Value::List(pair), Some("ModInt")) if pair.len() == 2 => {
            ModInt::checked_new(as_int(&pair[0])?, as_int(&pair[1])?)?.to_wire_bytes()
        }
        (Value::List(pair), Some("Interval")) if pair.len() == 2 => {
            let lo = to_rational(&pair[0])?;
            let hi = to_rational(&pair[1])?;
            if lo > hi {
                return err("interval endpoints must be in increasing order");
            }
            Interval::new(
                Float::from_rational(&lo, 128, RoundingMode::TowardNegative),
                Float::from_rational(&hi, 128, RoundingMode::TowardPositive),
                128,
            )
            .to_wire_bytes()
        }
        _ => {
            return err(
                "expected a number, an exact real matrix or a value matching the named wire type",
            );
        }
    };
    if bytes.len() > LIMITS.max_input_bytes {
        return err("wire message exceeds 65536 bytes");
    }
    Ok(bytes)
}

fn read<T: Wire>(bytes: &[u8]) -> EResult<T> {
    T::from_wire_bytes_with_limits(bytes, &LIMITS)
        .map_err(|e| EvalError(format!("invalid or oversized puremp message ({e})")))
}

fn decode(bytes: &[u8]) -> EResult<Value> {
    // Select the reader using the public v1 type descriptor. The reader
    // validates the whole message, including prefix, tag and trailing bytes.
    Ok(match bytes.get(3..) {
        Some([1, ..]) => Value::Int(Int::from(read::<Nat>(bytes)?)),
        Some([2, ..]) => Value::Int(read(bytes)?),
        Some([3, ..]) => from_rational(read(bytes)?),
        Some([4, ..]) => from_rational(read::<Decimal>(bytes)?.to_rational()),
        Some([5, ..]) => value::real(read(bytes)?)?,
        Some([6, ..]) => {
            let m = read::<ModInt>(bytes)?;
            int_list([m.to_int(), m.modulus()])
        }
        Some([7, ..]) => from_rational(read::<Dyadic>(bytes)?.to_rational()),
        Some([8, ..]) => super::enclosures::result(&read::<Interval>(bytes)?, false)?,
        Some([16, 2, ..]) => {
            let z = read::<Complex<Int>>(bytes)?;
            value::from_complex(Complex::new(
                Rational::from_integer(z.re),
                Rational::from_integer(z.im),
            ))
        }
        Some([16, 3, ..]) => value::from_complex(read(bytes)?),
        Some([16, 5, ..]) => value::from_complex_float(read(bytes)?)?,
        Some([17, 2, ..]) => {
            let a = read::<Matrix<Int>>(bytes)?;
            check_dimensions(&a)?;
            value::integer_matrix(&a)
        }
        Some([17, 3, ..]) => {
            let a = read::<Matrix<Rational>>(bytes)?;
            check_dimensions(&a)?;
            matrix_to_value(&a)
        }
        _ => return err("expected a supported puremp number or matrix message"),
    })
}

fn check_dimensions<T>(a: &Matrix<T>) -> EResult<()> {
    // An empty encoded matrix could otherwise declare arbitrarily many rows.
    if a.rows() == 0 || a.cols() == 0 {
        return err("expected a matrix with non-empty rows");
    }
    Ok(())
}

pub(super) fn call(head: &str, args: &[Value]) -> EResult<Value> {
    if head == "WireBytes" {
        let [v, opts @ ..] = args else {
            return err("WireBytes expects a value and optional type name");
        };
        if opts.len() > 1 {
            return err("expected at most one wire type");
        }
        let tag = opts.first().map(option_text).transpose()?;
        let bytes = encode(v, tag)?;
        return Ok(int_list(bytes.into_iter().map(Int::from)));
    }
    arity(head, args, 1)?;
    let Value::List(items) = &args[0] else {
        return err("expected a byte list");
    };
    if items.len() > LIMITS.max_input_bytes {
        return err("wire message exceeds 65536 bytes");
    }
    let bytes = items
        .iter()
        .map(|v| bounded(v, 255, "byte").map(|n| n as u8))
        .collect::<EResult<Vec<_>>>()?;
    decode(&bytes)
}
