use mathesis::evaluate;

fn check(input: &str, expected: &str) {
    let result = evaluate(input);
    assert!(
        result.contains(&format!(r#""text":"{expected}""#)),
        "{input} → {result}, expected {expected}"
    );
}

fn rejects(inputs: &[&str]) {
    for input in inputs {
        let result = evaluate(input);
        assert!(
            result.starts_with(r#"{"ok":false,"error":"#),
            "{input} → {result}"
        );
    }
}

#[test]
fn wire_messages() {
    check("WireBytes[-257]", "{80, 77, 1, 2, 5, 1, 1}");
    check("WireBytes[-2/3]", "{80, 77, 1, 3, 3, 2, 1, 3}");
    check(
        r#"WireBytes["1.50","Decimal"]"#,
        "{80, 77, 1, 4, 2, 150, 3}",
    );
    check("FromWireBytes[{80, 77, 1, 2, 5, 1, 1}]", "-257");
    check(
        "FromWireBytes[WireBytes[{{1,2},{3,4/5}}]]",
        "{{1, 2}, {3, 4/5}}",
    );
    check(
        "FromWireBytes[WireBytes[{{1,2},{3,4}}]]",
        "{{1, 2}, {3, 4}}",
    );
    check(r#"FromWireBytes[WireBytes[{16,7},"ModInt"]]"#, "{2, 7}");
    check(r#"FromWireBytes[WireBytes[3/8,"Dyadic"]]"#, "3/8");
    check(r#"FromWireBytes[WireBytes[17,"Nat"]]"#, "17");
    check("Re[FromWireBytes[WireBytes[1/2+I]]]", "1/2");
    check("FromWireBytes[WireBytes[Pi]] == Pi", "True");
    rejects(&[
        "FromWireBytes[{80,77,1,2,1}]",
        "FromWireBytes[{80,77,1,2,5,1,1,0}]",
        "FromWireBytes[{80,77,1,2,256}]",
        "FromWireBytes[{80,77,2,2,0}]",
        "FromWireBytes[{80,77,1,17,2,1,0}]",
        "FromWireBytes[{80,77,1,5,2,129,32}]",
        r#"WireBytes[1/3,"Decimal"]"#,
        r#"WireBytes[1/3,"Dyadic"]"#,
        r#"WireBytes[{1,0},"ModInt"]"#,
        r#"WireBytes[{2,1},"Interval"]"#,
    ]);
}

#[test]
fn real_and_complex_roots() {
    check("Part[RealRootIntervals[{1,-1,-1,1},10],2,3]", "2");
    check("Part[RealRootIntervals[{-2,0,1},10],2,1]^2 <= 2", "True");
    check("Part[RealRootIntervals[{-2,0,1},10],2,2]^2 >= 2", "True");
    check("RealRootIntervals[{1,0,1}]", "{}");
    check("Part[ComplexRootDisks[{1,0,1},10],1,2] <= 1/1024", "True");
    check("Part[ComplexRootDisks[{-1,-2*I,1},10],1,3]", "2");
    check("Abs[Part[PolynomialRoots[{1,0,1}],2]^2+1]<1/10^20", "True");
    check(
        "Abs[Part[PolynomialRoots[{1+I,2}],1]+(1+I)/2]<1/10^20",
        "True",
    );
    rejects(&[
        "RealRootIntervals[{0}]",
        "RealRootIntervals[{Pi,1}]",
        "ComplexRootDisks[{0,1},0]",
        "PolynomialRoots[{},10]",
        "PolynomialRoots[{1,0,1},10000]",
    ]);
}

#[test]
fn integral_enclosures() {
    for (integral, expected) in [
        ("CertifiedIntegral[x^2,{x,0,1}]", "1/3"),
        ("CertifiedIntegral[Abs[x],{x,-1,1},4]", "1"),
        ("SimpsonIntegral[x^4,{x,0,1}]", "1/5"),
        ("GaussIntegral[x^6,{x,0,1}]", "1/7"),
        ("GaussIntegral[x^6,{x,2,1}]", "-127/7"),
        ("SimpsonIntegral[x^4,{x,1/3,2/3}]", "31/1215"),
    ] {
        let result = evaluate(&format!("interval={integral}"));
        assert!(result.contains(r#""ok":true"#), "{integral} → {result}");
        check(
            &format!("Part[interval,1] <= {expected} && {expected} <= Part[interval,2]"),
            "True",
        );
    }
    rejects(&[
        "GaussIntegral[Sin[x],{x,0,1}]",
        "SimpsonIntegral[x^999,{x,0,1}]",
        "CertifiedIntegral[x,{x,0,1},999]",
        "CertifiedIntegral[1/x,{x,-1,1}]",
        "CertifiedIntegral[Cos[x],{x,0,Pi}]",
    ]);
}
