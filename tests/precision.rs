use mathesis::{evaluate, puremp::RealFunction};

fn check(input: &str, expected: &str) {
    let result = evaluate(input);
    assert!(
        result.contains(&format!(r#""text":"{expected}""#)),
        "{input} → {result}, expected {expected}"
    );
}

#[test]
fn enclosures() {
    check("IntervalBounds[x-x,{x,1,3}]", "{-2, 2}");
    check("IntervalBounds[x^2,{x,-1,2}]", "{0, 4}");
    check("IntervalBounds[4-(x-2)^2,{x,1,3}]", "{3, 4}");
    check("IntervalBounds[x*y,{x,-1,2},{y,2,4}]", "{-4, 8}");
    check("BallBounds[x^2,{x,3,1/2}]", "{37/4, 3}");
    check("BallInterval[3,1/2]", "{5/2, 7/2}");
    check("IntervalBall[{2,4}]", "{3, 1}");
    check("IntervalBounds[Sin[x],{x,-2,2}]", "{-1, 1}");
    check("Part[BallInterval[IntervalBall[{1/3,2/3}]],1]<=1/3", "True");
}

#[test]
fn exact_extensions() {
    check("GFModulus[2,2]", "{1, 1, 1}");
    check("GFFrobenius[2,{1,1,1},{0,1}]", "{1, 1}");
    check("GFMultiply[2,{1,1,1},{0,1},{1,1}]", "{1, 0}");
    check("GFDivide[2,{1,1,1},{1},{0,1}]", "{1, 1}");
    check("AlgebraicRoot[{-2,0,1},2]^8", "16");
    check("PolynomialSign[{-7,5},AlgebraicRoot[{-2,0,1},2]]", "1");
    check("AlgebraicValue[{-2,0,1},AlgebraicRoot[{-2,0,1},2]]", "0");
    check("RealRadical[-8,3]", "-2");
}

#[test]
fn named_operations() {
    check("PiDigits[6]", "3.141592");
    check("PiHexBlock[0,8]", "243f6a88");
    check("BestFraction[\"pi\",314]", "355/113");
    check("Part[FractionError[\"pi\",314],2]<0", "True");
    check("VerifyMachin[{5,239},{-1,4,-1}]", "True");
    check("RealFunction[\"lerp\",{4,12,1/4}]==6", "True");
    check("RealFunction[\"sinpi\",{1/2},64]==1", "True");
    check("GoldenRatio>3/2", "True");
    check("Tau==2*Pi", "True");
    let catalog = evaluate("RealFunctions[]");
    assert!(catalog.contains(r"gamma\\_p\\_inv"));
    for f in RealFunction::ALL {
        assert!(catalog.contains(&format!("{}({})", f.name(), f.parameters().join(", "))));
    }
}

#[test]
fn invalid_domains() {
    for input in [
        "IntervalBounds[1/x,{x,-2,1}]",
        "IntervalBounds[Sqrt[x],{x,-1,1}]",
        "IntervalBounds[x,{x,1,2},{x,2,3}]",
        "BallInterval[3,-1]",
        "IntervalBall[{3,1}]",
        "GFDivide[2,{1,1,1},{1},{0}]",
        "GFModulus[4,2]",
        "GFReduce[2,{1,0,1},{1}]",
        "AlgebraicRoot[{1,0,1},1]",
        "AlgebraicRoot[{-2,0,1},0]",
        "RealRadical[-1,2]",
        "PiDigits[999999]",
        "RealFunction[\"abs\",{}]",
        "RealFunction[\"unknown\",{}]",
        "RealFunction[\"ln\",{-1}]",
        "Tau=0",
        "D[x,Tau]",
    ] {
        assert!(evaluate(input).starts_with(r#"{"ok":false,"#), "{input}");
    }
}

#[test]
fn searchable_registry_matches_engine() {
    let signatures = RealFunction::ALL
        .iter()
        .map(|f| format!("{}({})\n", f.name(), f.parameters().join(", ")))
        .collect::<String>();
    assert_eq!(
        include_str!("../frontend/src/realSignatures.txt"),
        signatures,
        "run cargo run --quiet --example real_signatures > frontend/src/realSignatures.txt"
    );
}

#[test]
fn sparse_and_symbolic_operations() {
    check(
        "FromSparseEntries[2,2,{{1,2,1/2},{1,2,1/2}}]",
        "{{0, 1}, {0, 0}}",
    );
    check("FromSparseEntries[1,2,{}]", "{{0, 0}}");
    check("SparseDot[{{0,2,0},{0,0,1}},{{0},{3},{4}}]", "{{6}, {4}}");
    check("PolynomialIdentityQ[(x-y)*(x+y),x^2-y^2]", "True");
    check("PolynomialIdentityQ[x-x+y,y]", "True");
    check("PolynomialIdentityQ[x+y,x-y]", "False");
    check("PolynomialDivideExact[x^2-y^2,x-y]", "x + y");
    check("Expand[(x+1)^2]", "1 + 2 x + x^2");
    for input in [
        "PolynomialDivideExact[x,y]",
        "FromSparseEntries[2,2,{{2,0,3}}]",
        "FromSparseEntries[65536,65536,{}]",
        "SparseDot[{{1}},{{1},{2}}]",
    ] {
        assert!(evaluate(input).starts_with(r#"{"ok":false,"#), "{input}");
    }
}
