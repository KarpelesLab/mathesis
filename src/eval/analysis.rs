//! Numerical and exact tools added in puremp 0.3.5. Approximate matrix and
//! transform entries stay numeric, so a transform can be inverted in another cell.

use puremp::{Complex, Float, Int, LpResult, Matrix, Quantity, SparseMatrix, Unit};

use super::{arity, bounded, eval, eval_bound, option_text, rat_matrix, rat_vec};
use crate::ast::Expr;
use crate::error::{EResult, EvalError, err};
use crate::value::{self, NEAR, Value, from_rational, to_float, to_rational};

const BITS: u64 = 128;

fn precision(v: Option<&Value>) -> EResult<u64> {
    match v {
        None => Ok(BITS),
        Some(v) => match bounded(v, value::WORK_BITS, "precision in bits")? {
            0 | 1 => err("precision must be at least two bits"),
            p => Ok(p as u64),
        },
    }
}

fn list(v: &Value) -> EResult<&[Value]> {
    match v {
        Value::List(xs) => Ok(xs),
        _ => err("expected a list of numbers"),
    }
}

fn problem(e: impl std::fmt::Display) -> EvalError {
    EvalError(e.to_string())
}

fn vector(xs: impl IntoIterator<Item = Float>) -> Value {
    Value::List(xs.into_iter().map(Value::Real).collect())
}

fn matrix(m: &Matrix<Float>) -> Value {
    Value::List(
        m.as_slice()
            .chunks(m.cols())
            .map(|row| vector(row.iter().cloned()))
            .collect(),
    )
}

pub(super) fn linear(head: &str, args: &[Value]) -> EResult<Value> {
    let [input, options @ ..] = args else {
        return err(format!("{head} expects a matrix"));
    };
    if options.len() > 1 {
        return err("expected a matrix and optional precision in bits");
    }
    let bits = precision(options.first())?;
    let rows = list(input)?
        .iter()
        .map(|row| list(row)?.iter().map(to_float).collect::<EResult<Vec<_>>>())
        .collect::<EResult<Vec<_>>>()?;
    if rows.is_empty() || rows[0].is_empty() || rows.iter().any(|r| r.len() != rows[0].len()) {
        return err("expected a nonempty rectangular matrix");
    }
    let a = Matrix::from_rows(rows);
    Ok(Value::List(match head {
        "QRDecomposition" => {
            let v = puremp::qr(&a, bits).map_err(problem)?;
            vec![matrix(&v.q), matrix(&v.r)]
        }
        "SymmetricEigensystem" => {
            let v = puremp::symmetric_eigen(&a, bits, 100)
                .map_err(|e| EvalError(format!("expected a real symmetric matrix ({e})")))?;
            vec![vector(v.values), matrix(&v.vectors)]
        }
        "SingularValueDecomposition" => {
            let v = puremp::svd(&a, bits, 100).map_err(problem)?;
            vec![matrix(&v.u), vector(v.singular_values), matrix(&v.vt)]
        }
        _ => unreachable!(),
    }))
}

pub(super) fn exact(head: &str, args: &[Value]) -> EResult<Value> {
    match head {
        "UnitConvert" => {
            arity(head, args, 3)?;
            let unit = |v| {
                option_text(v)?
                    .parse::<Unit>()
                    .map_err(|_| EvalError("unknown unit, try \"m/s\" or \"km/h\"".into()))
            };
            let q = Quantity::new(to_rational(&args[0])?, &unit(&args[1])?);
            Ok(from_rational(q.in_unit(&unit(&args[2])?).map_err(
                |_| EvalError("units have different dimensions".into()),
            )?))
        }
        "FromSparseEntries" => {
            arity(head, args, 3)?;
            let rows = bounded(&args[0], 65536, "rows")?;
            let cols = bounded(&args[1], 65536, "columns")?;
            if rows == 0 || cols == 0 || rows > 65536 / cols {
                return err("use positive dimensions with at most 65536 cells");
            }
            let Value::List(entries) = &args[2] else {
                return err("expected a list of {row, column, value} entries");
            };
            let index = |v, max| {
                bounded(v, max, "index")?.checked_sub(1)
                    .ok_or_else(|| EvalError("indices start at 1".into()))
            };
            let mut triples = Vec::with_capacity(entries.len());
            for entry in entries {
                let [i, j, c] = list(entry)? else {
                    return err("expected {row, column, value}");
                };
                triples.push((index(i, rows as u64)?, index(j, cols as u64)?, to_rational(c)?));
            }
            let a = SparseMatrix::try_new(rows, cols, triples)
                .ok_or_else(|| EvalError("entry outside the matrix".into()))?;
            Ok(super::matrix_to_value(&a.to_dense()))
        }
        "SparseDot" => {
            arity(head, args, 2)?;
            let a = SparseMatrix::from_dense(&rat_matrix(&args[0])?);
            let b = SparseMatrix::from_dense(&rat_matrix(&args[1])?);
            if a.rows().saturating_mul(b.cols()) > 65536 {
                return err("product exceeds 65536 cells");
            }
            let product = a.try_mul(&b)
                .ok_or_else(|| EvalError("matrix dimensions do not match".into()))?;
            Ok(super::matrix_to_value(&product.to_dense()))
        }
        "SparseEntries" => {
            arity(head, args, 1)?;
            let a = SparseMatrix::from_dense(&rat_matrix(&args[0])?);
            Ok(Value::List(
                a.entries()
                    .map(|(i, j, c)| {
                        Value::List(vec![
                            Value::Int(Int::from((i + 1) as u64)),
                            Value::Int(Int::from((j + 1) as u64)),
                            from_rational(c.clone()),
                        ])
                    })
                    .collect(),
            ))
        }
        "SimplexMaximize" => {
            arity(head, args, 3)?;
            let (c, a, b) = (
                rat_vec(&args[0])?,
                rat_matrix(&args[1])?,
                rat_vec(&args[2])?,
            );
            if a.rows() != b.len() || a.cols() != c.len() {
                return err(
                    "for c, A, b the matrix A must have length(b) rows and length(c) columns",
                );
            }
            match puremp::simplex(&a, &b, &c) {
                LpResult::Optimal { value, solution } => Ok(Value::List(vec![
                    from_rational(value),
                    Value::List(solution.into_iter().map(from_rational).collect()),
                ])),
                LpResult::Infeasible => err("no feasible point"),
                LpResult::Unbounded { .. } => err("the objective is unbounded"),
            }
        }
        _ => unreachable!(),
    }
}

