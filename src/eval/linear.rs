//! Integer linear algebra and lattices. Basis vectors are rows throughout.

use puremp::{Int, Matrix, Rational, lattice};

use super::{arity, bounded, int_list, int_matrix, int_vec, option_text};
use crate::error::{EResult, EvalError, err};
use crate::value::{Value, integer_matrix as matrix, to_rational};

fn rows(vectors: Vec<Vec<Int>>) -> Value {
    Value::List(vectors.into_iter().map(int_list).collect())
}

pub(super) fn integer_matrix(head: &str, args: &[Value]) -> EResult<Value> {
    arity(head, args, if head == "IntegerLinearSolve" { 2 } else { 1 })?;
    let m = Matrix::from_rows(int_matrix(&args[0])?);
    Ok(match head {
        "SmithNormalForm" => matrix(&m.smith_normal_form()),
        "HermiteNormalForm" => matrix(&m.hermite_normal_form()),
        "SmithDecomposition" => {
            let (u, d, v) = m.smith_normal_form_with_transforms();
            Value::List(vec![matrix(&u), matrix(&d), matrix(&v)])
        }
        "HermiteDecomposition" => {
            let (h, u) = m.hermite_normal_form_with_transform();
            Value::List(vec![matrix(&h), matrix(&u)])
        }
        "InvariantFactors" => int_list(m.invariant_factors()),
        "IntegerKernel" => rows(m.kernel()),
        "ImageBasis" => rows(m.image_basis()),
        "IntegerLinearSolve" => {
            let b = int_vec(&args[1])?;
            if b.len() != m.rows() {
                return err("the right-hand side needs one entry per row");
            }
            int_list(
                m.solve_integer(&b)
                    .ok_or_else(|| EvalError("no integer solution".into()))?,
            )
        }
        _ => unreachable!(),
    })
}

pub(super) fn reduce(head: &str, args: &[Value]) -> EResult<Value> {
    let [input, options @ ..] = args else {
        return err(format!("{head} expects a basis of integer vectors"));
    };
    let basis = int_matrix(input)?;
    match head {
        "LatticeReduce" => {
            let result = match options {
                [] => lattice::lll_reduce(&basis),
                [delta] => {
                    let delta = to_rational(delta)?;
                    if delta <= Rational::new(Int::ONE, Int::from(4)) || delta > Rational::ONE {
                        return err("LatticeReduce: delta must be in the range (1/4, 1]");
                    }
                    lattice::lll_reduce_delta(&basis, &delta)
                }
                _ => return err("LatticeReduce expects a basis and optional delta"),
            };
            Ok(rows(result))
        }
        "LatticeReduceFP" | "LatticeReduceTransform" => {
            let (delta, eta) = match options {
                [] => (0.99, 0.51),
                [d, e] => (to_rational(d)?.to_f64(), to_rational(e)?.to_f64()),
                _ => {
                    return err(format!(
                        "{head} takes a basis, optionally followed by delta and eta"
                    ));
                }
            };
            if !(delta > 0.25 && delta < 1. && eta >= 0.5 && eta * eta < delta) {
                return err("expected 1/4 < delta < 1 and 1/2 ≤ eta < √delta");
            }
            if head == "LatticeReduceFP" {
                Ok(rows(lattice::lll_reduce_fp_with(&basis, delta, eta)))
            } else {
                let (b, u) = lattice::lll_reduce_fp_transform_with(&basis, delta, eta);
                Ok(Value::List(vec![rows(b), rows(u)]))
            }
        }
        "BKZReduce" | "SieveBKZ" => {
            let [block, rest @ ..] = options else {
                return err(format!("{head} needs a block size"));
            };
            let block = bounded(block, u32::MAX.into(), "block size")?;
            if block < 2 {
                return err("block size must be at least two");
            }
            let tours = match rest {
                [] => None,
                [n] => Some(bounded(n, u32::MAX.into(), "tour count")?),
                _ => {
                    return err(format!(
                        "{head} takes a basis, block size and optional tour limit"
                    ));
                }
            };
            if head == "BKZReduce" {
                let mut params = lattice::BkzParams::new(block);
                if let Some(n) = tours {
                    params = params.with_max_tours(n);
                }
                Ok(rows(lattice::bkz_reduce_with(&basis, &params)))
            } else {
                let mut params = lattice::SieveParams::new(block);
                if let Some(n) = tours {
                    params = params.with_max_tours(n);
                }
                Ok(rows(lattice::sieve_bkz_with(&basis, &params)))
            }
        }
        "ShortestVector" => {
            let method = match options {
                [] => "Exact",
                [method] => option_text(method)?,
                _ => return err("ShortestVector expects a basis and optional method"),
            };
            let vector = match method {
                "Exact" => lattice::shortest_vector(&basis),
                "Sieve" => lattice::sieve_shortest_vector(&basis),
                "Certified" => lattice::certified_shortest_vector(&basis),
                _ => return err("choose Exact, Sieve (heuristic) or Certified"),
            };
            Ok(int_list(vector.ok_or_else(|| {
                EvalError("no nonzero lattice vector found".into())
            })?))
        }
        "ClosestVector" => {
            arity(head, args, 2)?;
            let target = int_vec(&args[1])?;
            if target.len() != basis[0].len() {
                return err("target dimension must match the basis vectors");
            }
            Ok(int_list(lattice::closest_vector(&basis, &target)))
        }
        _ => unreachable!(),
    }
}
