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
fn moments() {
    check(
        "{Mean[{1,2,9}],Median[{1,2,9}],Quantile[{1,2,4,9},0.75]}",
        "{4, 2, 5.25}",
    );
    check("Variance[{2,4,6,8}]", "5");
    check("SampleVariance[{1,2,3}]", "1");
    check(
        "RunningMoments[{1,3,5,7}]",
        "{{1, 0}, {2, 1}, {3, 2.6666666666666665}, {4, 5}}",
    );
    check(
        "RunningCovariance[{1,2,3},{2,4,6}]",
        "{0, 0.5, 1.3333333333333333}",
    );
    check("Correlation[{1,2,3},{6,4,2}]", "-1");
    rejects(&[
        "Mean[{}]",
        "SampleVariance[{1}]",
        "Covariance[{1},{1,2}]",
        "Correlation[{1,1},{2,3}]",
        "Quantile[{1,3},2]",
    ]);
}

#[test]
fn tails_and_laws() {
    check("NormalCDF[2,1,2]", "0.5");
    check("NormalSF[0,1,9] > 0", "True");
    check(
        "Abs[NormalSF[0,1,NormalISF[0,1,1/10^20]]-1/10^20] < 1/10^50",
        "True",
    );
    check(
        "Abs[NormalCDF[0,1,NormalQuantile[0,1,0.95]]-0.95] < 1/10^30",
        "True",
    );
    check(r#"Distribution["Binomial",{4,1/2},"PMF",2]"#, "0.375");
    check(r#"Distribution["Poisson",{4},"Quantile",1/2]"#, "4");
    check(r#"Distribution["Categorical",{2,3,5},"PMF",3]"#, "0.5");
    check(
        r#"Distribution["Multinomial",{3,{1,1}},"PMF",{1,2}]"#,
        "0.375",
    );
    let sample = r#"Distribution["Normal",{0,1},"Sample",{42,3}]"#;
    let result = evaluate(sample);
    assert!(result.contains(r#""ok":true"#));
    assert_eq!(result, evaluate(sample));
    rejects(&[
        "NormalCDF[0,0,1]",
        "NormalQuantile[0,1,2]",
        r#"Distribution["Categorical",{1,2},"PMF",0]"#,
        r#"Distribution["Poisson",{2},"PMF",1.5]"#,
        r#"Distribution["Normal",{0,1},"Sample",{42,65536}]"#,
    ]);
}

#[test]
fn fits_and_inference() {
    check("LinearRegression[{1,2,3},{3,5,7}]", "{1, 2, 1}");
    check(
        "MultipleLinearRegression[{{0,0},{1,0},{0,1},{1,1}},{2,3,4,5}]",
        "{2, {1, 2}, 1}",
    );
    check(
        "Abs[Part[LogisticRegression[{{0},{0},{1},{1},{1}},{0,1,1,0,1}],2,1]-Log[2]] < 1/10^20",
        "True",
    );
    check(r#"DistributionFit["Normal",{1,3}]"#, "{2, 1}");
    check(r#"ConjugatePosterior["Beta",{1,1},7,10]"#, "{8, 4}");
    check(
        r#"ConjugatePosterior["Normal",{0,1},{1,2,3},1]"#,
        "{1.5, 0.5}",
    );
    check(
        r#"ConjugatePosterior["Dirichlet",{1,1,1},{3,2,5}]"#,
        "{4, 3, 6}",
    );
    check("TTest[{1,2,3},2]", "{0, 2, 1}");
    check("ChiSquareTest[{10,10},{10,10}]", "{0, 1, 1}");
    check(
        r#"ConfidenceInterval["BootstrapMean",{2,2,2},0.95,10,42]"#,
        "{2, 2}",
    );
    rejects(&[
        r#"ConjugatePosterior["Beta",{1,1},30,10]"#,
        "LinearRegression[{1,1},{2,4}]",
        "WelchTTest[{1},{2,4}]",
        "MultipleLinearRegression[{{1},{1,2}},{1,2}]",
        r#"ConfidenceInterval["BootstrapMean",{1,2},0.9,1000000,42]"#,
    ]);
}