pub(super) fn transform(head: &str, args: &[Value]) -> EResult<Value> {
    let n = if head == "ListConvolve" { 2 } else { 1 };
    if !(n..=n + 1).contains(&args.len()) {
        return err(format!(
            "{head} needs {n} list(s) and optional precision in bits"
        ));
    }
    let bits = precision(args.get(n))?;
    let input = |v: &Value| {
        list(v)?
            .iter()
            .map(value::complex_float)
            .collect::<EResult<Vec<_>>>()
    };
    let a = input(&args[0])?;
    let output = match head {
        "Fourier" => puremp::fft(&a, bits),
        "InverseFourier" => puremp::ifft(&a, bits),
        "ListConvolve" => puremp::convolve(&a, &input(&args[1])?, bits),
        _ => unreachable!(),
    }
    .map_err(problem)?;
    Ok(Value::List(
        output
            .into_iter()
            .map(value::from_complex_float)
            .collect::<EResult<_>>()?,
    ))
}

fn range(e: &Expr) -> EResult<(&str, Float, Float)> {
    if let Expr::List(xs) = e
        && let [Expr::Symbol(x), a, b] = xs.as_slice()
    {
        return Ok((x, to_float(&eval(a)?)?, to_float(&eval(b)?)?));
    }
    err("expected {variable, start, end}")
}

pub(super) fn solve(head: &str, args: &[Expr]) -> EResult<Value> {
    let n = if head == "NIntegrate" { 2 } else { 3 };
    if !(n..=n + 2).contains(&args.len()) {
        return err(format!(
            "{head} expects {n} arguments, optionally followed by tolerance and evaluation budget"
        ));
    }
    let (x, a, b) = range(&args[1])?;
    let tol = match args.get(n) {
        Some(t) => to_float(&eval(t)?)?,
        None => Float::from_f64(1e-10, BITS, NEAR),
    };
    let budget = match args.get(n + 1) {
        Some(limit) => bounded(&eval(limit)?, 1_000_000, "evaluation budget")?,
        None => 100_000,
    };
    let sample = |bindings| {
        eval_bound(&args[0], bindings)
            .and_then(|v| to_float(&v))
            .unwrap_or_else(|_| Float::nan(BITS))
    };
    if head == "NIntegrate" {
        let result = puremp::integrate(
            |t| sample(vec![(x.to_owned(), Value::Real(t.clone()))]),
            &a,
            &b,
            BITS,
            &tol,
            budget,
        )
        .map_err(problem)?;
        return Ok(Value::Real(result.value));
    }
    let Expr::List(spec) = &args[2] else {
        return err("expected {y, initial value}");
    };
    let [Expr::Symbol(y), y0] = spec.as_slice() else {
        return err("expected {y, initial value}");
    };
    if x == y {
        return err("the independent and dependent variables must differ");
    }
    let result = puremp::solve_ivp(
        |t, v| {
            vec![sample(vec![
                (x.to_owned(), Value::Real(t.clone())),
                (y.clone(), Value::Real(v[0].clone())),
            ])]
        },
        &a,
        &b,
        &[to_float(&eval(y0)?)?],
        BITS,
        &tol,
        budget,
    )
    .map_err(problem)?;
    Ok(Value::Real(result.value[0].clone()))
}

/// A closed, periodically sampled sketch is a complex signal x + i y.
/// Keep both the points and the normalized Fourier coefficients so the
/// viewer can reconstruct every intermediate approximation without more FFTs.
pub(super) fn drawing(args: &[Value]) -> EResult<Value> {
    arity("FourierDrawing", args, 1)?;
    let points = list(&args[0])?;
    if !(3..=2048).contains(&points.len()) {
        return err("use between 3 and 2048 ordered points");
    }
    let samples = points
        .iter()
        .map(|v| {
            let [x, y] = list(v)? else {
                return err("each point must be {x, y}");
            };
            Ok(Complex::new(to_float(x)?, to_float(y)?))
        })
        .collect::<EResult<Vec<_>>>()?;
    let coeffs = puremp::fft(&samples, BITS).map_err(problem)?;
    let pairs = |xs: &[Complex<Float>], scale: f64| {
        xs.iter()
            .map(|z| {
                let (x, y) = (z.re.to_f64() / scale, z.im.to_f64() / scale);
                if !(x.is_finite() && y.is_finite()) {
                    return err("coordinates too large to display");
                }
                Ok(format!("[{x},{y}]"))
            })
            .collect::<EResult<Vec<_>>>()
            .map(|v| v.join(","))
    };
    Ok(Value::Graphics(format!(
        r#"{{"kind":"drawing","points":[{}],"coeffs":[{}]}}"#,
        pairs(&samples, 1.)?,
        pairs(&coeffs, points.len() as f64)?
    )))
}
