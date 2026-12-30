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
fn dirichlet_series() {
    check("DirichletSum[{1,1,1,1},2]", "205/144");
    check(
        "DirichletConvolve[{1,1,1,1,1,1},{1,1,1,1,1,1}]",
        "{1, 2, 2, 3, 2, 4}",
    );
    check("DirichletPower[{1,2,2,3,2,4},1/2]", "{1, 1, 1, 1, 1, 1}");
    check("DirichletInverse[{1,1,1,1,1,1}]", "{1, -1, -1, 0, -1, 1}");
    check("DirichletTwist[{1,2,3,4,5,6},-4]", "{1, 0, -3, 0, 5, 0}");
    check("EulerCoefficients[{1,-1,-1},6]", "{1, 1, 2, 3, 5, 8, 13}");
    check("QuadraticCharacter[-4,8]", "{1, 0, -1, 0, 1, 0, -1, 0}");
    check(
        "QuadraticZetaCoefficients[-4,8]",
        "{1, 1, 0, 1, 2, 0, 0, 1}",
    );
    rejects(&[
        "DirichletPower[{1,1,1},1/2]",
        "EulerCoefficients[{0,2},3]",
        "DirichletConvolve[{1,2},{1}]",
        "DirichletInverse[{0,1}]",
        "DirichletL[{-1,{0}},1]",
        "DirichletL[{4,{-1,0,-2}},1]",
        "QuadraticCharacter[1000,4]",
        "QuadraticZetaCoefficients[-4,9999999]",
    ]);
}

#[test]
fn analytic_values() {
    for identity in [
        "DirichletL[-4,2]-Catalan",
        "DirichletL[{2,{-1,0,-1,1}},1]-Pi/4",
        "PeriodicDirichletL[{1,-1},1]-Log[2]",
        "RegularizedDirichletL[{1},1]-EulerGamma",
        "QuadraticZeta[-4,2]-Zeta[2]*Catalan",
        "GammaC[1]-GammaR[2]",
        "CompletedZeta[2]-CompletedZeta[-1]",
        "CompletedZetaDerivative[2]+CompletedZetaDerivative[-1]",
        "Zeta[2+I]-Conjugate[Zeta[2-I]]",
    ] {
        check(&format!("Abs[{identity}] < 1/10^20"), "True");
    }
    rejects(&[
        "CompletedZeta[0]",
        "GammaC[-1]",
        "PeriodicDirichletL[{1},1]",
    ]);
}

#[test]
fn modular_and_summatory() {
    check("PowerFreeCount[2,100]", "61");
    check("EulerPhiSum[10]", "32");
    check("DivisorSigmaSum[1,10]", "87");
    check("RamanujanTauList[5]", "{1, -24, 252, -1472, 4830}");
    check(r#"QExpansion["J",2]"#, "{1, 744, 196884, 21493760}");
    check("Part[HeckeMatrix[12,2],2,2]==RamanujanTau[2]", "True");
    rejects(&[
        "PowerFreeCount[1,100]",
        r#"QExpansion["Eisenstein",10,5]"#,
        "HeckeMatrix[8,0]",
    ]);
}
