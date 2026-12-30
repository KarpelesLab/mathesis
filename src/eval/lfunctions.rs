//! Dirichlet series use n = 1, …, N. Power series use their actual leading
//! exponent, including q⁻¹ for j. All coefficient arithmetic stays exact.
use super::{arity, bounded, int_list, int_vec, option_text, rat_vec};
use crate::error::{EResult, err};
use crate::value::{NEAR, Value, as_int, complex_float, from_complex_float, from_rational, to_i64};
use puremp::lfunctions::{
    self, DirichletCharacter, DirichletSeries, EulerFactor, LevelOneCuspForm, ModularFormBasis,
    PeriodicDirichletSeries, QExpansion, QuadraticZeta,
};
use puremp::{Complex, Float};

const BITS: u64 = 96;

fn signed(v: &Value, max: u64) -> EResult<i64> {
    let n = to_i64(&as_int(v)?)?;
    if n.unsigned_abs() > max {
        return err(format!("absolute value must be at most {max}"));
    }
    Ok(n)
}

fn argument(v: &Value) -> EResult<Complex<Float>> {
    let z = complex_float(v)?;
    Ok(Complex::new(z.re.round(BITS, NEAR), z.im.round(BITS, NEAR)))
}

fn prefix(v: &Value) -> EResult<DirichletSeries> {
    let coefficients = int_vec(v)?;
    if coefficients.len() > 4096 {
        return err("at most 4096 Dirichlet coefficients");
    }
    Ok(DirichletSeries::new(coefficients)?)
}

fn character(v: &Value) -> EResult<DirichletCharacter> {
    // An explicit table indexed by residues 0 through m-1 also represents
    // non-real characters. Encode a zero value by -1 and 1 by exponent 0.
    if let Value::List(pair) = v {
        let [order, Value::List(table)] = pair.as_slice() else {
            return err("expected {order, {exponents from residue 0}}");
        };
        if table.is_empty() || table.len() > 256 {
            return err("expected 1 to 256 character values");
        }
        let order = bounded(order, 256, "order")?;
        let exponents = table
            .iter()
            .map(|v| {
                let n = signed(v, 256)?;
                if n < -1 {
                    return err("use -1 for zero and nonnegative exponents for roots of unity");
                }
                Ok((n != -1).then_some(n as usize))
            })
            .collect::<EResult<Vec<_>>>()?;
        return Ok(DirichletCharacter::from_exponents(
            table.len(),
            order,
            &exponents,
        )?);
    }
    Ok(DirichletCharacter::quadratic(signed(v, 256)?)?)
}

pub(super) fn series(head: &str, args: &[Value]) -> EResult<Value> {
    let unary = matches!(
        head,
        "DirichletInverse"
            | "DirichletPartialSums"
            | "DirichletMultiplicativeQ"
            | "DirichletLogCoefficients"
    );
    arity(head, args, if unary { 1 } else { 2 })?;
    let a = prefix(&args[0])?;
    let series = match head {
        "DirichletConvolve" => a.convolve(&prefix(&args[1])?)?,
        "DirichletInverse" => a.inverse()?,
        "DirichletPower" => {
            let power = crate::value::to_rational(&args[1])?;
            let n = to_i64(power.numerator())?;
            let d = crate::value::to_u64(power.denominator())?;
            if n.unsigned_abs() > 1024 || d > 1024 {
                return err("power numerator and denominator must be within 1024");
            }
            a.pow_ratio(n, d)?
        }
        "DirichletTwist" => a.twist(&character(&args[1])?)?,
        "DirichletPartialSums" => return Ok(int_list(a.partial_sums()?)),
        "DirichletLogCoefficients" => return Ok(int_list(a.log_derivative_coefficients()?)),
        "DirichletMultiplicativeQ" => return Ok(Value::Bool(a.is_multiplicative())),
        "DirichletSum" => {
            if matches!(args[1], Value::Int(_)) {
                return Ok(from_rational(
                    a.partial_sum_at_integer(signed(&args[1], 1024)? as i32)?,
                ));
            }
            return from_complex_float(a.checked_complex_partial_sum(
                &argument(&args[1])?,
                BITS,
                NEAR,
            )?);
        }
        _ => unreachable!(),
    };
    Ok(int_list(series.into_coefficients()))
}

