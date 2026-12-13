//! Exact integer and rational tools. Keep "no solution" separate from
//! incomplete searches, and never send invalid arguments to panicking APIs.

use puremp::{Int, Primality, Rational, ShortestEgyptian, dlog::IndexCalculus};

use super::{arity, bounded, int_list, natural, option_text};
use crate::error::{EResult, EvalError, err};
use crate::value::{Value, as_int, from_rational, to_rational};

pub(super) fn unary(head: &str, args: &[Value]) -> EResult<Value> {
    arity(head, args, 1)?;
    let n = as_int(&args[0])?;
    let jacobsthal_error = || {
        EvalError("Jacobsthal search needs a nonzero integer with at most 24 distinct prime factors, and a nonempty run for a witness".into())
    };
    Ok(match head {
        "CarmichaelLambda" => {
            if !n.is_positive() {
                return err("CarmichaelLambda expects a positive integer");
            }
            Value::Int(n.carmichael_lambda())
        }
        "PrimitiveRoot" => Value::Int(
            n.primitive_root()
                .ok_or_else(|| EvalError("no primitive root for this modulus".into()))?,
        ),
        "PrimitiveRootList" => int_list(n.primitive_root_list()),
        "InverseTotient" => int_list(n.inverse_totient()),
        "TotientQ" => Value::Bool(n.is_totient()),
        "Jacobsthal" => Value::Int(n.jacobsthal().ok_or_else(jacobsthal_error)?),
        "JacobsthalWitness" => Value::Int(n.jacobsthal_witness().ok_or_else(jacobsthal_error)?),
        "JacobsthalPrimorial" => {
            let k = bounded(&args[0], Int::JACOBSTHAL_MAX_PRIMES as u64, "prime count")?;
            Value::Int(Int::jacobsthal_primorial(k as u32).ok_or_else(jacobsthal_error)?)
        }
        "PerfectSquareQ" => Value::Bool(n.is_perfect_square()),
        "PerfectPowerQ" => Value::Bool(n.is_perfect_power()),
        "ProvePrime" => match puremp::prove_prime(&n) {
            Primality::Prime(cert) if cert.verify(&n) => Value::Bool(true),
            Primality::Composite => Value::Bool(false),
            _ => {
                return err("ProvePrime could not verify a certificate. Primality remains unknown");
            }
        },
        "FactorGNFS" => {
            let (p, q) = n
                .factor_gnfs()
                .ok_or_else(|| EvalError("GNFS found no nontrivial split".into()))?;
            int_list([p, q])
        }
        "BitNot" => Value::Int(n.not()),
        "BitCount" => Value::Int(Int::from(n.count_ones().ok_or_else(|| {
            EvalError("negative numbers have infinitely many one bits".into())
        })?)),
        _ => unreachable!(),
    })
}

pub(super) fn binary(head: &str, args: &[Value]) -> EResult<Value> {
    arity(head, args, 2)?;
    let a = as_int(&args[0])?;
    let b = as_int(&args[1])?;
    let result = match head {
        "MultiplicativeOrder" => a.multiplicative_order(&b).ok_or_else(|| {
            EvalError("the base must be invertible modulo a positive modulus".into())
        })?,
        "KroneckerSymbol" => Int::from(a.kronecker(&b)),
        "HammingDistance" => Int::from(
            a.hamming_distance(&b)
                .ok_or_else(|| EvalError("opposite signs differ in infinitely many bits".into()))?,
        ),
        _ => unreachable!(),
    };
    Ok(Value::Int(result))
}

pub(super) fn root(head: &str, args: &[Value]) -> EResult<Value> {
    let [n, rest @ ..] = args else {
        return err(format!("{head} expects n and an optional degree"));
    };
    let n = as_int(n)?;
    let k = match rest {
        [] => 2,
        [k] => natural(k)?,
        _ => return err(format!("{head} expects n and an optional degree")),
    };
    if k == 0 || (n.is_negative() && k.is_multiple_of(2)) {
        return err("root degree must be positive and must be odd for negative numbers");
    }
    if head == "IntegerRoot" {
        Ok(Value::Int(n.root(k)))
    } else {
        let (r, rem) = n.root_rem(k);
        Ok(int_list([r, rem]))
    }
}

