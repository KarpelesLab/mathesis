//! Numerical statistics. Use the puremp estimators directly, including its
//! survival functions, so small upper tails survive subtraction roundoff.
use super::{arity, bounded, option_text};
use crate::error::{EResult, err};
use crate::value::{NEAR, Value, as_int, real, to_float};
use puremp::{Float, Int, Matrix, MersenneTwister, stats::*};

const P: u64 = 128;

fn number(x: &Value) -> EResult<Float> {
    Ok(to_float(x)?.round(P, NEAR))
}

fn count(x: &Value) -> EResult<u64> {
    Ok(bounded(x, 1_000_000, "count")? as u64)
}

fn list(v: &Value) -> EResult<&[Value]> {
    match v {
        Value::List(xs) if !xs.is_empty() && xs.len() <= 16384 => Ok(xs),
        _ => err("expected a list of 1 to 16384 observations"),
    }
}

fn data(v: &Value) -> EResult<Vec<Float>> {
    list(v)?.iter().map(number).collect()
}

fn counts(v: &Value) -> EResult<Vec<u64>> {
    list(v)?.iter().map(count).collect()
}

fn matrix(v: &Value) -> EResult<Matrix<Float>> {
    let xs = list(v)?;
    if xs.len() > 4096 || list(&xs[0])?.len() > 64 {
        return err("at most 4096 observations with 64 columns");
    }
    let rows = xs.iter().map(data).collect::<EResult<Vec<_>>>()?;
    if rows.iter().any(|x| x.len() != rows[0].len()) {
        return err("each observation must have the same number of columns");
    }
    Ok(Matrix::from_rows(rows))
}

fn vector(xs: impl IntoIterator<Item = Float>) -> Value {
    Value::List(xs.into_iter().map(Value::Real).collect())
}

pub(super) fn describe(head: &str, args: &[Value]) -> EResult<Value> {
    let binary = matches!(
        head,
        "Quantile"
            | "Covariance"
            | "SampleCovariance"
            | "Correlation"
            | "LinearRegression"
            | "RunningCovariance"
    );
    arity(head, args, if binary { 2 } else { 1 })?;
    let xs = data(&args[0])?;
    let ys = || data(&args[1]);
    real(match head {
        "Mean" => mean(&xs, P)?,
        "Median" => median(&xs, P)?,
        "Variance" => variance(&xs, P)?,
        "SampleVariance" => sample_variance(&xs, P)?,
        "StandardDeviation" => std_dev(&xs, P)?,
        "SampleStandardDeviation" => sample_std_dev(&xs, P)?,
        "Quantile" => quantile(&xs, &number(&args[1])?, P)?,
        "Covariance" => covariance(&xs, &ys()?, P)?,
        "SampleCovariance" => sample_covariance(&xs, &ys()?, P)?,
        "Correlation" => correlation(&xs, &ys()?, P)?,
        "LinearRegression" => {
            let fit = linear_regression(&xs, &ys()?, P)?;
            return Ok(vector([fit.intercept, fit.slope, fit.r_squared]));
        }
        "RunningMoments" => {
            let mut stream = StreamingStats::new(P)?;
            let mut rows = Vec::with_capacity(xs.len());
            for x in &xs {
                stream.push(x)?;
                rows.push(vector([stream.mean()?, stream.variance()?]));
            }
            return Ok(Value::List(rows));
        }
        "RunningCovariance" => {
            let ys = ys()?;
            if xs.len() != ys.len() {
                return err("expected equal length lists");
            }
            let mut stream = StreamingCovariance::new(P)?;
            let mut output = Vec::with_capacity(xs.len());
            for (x, y) in xs.iter().zip(ys) {
                stream.push(x, &y)?;
                output.push(stream.covariance()?);
            }
            return Ok(vector(output));
        }
        _ => unreachable!(),
    })
}

