//! Elliptic curves `y² = x³ + a·x + b`, delegating the group law and point
//! counting to puremp. The finite-field forms work over `GF(p)` for a prime
//! modulus `p`; points are written `{x, y}`, and the point at infinity (the
//! group identity) is the empty list `{}`.

use crate::eval::{bounded, int_list, int_vec};
use puremp::{
    EllipticCurve, Int, ModInt, Point, RankCertificate, Rational, TwoIsogenyCurve, cubes,
};

use crate::error::{EResult, EvalError, err};
use crate::value::{self, Value};

fn arity(head: &str, args: &[Value], want: usize) -> EResult<()> {
    if args.len() != want {
        return err(format!(
            "{head} expects {want} argument(s), got {}",
            args.len()
        ));
    }
    Ok(())
}

/// Build the curve `y² = x³ + a·x + b` over `GF(p)`, validating that `p` is
/// prime and the curve is non-singular.
fn curve_gfp(a: &Value, b: &Value, p: &Value) -> EResult<(EllipticCurve<ModInt>, Int)> {
    let p = value::as_int(p)?;
    if !p.is_prime_bpsw() {
        return err("the modulus must be a prime");
    }
    let a = ModInt::new(value::as_int(a)?, p.clone());
    let b = ModInt::new(value::as_int(b)?, p.clone());
    match EllipticCurve::new(a, b) {
        Some(c) => Ok((c, p)),
        None => err("singular curve: 4·a³ + 27·b² ≡ 0, so it is not an elliptic curve"),
    }
}

/// Parse a `{x, y}` point (or `{}` for the point at infinity) on the curve.
fn point_gfp(curve: &EllipticCurve<ModInt>, p: &Int, v: &Value) -> EResult<Point<ModInt>> {
    match v {
        Value::List(items) if items.is_empty() => Ok(curve.identity()),
        Value::List(items) if items.len() == 2 => {
            let x = ModInt::new(value::as_int(&items[0])?, p.clone());
            let y = ModInt::new(value::as_int(&items[1])?, p.clone());
            curve
                .point(x, y)
                .ok_or_else(|| EvalError("the point is not on the curve".into()))
        }
        _ => err("a point must be {x, y}, or {} for the point at infinity"),
    }
}

/// Render a point back as `{x, y}` (or `{}` at infinity).
fn point_value(pt: &Point<ModInt>) -> Value {
    match pt.coordinates() {
        None => Value::List(Vec::new()),
        Some((x, y)) => Value::List(vec![Value::Int(x.to_int()), Value::Int(y.to_int())]),
    }
}

/// `ECAdd[a, b, p, P, Q]` — the group sum `P + Q` on `y² = x³ + a·x + b` / `GF(p)`.
pub fn ec_add(args: &[Value]) -> EResult<Value> {
    arity("ECAdd", args, 5)?;
    let (curve, p) = curve_gfp(&args[0], &args[1], &args[2])?;
    let pp = point_gfp(&curve, &p, &args[3])?;
    let qq = point_gfp(&curve, &p, &args[4])?;
    Ok(point_value(&pp.add(&qq)))
}

/// `ECMultiply[a, b, p, k, P]` — the scalar multiple `k·P`.
pub fn ec_multiply(args: &[Value]) -> EResult<Value> {
    arity("ECMultiply", args, 5)?;
    let (curve, p) = curve_gfp(&args[0], &args[1], &args[2])?;
    let k = value::as_int(&args[3])?;
    let pt = point_gfp(&curve, &p, &args[4])?;
    Ok(point_value(&pt.scalar_mul(&k)))
}

