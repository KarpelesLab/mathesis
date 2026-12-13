//! Interactive scenes use a small arithmetic tree. Resolve constants and
//! notebook bindings once in the worker. Redrawing on a pointer move must
//! neither run arbitrary code nor change the notebook's variables or %.
use super::{eval_f64, parse_range};
use crate::ast::{Expr, Op};
use crate::error::{EResult, err};
use crate::json_string as quote;
use crate::value::Value;

fn finite(e: &Expr) -> EResult<f64> {
    let x = eval_f64(e)?;
    if !x.is_finite() {
        return err("expected a finite real number");
    }
    Ok(x)
}

fn formula(e: &Expr, vars: &[String], left: &mut usize) -> EResult<String> {
    if *left == 0 {
        return err("too many operations in a live diagram");
    }
    *left -= 1;
    match e {
        Expr::Symbol(s) if vars.contains(s) => Ok(quote(s)),
        Expr::Symbol(_) | Expr::Int(_) | Expr::Decimal { .. } | Expr::Last => {
            Ok(finite(e)?.to_string())
        }
        Expr::Neg(a) => Ok(format!(r#"["neg",{}]"#, formula(a, vars, left)?)),
        Expr::Bin(op, a, b) => {
            let name = match op {
                Op::Add => "+",
                Op::Sub => "-",
                Op::Mul => "*",
                Op::Div => "/",
                Op::Pow => "^",
                _ => return err("expected a numerical formula"),
            };
            Ok(format!(
                r#"["{name}",{},{}]"#,
                formula(a, vars, left)?,
                formula(b, vars, left)?
            ))
        }
        Expr::Call(name, args)
            if args.len() == 1
                && matches!(
                    name.as_str(),
                    "Sin"
                        | "Cos"
                        | "Tan"
                        | "ArcSin"
                        | "ArcCos"
                        | "ArcTan"
                        | "Sinh"
                        | "Cosh"
                        | "Tanh"
                        | "Exp"
                        | "Log"
                        | "Sqrt"
                        | "Abs"
                        | "Floor"
                        | "Ceiling"
                ) =>
        {
            Ok(format!(r#"["{name}",{}]"#, formula(&args[0], vars, left)?))
        }
        _ => err(
            "use real arithmetic, powers, trigonometry, Exp, Log, Sqrt, Abs, Floor or Ceiling in a live diagram",
        ),
    }
}

fn pair(e: &Expr) -> EResult<&[Expr]> {
    if let Expr::List(xs) = e
        && xs.len() == 2
    {
        return Ok(xs);
    }
    err("expected a pair {x, y}")
}

fn shape(e: &Expr, vars: &[String], left: &mut usize) -> EResult<String> {
    let Expr::Call(name, args) = e else {
        return err("expected a shape such as Circle[{0,0},1]");
    };
    let mut label = String::new();
    let mut coordinates = vec![];
    match (name.as_str(), args.as_slice()) {
        ("Point", [p]) => coordinates.extend(pair(p)?),
        ("Text", [Expr::Str(s), p]) => {
            label = s.clone();
            coordinates.extend(pair(p)?)
        }
        ("Circle", [center, r]) => {
            coordinates.extend(pair(center)?);
            coordinates.push(r)
        }
        ("Line" | "Arrow" | "Polygon", [Expr::List(ps)]) => {
            if ps.len() < if name == "Polygon" { 3 } else { 2 } {
                return err("not enough vertices for the shape");
            }
            for p in ps {
                coordinates.extend(pair(p)?)
            }
        }
        _ => return err("expected Point, Text, Circle, Line, Arrow or Polygon with coordinates"),
    }
    let exprs = coordinates
        .into_iter()
        .map(|v| formula(v, vars, left))
        .collect::<EResult<Vec<_>>>()?;
    Ok(format!(
        r#"{{"shape":"{name}","label":{},"args":[{}]}}"#,
        quote(&label),
        exprs.join(",")
    ))
}

pub(super) fn scene(head: &str, args: &[Expr]) -> EResult<Value> {
    let (kind, body, settings) = if head == "Manipulate" {
        let [Expr::Call(kind, body), settings @ ..] = args else {
            return err("expected a plot followed by {a, start, min, max, step}");
        };
        if !(1..=6).contains(&settings.len()) {
            return err("use one to six parameter controls");
        }
        (kind.as_str(), body.as_slice(), settings)
    } else {
        (head, args, &[][..])
    };
    let dimensions = match kind {
        "ParametricPlot" | "PolarPlot" | "Plot" => 1,
        "ContourPlot" | "VectorPlot" | "Plot3D" | "Graphics" => 2,
        _ => {
            return err(
                "Manipulate expects Plot, Plot3D, ParametricPlot, PolarPlot, ContourPlot, VectorPlot or Graphics",
            );
        }
    };
    if body.len() != dimensions + 1 {
        return err(format!(
            "{kind} needs {dimensions} range(s) like {{x, -2, 2}}"
        ));
    }
    let mut vars = Vec::new();
    let mut axes = Vec::new();
    for range in &body[1..] {
        let (name, min, max) = parse_range(range)?;
        if vars.contains(&name) || !(max - min).is_finite() {
            return err("use distinct variables and finite ranges");
        }
        axes.push(format!(
            r#"{{"name":{},"min":{min},"max":{max}}}"#,
            quote(&name)
        ));
        vars.push(name)
    }
    let mut controls = vec![];
    for setting in settings {
        let Expr::List(xs) = setting else {
            return err("expected {a, start, min, max, step}");
        };
        let [Expr::Symbol(name), initial, min, max, step] = xs.as_slice() else {
            return err("expected {a, start, min, max, step}");
        };
        let (initial, min, max, step) =
            (finite(initial)?, finite(min)?, finite(max)?, finite(step)?);
        if vars.contains(name)
            || min >= max
            || !(min..=max).contains(&initial)
            || !(0. < step && step <= max - min)
            || (max - min) / step > 1e6
        {
            return err(
                "each control needs a unique variable, start within range and a positive step",
            );
        }
        vars.push(name.clone());
        controls.push(format!(
            r#"{{"name":{},"min":{min},"max":{max},"initial":{initial},"step":{step}}}"#,
            quote(name)
        ));
    }
    let mut left = if kind == "Graphics" { 4096 } else { 256 };
    let mut formulas = vec![];
    let mut shapes = vec![];
    match (kind, &body[0]) {
        ("Graphics", Expr::List(items)) if !items.is_empty() => {
            // The viewport names do not define free coordinates in a drawing.
            for item in items {
                shapes.push(shape(item, &vars[2..], &mut left)?)
            }
        }
        ("Graphics", _) => return err("Graphics needs a nonempty list of shapes"),
        ("ParametricPlot" | "VectorPlot", e) => {
            for v in pair(e)? {
                formulas.push(formula(v, &vars, &mut left)?)
            }
        }
        ("Plot", Expr::List(items)) if !items.is_empty() => {
            for v in items {
                formulas.push(formula(v, &vars, &mut left)?)
            }
        }
        (_, e) => formulas.push(formula(e, &vars, &mut left)?),
    }
    Ok(Value::Graphics(format!(
        r#"{{"kind":"scene","plot":"{kind}","axes":[{}],"controls":[{}],"formulas":[{}],"shapes":[{}]}}"#,
        axes.join(","),
        controls.join(","),
        formulas.join(","),
        shapes.join(",")
    )))
}