pub(super) fn regress(head: &str, args: &[Value]) -> EResult<Value> {
    arity(head, args, 2)?;
    let (x, y) = (matrix(&args[0])?, data(&args[1])?);
    let (intercept, coeffs, score) = if head == "LogisticRegression" {
        let f = logistic_regression(&x, &y, P, 96)?;
        (f.intercept, f.coefficients, f.log_likelihood)
    } else {
        let f = multiple_linear_regression(&x, &y, P)?;
        (f.intercept, f.coefficients, f.r_squared)
    };
    Ok(Value::List(vec![
        real(intercept)?,
        vector(coeffs),
        real(score)?,
    ]))
}

fn resampling(xs: &[Float], n: &Value, seed: &Value) -> EResult<(usize, MersenneTwister)> {
    let n = bounded(n, 10_000, "iterations")?;
    if n * xs.len() > 1_000_000 {
        return err("resampling budget exceeds one million draws");
    }
    Ok((n, MersenneTwister::from_seed(&as_int(seed)?)))
}

pub(super) fn test(head: &str, args: &[Value]) -> EResult<Value> {
    let [a, b, options @ ..] = args else {
        return err("expected data and a reference value or second sample");
    };
    let xs = data(a)?;
    if matches!(head, "KolmogorovSmirnovTest" | "AndersonDarlingTest") {
        let [seed] = options else {
            return err("expected standardized data, simulations and seed");
        };
        let (n, mut rng) = resampling(&xs, b, seed)?;
        let law = Normal::standard(P)?;
        let cdf = |x: &Float, p| law.cdf(x, p);
        let t = if head == "KolmogorovSmirnovTest" {
            kolmogorov_smirnov_test(&xs, cdf, n, P, &mut rng)?
        } else {
            anderson_darling_test(&xs, cdf, n, P, &mut rng)?
        };
        return Ok(vector([t.statistic, t.p_value]));
    }
    let result = if head == "ChiSquareTest" {
        arity(head, args, 2)?;
        chi_square_test(&xs, &data(b)?, P)?
    } else {
        let side = match options {
            [] => Alternative::TwoSided,
            [Value::Text(s)] if s == "Less" => Alternative::Less,
            [Value::Text(s)] if s == "Greater" => Alternative::Greater,
            _ => return err("optional alternative must be Less or Greater"),
        };
        if head == "WelchTTest" {
            welch_t_test(&xs, &data(b)?, side, P)?
        } else {
            one_sample_t_test(&xs, &number(b)?, side, P)?
        }
    };
    Ok(vector([
        result.statistic,
        result.degrees_of_freedom,
        result.p_value,
    ]))
}

pub(super) fn interval(args: &[Value]) -> EResult<Value> {
    let [kind, x, level, options @ ..] = args else {
        return err("expected a model name, data and confidence level");
    };
    let confidence = number(level)?;
    let result = match (option_text(kind)?, options) {
        ("NormalMean", []) => normal_mean_interval(&data(x)?, &confidence, P)?,
        ("ExponentialRate", []) => exponential_rate_interval(&data(x)?, &confidence, P)?,
        ("BinomialProportion", [trials]) => {
            binomial_proportion_interval(count(x)?, count(trials)?, &confidence, P)?
        }
        ("PoissonRate", [exposure]) => {
            poisson_rate_interval(count(x)?, &number(exposure)?, &confidence, P)?
        }
        (method @ ("BootstrapMean" | "BootstrapMedian"), [iterations, seed]) => {
            let xs = data(x)?;
            let (n, mut rng) = resampling(&xs, iterations, seed)?;
            if method == "BootstrapMean" {
                bootstrap_mean_interval(&xs, &confidence, n, P, &mut rng)?
            } else {
                bootstrap_interval(&xs, &confidence, n, P, &mut rng, median)?
            }
        }
        _ => {
            return err(
                "expected NormalMean, ExponentialRate, BinomialProportion with trials, PoissonRate with exposure, or BootstrapMean / BootstrapMedian with repetitions and seed",
            );
        }
    };
    Ok(vector([result.lower, result.upper]))
}

