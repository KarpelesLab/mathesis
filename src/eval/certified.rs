//! Root enclosures and quadrature keep their endpoints exact, including in
//! subsequent cells. Rounding a displayed bound inward would lose the proof.
use super::{bounded, enclosures::range, eval, rat_vec};
use crate::ast::{Expr, Op};
use crate::error::{EResult, EvalError, err};
use crate::value::{
    NEAR, Value, complex_float, from_complex, from_complex_float, from_rational, to_rational,
};
use puremp::{Complex, Float, Int, Interval, Poly, Rational, integral, roots};

const BITS: u64 = 128;

pub(super) fn polynomial_roots(head: &str, args: &[Value]) -> EResult<Value> {
    let [Value::List(xs), opts @ ..] = args else {
        return err(format!(
            "{head} expects coefficients in ascending powers and optional bits"
        ));
    };
    if xs.is_empty() || xs.len() > 65 {
        return err("expected 1 to 65 coefficients, starting with the constant");
    }
    let bits = match opts {
        [] if head == "PolynomialRoots" => BITS,
        [] => 24,
        [v] => bounded(v, 512, "precision")? as u64,
        _ => return err("expected at most one precision argument"),
    };
    if bits == 0 {
        return err("precision must be positive");
    }
    let multiplicity = |m: usize| Value::Int(Int::from(m as u64));
    let results = match head {
        "RealRootIntervals" => {
            let p = Poly::new(rat_vec(&args[0])?);
            roots::isolate_real_roots(&p, bits, 65536)?
                .into_iter()
                .map(|r| {
                    Value::List(vec![
                        from_rational(r.lower),
                        from_rational(r.upper),
                        multiplicity(r.multiplicity),
                    ])
                })
                .collect()
        }
        "ComplexRootDisks" => {
            let coeffs = xs
                .iter()
                .map(|v| match v {
                    Value::Cplx(z) => Ok(z.clone()),
                    _ => Ok(Complex::from_real(to_rational(v)?)),
                })
                .collect::<EResult<Vec<_>>>()?;
            roots::isolate_gaussian_roots(&Poly::new(coeffs), bits, 128)?
                .into_iter()
                .map(|z| {
                    Value::List(vec![
                        from_complex(z.center),
                        from_rational(z.radius),
                        multiplicity(z.multiplicity),
                    ])
                })
                .collect()
        }
        _ => {
            let coeffs = xs
                .iter()
                .map(|v| {
                    let z = complex_float(v)?;
                    Ok(Complex::new(z.re.round(bits, NEAR), z.im.round(bits, NEAR)))
                })
                .collect::<EResult<Vec<_>>>()?;
            roots::complex_roots(&Poly::new(coeffs), bits, 128)?
                .into_iter()
                .map(from_complex_float)
                .collect::<EResult<Vec<_>>>()?
        }
    };
    Ok(Value::List(results))
}

// Bound work before expanding the dense polynomial used for derivatives.
// Counting literals too bounds nested powers of large constant expressions.
fn weight(e: &Expr) -> Option<usize> {
    let n = match e {
        Expr::Neg(v) => weight(v)?,
        Expr::Bin(Op::Pow, base, exponent) => {
            let Expr::Int(n) = exponent.as_ref() else {
                return None;
            };
            weight(base)?.checked_mul(n.parse::<usize>().ok()?.max(1))?
        }
        Expr::Bin(_, l, r) => weight(l)? + weight(r)?,
        _ => 1,
    };
    (n <= 256).then_some(n)
}

fn derivative(e: &Expr, x: &str, order: usize) -> EResult<Poly<Rational>> {
    let mut p = weight(e).and_then(|_| crate::solve::expr_to_poly(e,x))
        .ok_or_else(|| EvalError("use a small polynomial with rational coefficients, or use CertifiedIntegral for elementary functions".into()))?;
    for _ in 0..order {
        p = p.derivative();
    }
    Ok(p)
}

pub(super) fn integrate(head: &str, args: &[Expr]) -> EResult<Value> {
    let [expr, Expr::List(spec), opts @ ..] = args else {
        return err(format!(
            "{head} expects an expression, {{x, a, b}} and optional accuracy in bits"
        ));
    };
    let [Expr::Symbol(x), a, b] = spec.as_slice() else {
        return err("expected {x, a, b}");
    };
    if super::reserved(x) {
        return err("expected a variable such as x");
    }
    let (a, b) = (to_rational(&eval(a)?)?, to_rational(&eval(b)?)?);
    let order = match head {
        "SimpsonIntegral" => 4,
        "GaussIntegral" => 6,
        _ => 0,
    };
    let accuracy = match opts {
        [] if order == 0 => 8,
        [] => 24,
        [bits] => bounded(&eval(bits)?, 100, "accuracy")?,
        _ => return err("expected at most one accuracy argument"),
    };
    let tolerance = Float::from_rational(&Rational::power_of_two(-(accuracy as i32)), BITS, NEAR);
    let zero = Float::zero(BITS);
    let one = Float::from_int(&Int::ONE, BITS, NEAR);
    // Integrate (b-a) f(a+(b-a)t) on [0,1]. Rounding rational endpoints
    // such as 1/3 to a single binary float could certify the wrong problem.
    let width = b.sub(&a);
    let rescale = |t: &Interval| {
        let dx = Interval::from_rational(&width, t.precision());
        let point = Interval::from_rational(&a, t.precision()).add(&dx.mul(t));
        (point, dx)
    };
    let f = |t: &Interval| {
        let (point, dx) = rescale(t);
        range(expr, &[(x, point)], t.precision())
            .map(|r| r.mul(&dx))
            .map_err(|_| puremp::Error::Domain)
    };
    let budget = 8192;
    let result = if order == 0 {
        // Report unsupported functions and invalid domains before entering
        // puremp's callback, which can only propagate a numerical error.
        range(
            expr,
            &[(
                x,
                rescale(&Interval::new(zero.clone(), one.clone(), BITS)).0,
            )],
            BITS,
        )?;
        integral::integrate_certified(f, &zero, &one, BITS, &tolerance, budget)
    } else {
        let p = derivative(expr, x, order)?;
        let scale = width.pow(order as i32 + 1);
        let d = |t: &Interval| {
            let point = rescale(t).0;
            let q = |r| Interval::from_rational(r, t.precision());
            let value = p
                .coeffs()
                .iter()
                .rev()
                .fold(q(&Rational::ZERO), |s, c| s.mul(&point).add(&q(c)));
            value.mul(&q(&scale))
        };
        if order == 4 {
            integral::integrate_simpson_certified(f, d, &zero, &one, BITS, &tolerance, budget)
        } else {
            integral::integrate_gauss3_certified(f, d, &zero, &one, BITS, &tolerance, budget)
        }
    }
    .map_err(|e| {
        EvalError(format!(
            "cannot certify this integral ({e}). Check the domain or request fewer bits"
        ))
    })?;
    super::enclosures::result(&result.enclosure, false)
}