/// `ECOrder[a, b, p]` — the number of points on the curve (including infinity).
pub fn ec_order(args: &[Value]) -> EResult<Value> {
    let [a, b, p, options @ ..] = args else {
        return err("ECOrder expects a, b and a prime modulus");
    };
    let (curve, p) = curve_gfp(a, b, p)?;
    let count = match options {
        [] => curve.curve_order(),
        [Value::Text(method)] if method == "Naive" => curve.naive_curve_order(),
        [_] if p <= Int::from(3) => {
            return err("Schoof and SEA require a prime greater than three");
        }
        [Value::Text(method)] if method == "Schoof" => curve.schoof_point_count(),
        [Value::Text(method)] if method == "SEA" => curve.sea_point_count(),
        _ => return err("optional ECOrder method must be Naive, Schoof or SEA"),
    };
    Ok(Value::Int(count))
}

/// `ECPointOrder[a, b, p, P]` — the order of `P` in the group.
pub fn ec_point_order(args: &[Value]) -> EResult<Value> {
    arity("ECPointOrder", args, 4)?;
    let (curve, p) = curve_gfp(&args[0], &args[1], &args[2])?;
    let pt = point_gfp(&curve, &p, &args[3])?;
    Ok(Value::Int(curve.order_of_point(&pt)))
}

/// `ECPointQ[a, b, p, {x, y}]` — whether the point lies on the curve.
pub fn ec_point_q(args: &[Value]) -> EResult<Value> {
    arity("ECPointQ", args, 4)?;
    let (curve, p) = curve_gfp(&args[0], &args[1], &args[2])?;
    let on = match &args[3] {
        Value::List(items) if items.is_empty() => true,
        Value::List(items) if items.len() == 2 => {
            let x = ModInt::new(value::as_int(&items[0])?, p.clone());
            let y = ModInt::new(value::as_int(&items[1])?, p.clone());
            curve.point(x, y).is_some()
        }
        _ => return err("a point must be {x, y}, or {} for the point at infinity"),
    };
    Ok(Value::Bool(on))
}

/// `ECDiscriminant[a, b]` — `Δ = −16·(4·a³ + 27·b²)` (over the integers; `0`
/// means the curve is singular).
pub fn ec_discriminant(args: &[Value]) -> EResult<Value> {
    arity("ECDiscriminant", args, 2)?;
    let a = value::as_int(&args[0])?;
    let b = value::as_int(&args[1])?;
    let inner = a
        .pow(3)
        .mul(&Int::from(4))
        .add(&b.mul(&b).mul(&Int::from(27)));
    Ok(Value::Int(inner.mul(&Int::from(-16))))
}

/// `ECjInvariant[a, b]` — `j = 1728·4a³ / (4a³ + 27b²)` (over ℚ); errors on a
/// singular curve.
pub fn ec_j_invariant(args: &[Value]) -> EResult<Value> {
    arity("ECjInvariant", args, 2)?;
    let a = Rational::from_integer(value::as_int(&args[0])?);
    let b = Rational::from_integer(value::as_int(&args[1])?);
    match EllipticCurve::new(a, b) {
        Some(c) => Ok(value::from_rational(c.j_invariant())),
        None => err("singular curve: the discriminant is zero"),
    }
}

fn point_q(curve: &EllipticCurve<Rational>, v: &Value) -> EResult<Point<Rational>> {
    if let Value::List(cs) = v {
        match cs.as_slice() {
            [] => return Ok(curve.identity()),
            [x, y] => {
                return curve
                    .point(value::to_rational(x)?, value::to_rational(y)?)
                    .ok_or_else(|| EvalError("point is not on the curve".into()));
            }
            _ => {}
        }
    }
    err("a point must be {x, y} or {} for the identity")
}

fn rational_pair(x: Rational, y: Rational) -> Value {
    Value::List(vec![value::from_rational(x), value::from_rational(y)])
}

fn render_point(p: &Point<Rational>) -> Value {
    match p.coordinates() {
        Some((x, y)) => rational_pair(x.clone(), y.clone()),
        None => Value::List(vec![]),
    }
}