pub(super) fn posterior(args: &[Value]) -> EResult<Value> {
    let [kind, prior, observations, options @ ..] = args else {
        return err("expected a prior name, prior parameters and observations");
    };
    let p = data(prior)?;
    match (option_text(kind)?, p.as_slice(), options) {
        ("Beta", [a, b], [trials]) => {
            let law = Beta::new(a.clone(), b.clone())?.posterior_binomial(
                count(observations)?,
                count(trials)?,
                P,
            )?;
            Ok(vector([law.alpha().clone(), law.beta().clone()]))
        }
        ("Gamma", [a, b], [exposure]) => {
            let law = Gamma::new(a.clone(), b.clone())?.posterior_poisson(
                count(observations)?,
                &number(exposure)?,
                P,
            )?;
            Ok(vector([law.shape().clone(), law.scale().clone()]))
        }
        ("Normal", [a, b], [std_dev]) => {
            let law = Normal::new(a.clone(), b.clone())?.posterior_mean(
                &data(observations)?,
                &number(std_dev)?,
                P,
            )?;
            Ok(vector([law.mean().clone(), law.std_dev().clone()]))
        }
        ("Dirichlet", _, []) => {
            let law = Dirichlet::new(p)?.posterior_multinomial(&counts(observations)?, P)?;
            Ok(vector(law.alpha().iter().cloned()))
        }
        _ => err(
            "expected Beta with trials, Gamma with exposure, Normal with known standard deviation or Dirichlet with counts",
        ),
    }
}

fn samples(
    input: &Value,
    mut sample: impl FnMut(&mut MersenneTwister) -> EResult<Value>,
) -> EResult<Value> {
    let [seed, n] = list(input)? else {
        return err("sample requires {seed, count}");
    };
    let n = bounded(n, 1024, "sample size")?;
    let mut rng = MersenneTwister::from_seed(&as_int(seed)?);
    Ok(Value::List(
        (0..n)
            .map(|_| sample(&mut rng))
            .collect::<EResult<Vec<_>>>()?,
    ))
}