pub(super) fn analytic(head: &str, args: &[Value]) -> EResult<Value> {
    if matches!(
        head,
        "Zeta" | "CompletedZeta" | "CompletedZetaDerivative" | "GammaR" | "GammaC"
    ) {
        arity(head, args, 1)?;
        let s = argument(&args[0])?;
        return from_complex_float(match head {
            "Zeta" => s.checked_riemann_zeta(BITS, NEAR)?,
            "CompletedZeta" => lfunctions::checked_completed_zeta(&s, BITS, NEAR)?,
            "CompletedZetaDerivative" => {
                lfunctions::checked_completed_zeta_derivative(&s, BITS, NEAR)?
            }
            "GammaR" => lfunctions::checked_gamma_r(&s, BITS, NEAR)?,
            _ => lfunctions::checked_gamma_c(&s, BITS, NEAR)?,
        });
    }
    arity(head, args, 2)?;
    let s = argument(&args[1])?;
    if matches!(head, "PeriodicDirichletL" | "RegularizedDirichletL") {
        let period = rat_vec(&args[0])?;
        if period.len() > 256 {
            return err("at most 256 coefficients per period");
        }
        let seq = PeriodicDirichletSeries::from_rationals(period)?;
        return from_complex_float(if head == "RegularizedDirichletL" {
            seq.checked_complex_regularized(&s, BITS, NEAR)?
        } else {
            seq.checked_complex_value(&s, BITS, NEAR)?
        });
    }
    if matches!(
        head,
        "QuadraticZeta" | "QuadraticZetaDerivative" | "QuadraticXi"
    ) {
        let k = QuadraticZeta::new(signed(&args[0], 256)?)?;
        return from_complex_float(match head {
            "QuadraticZeta" => k.checked_complex_zeta(&s, BITS, NEAR)?,
            "QuadraticZetaDerivative" => k.checked_complex_zeta_derivative(&s, BITS, NEAR)?,
            _ => k.checked_xi(&s, BITS, NEAR)?,
        });
    }
    let chi = character(&args[0])?;
    from_complex_float(match head {
        "DirichletL" => chi.checked_complex_l(&s, BITS, NEAR)?,
        "DirichletLDerivative" => chi.checked_complex_l_derivative(&s, BITS, NEAR)?,
        "DirichletLogDerivative" => chi.checked_complex_l_log_derivative(&s, BITS, NEAR)?,
        "CompletedDirichletL" => chi.checked_completed_l(&s, BITS, NEAR)?,
        "CompletedDirichletLDerivative" => chi.checked_completed_l_derivative(&s, BITS, NEAR)?,
        _ => unreachable!(),
    })
}

pub(super) fn coefficients(head: &str, args: &[Value]) -> EResult<Value> {
    arity(head, args, 2)?;
    let through = bounded(&args[1], 4096, "order")?;
    let xs = match head {
        "QuadraticCharacter" => {
            DirichletSeries::from_character(&character(&args[0])?, through)?.into_coefficients()
        }
        "QuadraticZetaCoefficients" => QuadraticZeta::new(signed(&args[0], 4096)?)?
            .coefficients(through)?
            .into_coefficients(),
        "EulerCoefficients" | "EulerPowerSums" => {
            let f = EulerFactor::new(int_vec(&args[0])?)?;
            if head == "EulerCoefficients" {
                f.coefficients(through)?
            } else {
                f.power_sums(through)?
            }
        }
        _ => unreachable!(),
    };
    Ok(int_list(xs))
}

pub(super) fn summatory(head: &str, args: &[Value]) -> EResult<Value> {
    let binary = matches!(head, "PowerFreeCount" | "DivisorSigmaSum");
    arity(head, args, if binary { 2 } else { 1 })?;
    let n = bounded(&args[usize::from(binary)], 100_000_000, "upper bound")? as u64;
    let k = if binary {
        bounded(&args[0], 64, "exponent")? as u32
    } else {
        0
    };
    Ok(Value::Int(match head {
        "MertensM" => DirichletSeries::mertens(n)?,
        "EulerPhiSum" => DirichletSeries::euler_phi_summatory(n)?,
        "DivisorSigmaSum" => DirichletSeries::divisor_sigma_summatory(k, n)?,
        "PowerFreeCount" => DirichletSeries::power_free_count(k, n)?,
        _ => unreachable!(),
    }))
}

pub(super) fn modular(head: &str, args: &[Value]) -> EResult<Value> {
    if head == "QExpansion" {
        let [name, through, options @ ..] = args else {
            return err("expected a form name and maximum exponent");
        };
        let n = bounded(through, 512, "maximum exponent")?;
        let q = match (option_text(name)?, options) {
            ("Eisenstein", [weight]) => {
                QExpansion::eisenstein(bounded(weight, 128, "weight")? as u32, n)?
            }
            ("Delta", []) => QExpansion::discriminant(n)?,
            ("J", []) => QExpansion::j_invariant(n)?,
            ("Partitions", []) => QExpansion::partitions(n)?,
            ("Theta", [d]) => QExpansion::theta_series(bounded(d, 128, "dimension")? as u32, n)?,
            _ => {
                return err(
                    "use Delta, J, Partitions, Eisenstein with weight or Theta with dimension",
                );
            }
        };
        return Ok(Value::List(
            q.coefficients()
                .iter()
                .cloned()
                .map(from_rational)
                .collect(),
        ));
    }
    if head == "HeckeMatrix" {
        arity(head, args, 2)?;
        let weight = bounded(&args[0], 96, "weight")? as u32;
        let index = bounded(&args[1], 16, "index")?;
        let basis = ModularFormBasis::new(weight, index * (weight as usize / 12 + 1))?;
        return Ok(super::matrix_to_value(&basis.hecke_matrix(index)?));
    }
    arity(head, args, 1)?;
    let n = bounded(&args[0], 4096, "index")?;
    Ok(match head {
        "RamanujanTau" => Value::Int(lfunctions::ramanujan_tau(n)?),
        "RamanujanTauList" => int_list(DirichletSeries::ramanujan_tau(n)?.into_coefficients()),
        "DiscriminantL" => {
            Value::Real(LevelOneCuspForm::discriminant().checked_l(n as u32, BITS, NEAR)?)
        }
        _ => unreachable!(),
    })
}