pub fn rational(head: &str, args: &[Value]) -> EResult<Value> {
    let [a, b, rest @ ..] = args else {
        return err(format!("{head} expects curve coefficients a and b"));
    };
    let curve = EllipticCurve::new(value::to_rational(a)?, value::to_rational(b)?)
        .ok_or_else(|| EvalError("singular curve".into()))?;
    match (head, rest) {
        ("ECRank", []) => match curve.certified_rank() {
            Some(RankCertificate::Proven { rank, .. }) => Ok(Value::Int(Int::from(rank))),
            Some(RankCertificate::Bounds { lower, upper }) => {
                Ok(int_list([Int::from(lower), Int::from(upper)]))
            }
            None => err("rank by 2-isogeny requires rational 2-torsion"),
        },
        ("ECDescent", [bound]) => {
            let (model, _) = TwoIsogenyCurve::from_short_weierstrass(&curve)
                .ok_or_else(|| EvalError("2-isogeny descent requires rational 2-torsion".into()))?;
            let d = model.two_isogeny_descent(bounded(bound, 1 << 20, "search bound")? as u32);
            Ok(Value::List(vec![
                int_list([Int::from(d.lower), Int::from(d.upper)]),
                int_list(d.curve.selmer),
                int_list(d.isogenous.selmer),
            ]))
        }
        ("ECRationalPoints", [h]) => {
            let points = curve.search_points(bounded(h, 1 << 24, "height bound")? as u64);
            Ok(Value::List(points.iter().map(render_point).collect()))
        }
        ("ECTorsionQ", [p]) => Ok(Value::Bool(point_q(&curve, p)?.is_torsion())),
        ("ECAdd", [p, q]) => Ok(render_point(&point_q(&curve, p)?.add(&point_q(&curve, q)?))),
        ("ECMultiply", [k, p]) => Ok(render_point(
            &point_q(&curve, p)?.scalar_mul(&value::as_int(k)?),
        )),
        _ => err(format!("invalid arguments for {head} over the rationals")),
    }
}

pub fn search(head: &str, args: &[Value]) -> EResult<Value> {
    match (head, args) {
        ("QuarticPoints", [g, bound]) => {
            let g = int_vec(g)?.try_into().map_err(|_| {
                EvalError("expected five quartic coefficients, constant first".into())
            })?;
            let points =
                cubes::search_quartic_points(&g, bounded(bound, 1 << 20, "search bound")? as u64);
            Ok(Value::List(
                points
                    .into_iter()
                    .map(|(u, v, w)| int_list([u, v, w]))
                    .collect(),
            ))
        }
        ("SumOfTwoCubes", [n] | [n, _]) => {
            let effort = match args.get(1) {
                Some(v) => bounded(v, 1 << 20, "search effort")? as u64,
                None => 256,
            };
            puremp::sum_of_two_cubes(&value::as_int(n)?, effort)
                .map(|(x, y)| rational_pair(x, y))
                .ok_or_else(|| {
                    EvalError(
                        "no pair found within the search budget, try increasing the effort".into(),
                    )
                })
        }
        ("CubesToPoint", [n, Value::List(pair)]) if pair.len() == 2 => cubes::cube_sum_to_curve(
            &value::as_int(n)?,
            &value::to_rational(&pair[0])?,
            &value::to_rational(&pair[1])?,
        )
        .as_ref()
        .map(render_point)
        .ok_or_else(|| EvalError("expected x³ + y³ = n with n nonzero".into())),
        ("PointToCubes", [n, point]) => {
            let n = value::as_int(n)?;
            let curve =
                cubes::cube_sum_curve(&n).ok_or_else(|| EvalError("n must be nonzero".into()))?;
            cubes::curve_to_cube_sum(&n, &point_q(&curve, point)?)
                .map(|(x, y)| rational_pair(x, y))
                .ok_or_else(|| EvalError("expected a finite point on the cube-sum curve".into()))
        }
        _ => err(format!("invalid arguments for {head}")),
    }
}