pub(super) fn distribution(head: &str, args: &[Value]) -> EResult<Value> {
    let (name, params, query, x) = if head == "Distribution" {
        arity(head, args, 4)?;
        (
            option_text(&args[0])?,
            list(&args[1])?,
            option_text(&args[2])?,
            &args[3],
        )
    } else {
        arity(head, args, 3)?;
        ("Normal", &args[..2], &head["Normal".len()..], &args[2])
    };

    // Each law exposes the same methods directly, with type-specific
    // parameters and integer support for the discrete families.
    macro_rules! continuous {
        ($law:expr) => {{
            let law = $law?;
            if query == "Sample" {
                return samples(x, |rng| real(law.sample(P, rng)?));
            }
            let v = number(x)?;
            real(match query {
                "PDF" => law.checked_pdf(&v, P, NEAR)?,
                "CDF" => law.checked_cdf(&v, P, NEAR)?,
                "SF" => law.checked_sf(&v, P, NEAR)?,
                "LogPDF" => law.checked_logpdf(&v, P, NEAR)?,
                "LogCDF" => law.checked_logcdf(&v, P, NEAR)?,
                "LogSF" => law.checked_logsf(&v, P, NEAR)?,
                "Quantile" => law.checked_quantile(&v, P, NEAR)?,
                "ISF" => law.checked_isf(&v, P, NEAR)?,
                _ => {
                    return err("use PDF, CDF, SF, LogPDF, LogCDF, LogSF, Quantile, ISF or Sample");
                }
            })
        }};
    }
    macro_rules! discrete {
        ($law:expr) => {{
            let law = $law?;
            match query {
                "Sample" => samples(x, |rng| Ok(Value::Int(Int::from(law.sample(P, rng)?)))),
                "Quantile" => Ok(Value::Int(Int::from(law.quantile(&number(x)?)?))),
                "ISF" => Ok(Value::Int(Int::from(law.isf(&number(x)?)?))),
                _ => {
                    let k = count(x)?;
                    real(match query {
                        "PMF" => law.pmf(k, P)?,
                        "CDF" => law.cdf(k, P)?,
                        "SF" => law.sf(k, P)?,
                        "LogPMF" => law.logpmf(k, P)?,
                        "LogCDF" => law.logcdf(k, P)?,
                        "LogSF" => law.logsf(k, P)?,
                        _ => {
                            return err(
                                "use PMF, CDF, SF, LogPMF, LogCDF, LogSF, Quantile, ISF or Sample",
                            );
                        }
                    })
                }
            }
        }};
    }
    match (name, params) {
        ("Normal", [a, b]) => continuous!(Normal::new(number(a)?, number(b)?)),
        ("Uniform", [a, b]) => continuous!(Uniform::new(number(a)?, number(b)?)),
        ("Exponential", [a]) => continuous!(Exponential::new(number(a)?)),
        ("Gamma", [a, b]) => continuous!(Gamma::new(number(a)?, number(b)?)),
        ("Beta", [a, b]) => continuous!(Beta::new(number(a)?, number(b)?)),
        ("Weibull", [a, b]) => continuous!(Weibull::new(number(a)?, number(b)?)),
        ("LogNormal", [a, b]) => continuous!(LogNormal::new(number(a)?, number(b)?)),
        ("Cauchy", [a, b]) => continuous!(Cauchy::new(number(a)?, number(b)?)),
        ("Logistic", [a, b]) => continuous!(Logistic::new(number(a)?, number(b)?)),
        ("Pareto", [a, b]) => continuous!(Pareto::new(number(a)?, number(b)?)),
        ("StudentT", [a]) => continuous!(StudentT::new(number(a)?)),
        ("ChiSquared", [a]) => continuous!(ChiSquared::new(number(a)?)),
        ("FisherF", [a, b]) => continuous!(FisherF::new(number(a)?, number(b)?)),
        ("Binomial", [n, p]) => discrete!(Binomial::new(count(n)?, number(p)?)),
        ("NegativeBinomial", [r, p]) => discrete!(NegativeBinomial::new(number(r)?, number(p)?)),
        ("Poisson", [a]) => discrete!(Poisson::new(number(a)?)),
        ("Geometric", [p]) => discrete!(Geometric::new(number(p)?)),
        ("Hypergeometric", [n, k, d]) => {
            discrete!(Hypergeometric::new(count(n)?, count(k)?, count(d)?))
        }
        ("Multinomial", [n, weights]) => {
            let law = Multinomial::from_weights(count(n)?, &data(weights)?)?;
            match query {
                "PMF" => real(law.pmf(&counts(x)?, P)?),
                "LogPMF" => real(law.logpmf(&counts(x)?, P)?),
                "Sample" => samples(x, |rng| {
                    Ok(super::int_list(
                        law.sample(P, rng)?.into_iter().map(Int::from),
                    ))
                }),
                _ => err("use PMF, LogPMF or Sample"),
            }
        }
        ("Categorical", _) => {
            let law = Categorical::from_weights(&data(&args[1])?)?;
            if query == "Sample" {
                return samples(x, |rng| {
                    Ok(Value::Int(Int::from(law.sample(P, rng)? as u64 + 1)))
                });
            }
            let k = bounded(x, params.len() as u64, "category")?;
            if k == 0 {
                return err("category indices start at 1");
            }
            match query {
                "PMF" => real(law.pmf(k - 1, P)?),
                "LogPMF" => real(law.logpmf(k - 1, P)?),
                _ => err("use PMF, LogPMF or Sample"),
            }
        }
        ("Dirichlet", _) => {
            let law = Dirichlet::new(data(&args[1])?)?;
            match query {
                "PDF" => real(law.pdf(&data(x)?, P)?),
                "LogPDF" => real(law.logpdf(&data(x)?, P)?),
                "Sample" => samples(x, |rng| Ok(vector(law.sample(P, rng)?))),
                _ => err("use PDF, LogPDF or Sample"),
            }
        }
        ("MultivariateNormal", [mu, sigma]) => {
            let law = MultivariateNormal::new(data(mu)?, matrix(sigma)?)?;
            match query {
                "PDF" => real(law.pdf(&data(x)?, P)?),
                "LogPDF" => real(law.logpdf(&data(x)?, P)?),
                "Sample" => samples(x, |rng| Ok(vector(law.sample(P, rng)?))),
                _ => err("use PDF, LogPDF or Sample"),
            }
        }
        _ => err(format!(
            "unknown distribution or incorrect parameters for {name}"
        )),
    }
}