pub(super) fn bit(head: &str, args: &[Value]) -> EResult<Value> {
    let mode = match args {
        [_, _] => "Floor",
        [_, _, v] if matches!(head, "BitShiftRight" | "BitRemainder") => option_text(v)?,
        _ => {
            return err(format!(
                "{head} expects an integer and bit position or shift"
            ));
        }
    };
    let mut n = as_int(&args[0])?;
    let k = natural(&args[1])?;
    // Read-only operations accept wide positions. Beyond the magnitude the
    // two's-complement sign bit repeats. Avoid narrowing a u64 limb index on wasm.
    if matches!(head, "BitGet" | "BitScan0" | "BitScan1") && k >= u64::from(n.bit_len()) {
        let one = n.is_negative();
        if head == "BitGet" {
            return Ok(Value::Int(Int::from(u32::from(one))));
        }
        if one == (head == "BitScan1") {
            return Ok(Value::Int(Int::from(k)));
        }
        return err("no matching bit at or above this position");
    }
    if matches!(head, "BitShiftRight" | "BitRemainder") {
        let divisor_shift = k.min(u64::from(n.bit_len()) + 1);
        let result = match (head, mode) {
            ("BitShiftRight", "Floor") => n.div_2k_floor(divisor_shift),
            ("BitShiftRight", "Ceiling") => n.div_2k_ceil(divisor_shift),
            ("BitShiftRight", "Down") => n.div_2k_trunc(divisor_shift),
            ("BitRemainder", "Down") => n.rem_2k_trunc(divisor_shift),
            ("BitRemainder", "Floor") if !n.is_negative() => n.mod_2k(divisor_shift),
            ("BitRemainder", "Floor") if k <= 1 << 24 => n.mod_2k(k),
            ("BitRemainder", "Floor") => return err("remainder would be too large"),
            _ => return err("use Floor or Down, or Ceiling for BitShiftRight"),
        };
        return Ok(Value::Int(result));
    }
    if k > 1 << 24 && !matches!(head, "BitGet" | "BitScan0" | "BitScan1") {
        return err("bit index or shift must be at most 16777216");
    }
    match head {
        "BitGet" => return Ok(Value::Int(Int::from(u32::from(n.test_bit(k))))),
        "BitSet" => n.set_bit(k),
        "BitClear" => n.clear_bit(k),
        "BitFlip" => n.complement_bit(k),
        "BitShiftLeft" => n = n.mul_2k(k),
        "BitScan0" | "BitScan1" => {
            let i = if head == "BitScan0" {
                n.scan0(k)
            } else {
                n.scan1(k)
            };
            n =
                Int::from(i.ok_or_else(|| {
                    EvalError("no matching bit at or above this position".into())
                })?);
        }
        _ => unreachable!(),
    }
    Ok(Value::Int(n))
}

pub(super) fn egyptian(args: &[Value]) -> EResult<Value> {
    let [x, options @ ..] = args else {
        return err("EgyptianFraction expects a rational number");
    };
    let x = to_rational(x)?;
    let expansion = match options {
        [] => x.egyptian_greedy(),
        [method] if option_text(method)? == "Greedy" => x.egyptian_greedy(),
        [method] if option_text(method)? == "Short" => x.egyptian_short(),
        [method, limit @ ..] if option_text(method)? == "Shortest" && limit.len() <= 1 => {
            let max_terms = match limit.first() {
                None => 8,
                Some(n) => bounded(n, 64, "unit fraction count")?,
            };
            match x
                .egyptian_shortest_with_budget(max_terms, puremp::egyptian::DEFAULT_SHORTEST_BUDGET)
            {
                ShortestEgyptian::Found(e) => e,
                ShortestEgyptian::NoneWithin => {
                    return err("no expansion within the requested term count");
                }
                ShortestEgyptian::BudgetExhausted => {
                    return err("shortest expansion search budget exhausted");
                }
            }
        }
        _ => return err("use Greedy, Short or Shortest with an optional term limit for Shortest"),
    };
    let mut terms = Vec::new();
    if !expansion.integer_part.is_zero() || expansion.denominators.is_empty() {
        terms.push(Value::Int(expansion.integer_part));
    }
    terms.extend(
        expansion
            .denominators
            .into_iter()
            .map(|d| from_rational(Rational::new(Int::ONE, d))),
    );
    Ok(Value::List(terms))
}

/// A vector of targets shares the factor base and relation search.
pub(super) fn index_log(args: &[Value]) -> EResult<Value> {
    arity("IndexCalculus", args, 4)?;
    let solver = IndexCalculus::new(&as_int(&args[0])?, &as_int(&args[2])?, &as_int(&args[3])?)
        .ok_or_else(|| EvalError("IndexCalculus needs a prime p of at least 16 bits and a base of odd prime order q dividing p-1 exactly once".into()))?;
    let log = |v: &Value| {
        solver
            .log(&as_int(v)?)
            .map(Value::Int)
            .ok_or_else(|| EvalError("index calculus found no logarithm".into()))
    };
    match &args[1] {
        Value::List(xs) => xs.iter().map(log).collect::<EResult<_>>().map(Value::List),
        v => log(v),
    }
}