pub(super) fn fit(args: &[Value]) -> EResult<Value> {
    let [kind, x, opts @ ..] = args else {
        return err("expected a distribution and observations");
    };
    macro_rules! fit {
        ($law:ident, $($field:ident),+) => {{
            let model = $law::fit_mle(&data(x)?,P)?;
            vector([$(model.$field().clone()),+])
        }};
    }
    Ok(match (option_text(kind)?, opts) {
        ("Normal", []) => fit!(Normal, mean, std_dev),
        ("Uniform", []) => fit!(Uniform, lower, upper),
        ("Exponential", []) => fit!(Exponential, rate),
        ("Gamma", []) => fit!(Gamma, shape, scale),
        ("Beta", []) => fit!(Beta, alpha, beta),
        ("Weibull", []) => fit!(Weibull, shape, scale),
        ("LogNormal", []) => fit!(LogNormal, mu, sigma),
        ("Cauchy", []) => fit!(Cauchy, location, scale),
        ("Logistic", []) => fit!(Logistic, location, scale),
        ("Pareto", []) => fit!(Pareto, minimum, shape),
        ("StudentT", []) => fit!(StudentT, df),
        ("ChiSquared", []) => fit!(ChiSquared, df),
        ("FisherF", []) => {
            let law = FisherF::fit_mle(&data(x)?, P)?;
            vector([law.df().0.clone(), law.df().1.clone()])
        }
        ("Poisson", []) => vector([Poisson::fit_mle(&counts(x)?, P)?.rate().clone()]),
        ("Geometric", []) => vector([Geometric::fit_mle(&counts(x)?, P)?.probability().clone()]),
        ("Binomial", [trials]) => {
            let law = Binomial::fit_mle(count(trials)?, &counts(x)?, P)?;
            Value::List(vec![trials.clone(), real(law.probability().clone())?])
        }
        ("NegativeBinomial", [shape]) => {
            let law = NegativeBinomial::fit_mle(number(shape)?, &counts(x)?, P)?;
            Value::List(vec![shape.clone(), real(law.probability().clone())?])
        }
        ("Hypergeometric", [n, d]) => {
            let law = Hypergeometric::fit_mle(count(n)?, count(d)?, &counts(x)?)?;
            super::int_list([law.population(), law.successes(), law.draws()].map(Int::from))
        }
        ("Categorical", []) => vector(Categorical::fit_mle(&counts(x)?)?.probabilities(P)?),
        ("Multinomial", []) => {
            let law = Multinomial::fit_mle(&counts(x)?)?;
            Value::List(vec![
                Value::Int(Int::from(law.trials())),
                vector(law.probabilities(P)?),
            ])
        }
        ("MultivariateNormal", []) => {
            let law = MultivariateNormal::fit_mle(&matrix(x)?, P)?;
            let sigma = law.covariance();
            let rows = sigma
                .as_slice()
                .chunks(sigma.cols())
                .map(|r| vector(r.iter().cloned()))
                .collect();
            Value::List(vec![vector(law.mean().iter().cloned()), Value::List(rows)])
        }
        _ => return err("unknown model or missing fixed parameters"),
    })
}
