//! Exercise the same public expression surface as the Web Worker, including
//! session bindings, nested results and argument checks before calling puremp.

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
fn number_theory() {
    check("Binomial[-3, 3]", "-10");
    check("(-1)^18446744073709551615", "-1");
    check("IntegerRootRem[-29,3]", "{-3, -2}");
    check("IntegerRoot[2^100,5]", "1048576");
    check("{PerfectPowerQ[-27], PerfectSquareQ[-4]}", "{True, False}");
    check("KroneckerSymbol[3,8]", "-1");
    check("CarmichaelLambda[8]", "2");
    check("MultiplicativeOrder[PrimitiveRoot[17],17]", "16");
    check("PrimitiveRootList[7]", "{3, 5}");
    check("InverseTotient[8]", "{15, 16, 20, 24, 30}");
    check("TotientQ[14]", "False");
    check(
        "{Jacobsthal[30], JacobsthalPrimorial[4], JacobsthalWitness[30]}",
        "{6, 10, 2}",
    );
    check("ProvePrime[2^89-1]", "True");
    check("ProvePrime[561]", "False");
    check("split=FactorGNFS[202]", "{2, 101}");
    check("PowerModSec[-7,101,13] == PowerMod[-7,101,13]", "True");
    check("IndexCalculus[4,{4,16,64},65543,32771]", "{1, 2, 3}");
    rejects(&[
        "IntegerRoot[-2]",
        "IntegerRoot[1,0]",
        "ProvePrime[1/2]",
        "PowerModSec[1,2,4]",
        "PowerModSec[1,-1,5]",
        "PrimitiveRoot[8]",
        "IndexCalculus[2,1,4,3]",
    ]);
}

#[test]
fn exact_representations() {
    check("EgyptianFraction[4/13]", "{1/4, 1/18, 1/468}");
    check("EgyptianFraction[-1/3]", "{-1, 1/2, 1/6}");
    check(r#"EgyptianFraction[5/6,"Shortest",2]"#, "{1/2, 1/3}");
    check(r#"EgyptianFraction[1/7,"Short"]"#, "{1/7}");
    check("BaseForm[61,62]", "z");
    check("FromDigits[BaseForm[-987654321/23,62],62]", "-987654321/23");
    check(
        "FromDigits[BaseForm[{-7,0,2^65},16],16]",
        "{-7, 0, 36893488147419103232}",
    );
    check(r#"FromDigits["-a.8",16]"#, "-21/2");
    check("FromDigits[{1,0,1},2]", "5");
    check("FromDyadicParts[DyadicParts[3/8]]", "3/8");
    check("DecimalForm[1/8,2]", "0.12");
    check(r#"DecimalForm[1/8,2,"HalfUp"]"#, "0.13");
    check(r#"DecimalParts["1.2500"]"#, "{12500, -4, 5}");
    check("TerminatingDecimalQ[1/7]", "False");
    check(r#"BinaryRound[1/3,4,"Floor"]"#, "5/16");
    check(r#"BinaryRound[1/3,4,"Ceiling"]"#, "11/32");
    check("MachineNumber[1/10,32]", "13421773/134217728");
    check(
        "MachineNumber[1/10,64]",
        "3602879701896397/36028797018963968",
    );
    check("PadicDigits[1/3,5,4]", "{0, {2, 3, 1, 3}}");
    check("PadicAbs[25/3,5]", "1/25");
    rejects(&[
        "BaseForm[42,63]",
        "FromDigits[{2},2]",
        r#"FromDigits["1/0",10]"#,
        "DecimalForm[1/3]",
        "DecimalForm[1/2,0]",
        "DyadicParts[1/3]",
        "PadicDigits[1,4,3]",
        "BinaryRound[1,0]",
        r#"EgyptianFraction[5/6,"Shortest",1]"#,
    ]);
}

#[test]
fn signed_bits_and_bytes() {
    check(
        "{BitNot[0],BitAnd[-1,3],BitOr[1,4],BitXor[7,2]}",
        "{-1, 3, 5, 5}",
    );
    check(
        "{BitGet[-1,2^40],BitScan0[7,0],BitScan1[12,0]}",
        "{1, 3, 2}",
    );
    check("{BitSet[0,4],BitClear[-1,3],BitFlip[10,1]}", "{16, -9, 8}");
    check("HammingDistance[-1,-16]", "4");
    check("BitCount[BitShiftLeft[15,130]]", "4");
    check(
        r#"{BitShiftRight[-5,1],BitShiftRight[-5,1,"Ceiling"],BitRemainder[-5,1,"Down"]}"#,
        "{-3, -2, -1}",
    );
    check("IntegerBytes[-129]", "{255, 127}");
    check(r#"IntegerBytes[513,"LittleEndian",False]"#, "{1, 2}");
    check(
        r#"FromIntegerBytes[IntegerBytes[-2^100-1,"LittleEndian"],"LittleEndian"] == -2^100-1"#,
        "True",
    );
    rejects(&[
        "BitSet[1,-1]",
        "BitCount[-1]",
        "BitScan0[-1,0]",
        "FromIntegerBytes[{256}]",
        "BitShiftLeft[1,2^40]",
        "HammingDistance[-1,1]",
    ]);
}

#[test]
fn seeded_streams_restart_without_affecting_random_calls() {
    check(
        "SeededBits[5489,32,3]",
        "{3499211612, 581869302, 3890346734}",
    );
    check(
        r#"SeededBits[42,32,3,"Python"]"#,
        "{2746317213, 478163327, 107420369}",
    );
    check(r#"SeededInteger[42,100,5,"GMP"]"#, "{57, 25, 71, 17, 28}");
    check("RandomBits[16] < 2^16", "True");
    check(
        "SeededBits[5489,32,3]",
        "{3499211612, 581869302, 3890346734}",
    );
    rejects(&[
        "SeededInteger[1,0,2]",
        "SeededBits[0,2^40,2]",
        "RandomBits[2^40]",
    ]);
}

#[test]
fn normal_forms_and_lattices() {
    check("m={{2,4},{6,8}}", "{{2, 4}, {6, 8}}");
    check("InvariantFactors[m]", "{2, 4}");
    check("SmithNormalForm[m]", "{{2, 0}, {0, 4}}");
    check(
        "Dot[Dot[Part[SmithDecomposition[m],1],m],Part[SmithDecomposition[m],3]]",
        "{{2, 0}, {0, 4}}",
    );
    check("Dot[Part[HermiteDecomposition[m],2],m]", "{{2, 0}, {0, 4}}");
    check("IntegerLinearSolve[{{2,3}},{1}]", "{-1, 1}");
    check("Dot[{{2,3}},Transpose[IntegerKernel[{{2,3}}]]]", "{{0}}");
    check("ImageBasis[{{2,4},{3,6}}]", "{{2, 3}}");
    check("LatticeReduceFP[{{2,0},{3,0},{0,5}}]", "{{1, 0}, {0, 5}}");
    check(
        "Dot[Part[LatticeReduceTransform[{{2,0},{3,0},{0,5}}],2],{{2,0},{3,0},{0,5}}]",
        "{{0, 0}, {1, 0}, {0, 5}}",
    );
    for method in ["Exact", "Certified", "Sieve"] {
        // Both signs are valid. Check the length and lattice membership.
        let v = evaluate(&format!(
            r#"v=ShortestVector[{{{{3,1}},{{2,2}}}},"{method}"]"#
        ));
        assert!(v.contains("{-1, 1}") || v.contains("{1, -1}"), "{v}");
        check("Part[v,1]^2+Part[v,2]^2", "2");
    }
    check("ClosestVector[{{3,1},{2,2}},{4,1}]", "{3, 1}");
    for algorithm in ["BKZReduce", "SieveBKZ"] {
        check(
            &format!("Abs[Det[{algorithm}[{{{{3,1}},{{2,2}}}},2,2]]]"),
            "4",
        );
    }
    rejects(&[
        "Part[{1},0]",
        "SmithNormalForm[{{}}]",
        "IntegerLinearSolve[{{2}},{1}]",
        "IntegerLinearSolve[{{2}},{1,2}]",
        "ClosestVector[{{1}},{1,2}]",
        "ShortestVector[{{0,0}}]",
        "LatticeReduceFP[{{1}},1,1/2]",
        "BKZReduce[{{1}},1]",
    ]);
}

#[test]
fn polynomials() {
    check("CoefficientList[(1+x)^4,x]", "{1, 4, 6, 4, 1}");
    check("FromCoefficientList[{0,1,2},x]", "x + 2 x^2");
    check("poly=FromCoefficientList[{1,2,1},x]", "1 + 2 x + x^2");
    check("Factor[%]", "(1 + x)^2");
    check("CoefficientList[poly,x]", "{1, 2, 1}");
    check("CoefficientList[D[x^3,x],x]", "{0, 0, 3}");
    check("Factor[2*(x+1)^2]", "2 * (1 + x)^2");
    check("FactorList[x^2-1,x,2]", "{{1, 1}, {1 + x, 2}}");
    check("PolynomialGCD[x^3-1,x^2-1,x]", "-1 + x");
    check(
        "PolynomialQuotientRemainder[x^3+1,x-1,x]",
        "{1 + x + x^2, 2}",
    );
    rejects(&[
        "FactorList[x^2+1,x,4]",
        "FactorList[x+1/2,x,2]",
        "PolynomialQuotientRemainder[x,0,x]",
    ]);
}

#[test]
fn number_fields_and_ideals() {
    check("t=NumberField[CoefficientList[x^2-5,x]]", "θ");
    check("t^2 == 5", "True");
    check("FieldCoordinates[(1+t)/2]", "{1/2, 1/2}");
    check("FieldNorm[1+t]", "-4");
    check("FieldTrace[1+t]", "2");
    check("FieldMinimalPolynomial[t^2]", "{-5, 1}");
    check("FieldCharacteristicPolynomial[t^2]", "{25, -10, 1}");
    check("FieldMatrix[t]", "{{0, 5}, {1, 0}}");
    check("AlgebraicIntegerQ[(1+t)/2]", "True");
    check("FieldSignature[t]", "{2, 0}");
    check(
        "{PolynomialDiscriminant[t],FieldDiscriminant[t],FieldIndex[t]}",
        "{20, 5, 2}",
    );
    check("FieldNorm[FundamentalUnit[t]]", "-1");
    check("ClassNumber[{5,0,1}]", "2");
    check(r#"ClassGroup[{5,0,1},"Buchmann"]"#, "{2}");
    check("IdealNorm[PrincipalIdeal[1+t]]", "4");
    check("PrincipalIdeal[2 t] <= PrincipalIdeal[t]", "True");
    check("IdealNorm[Part[PrimeIdealFactors[{5,0,1},2],1,1]^2]", "4");
    rejects(&[
        "NumberField[{-1,0,1}]",
        "IntegralBasis[{1/2,0,1}]",
        "PrimeIdealFactors[t,4]",
        "1/(t^2-5)",
        "PrincipalIdeal[t/2]",
        "t+NumberField[{-2,0,1}]",
    ]);
}

#[test]
fn elliptic_curves() {
    for method in ["Naive", "SEA", "Schoof"] {
        check(&format!(r#"ECOrder[2,2,17,"{method}"]"#), "19");
    }
    check("ECRank[-2,0]", "1");
    check("Part[ECDescent[-2,0,10],1]", "{1, 1}");
    check("ECTorsionQ[-2,0,{0,0}]", "True");
    check("ECMultiply[-2,0,2,{2,2}]", "{9/4, -21/8}");
    check("ECAdd[-2,0,{2,2},{2,-2}]", "{}");
    check("ECRationalPoints[-2,0,5]", "{{-1, 1}, {2, 2}}");
    check("PointToCubes[9,CubesToPoint[9,{1,2}]]", "{1, 2}");
    check("Part[SumOfTwoCubes[9],1]^3+Part[SumOfTwoCubes[9],2]^3", "9");
    rejects(&[
        r#"ECOrder[1,1,3,"SEA"]"#,
        "ECRank[0,0]",
        "ECAdd[-2,0,{1,0},{}]",
        "CubesToPoint[5,{1,2}]",
    ]);
}

#[test]
fn transforms_and_decompositions() {
    check("Fourier[{1,I,-1,-I}]", "{0, 4, 0, 0}");
    check("InverseFourier[{0,4,0,0}]", "{1, I, -1, -I}");
    check("ListConvolve[{1,2,3},{1,1}]", "{1, 3, 5, 3}");
    check("Part[SymmetricEigensystem[{{2,1},{1,2}}],1]", "{1, 3}");
    check(
        "Part[SingularValueDecomposition[{{1,1.5},{0,1}}],2]",
        "{2, 0.5}",
    );
    check(
        "Part[QRDecomposition[{{1,0},{0,2}}],2]",
        "{{-1, 0}, {0, -2}}",
    );
    rejects(&[
        "SingularValueDecomposition[{{}}]",
        "QRDecomposition[{{1},{2,3}}]",
        "Fourier[{1},0]",
        "SymmetricEigensystem[{{1,1},{0,1}}]",
    ]);
}

#[test]
fn exact_and_numerical_methods() {
    check("NIntegrate[x^2,{x,0,1}]", "0.3333333333333333");
    check("ODESolve[y,{t,0,1},{y,1}]", "2.718281828459045");
    check("UnitConvert[90,\"km/h\",\"m/s\"]", "25");
    check("SparseEntries[{{0,3},{1/2,0}}]", "{{1, 2, 3}, {2, 1, 1/2}}");
    check("SimplexMaximize[{3,2},{{1,1},{1,0}},{4,2}]", "{10, {2, 2}}");
    check(
        "TaylorCoefficients[Sin[x],{x,0,5}]",
        "{0, 1, 0, -1/6, 0, 1/120}",
    );
    check("DerivativeAt[Exp[x],{x,0,4}]", "1");
    check("GroebnerBasis[{x-y,y^2-1},{x,y}]", "{x - y, -1 + y^2}");
    check("PolynomialReduce[x^2+y,{x},{x,y}]", "{{x}, y}");
    check("PolynomialSubstitute[x^2-y,x,y+1]", "1 + y + y^2");
    rejects(&[
        "UnitConvert[3,\"m\",\"s\"]",
        "SimplexMaximize[{1},{{1,2}},{5}]",
        "NIntegrate[1/x,{x,0,1}]",
        "ODESolve[x,{x,0,1},{x,1}]",
        "DerivativeAt[1/x,{x,0,3}]",
        "GroebnerBasis[{x+y},{x}]",
        "PolynomialReduce[x,{0},{x}]",
    ]);
}

#[test]
fn live_diagrams_keep_bindings_local() {
    check("a=42", "42");
    let s = evaluate("Manipulate[ParametricPlot[{Sin[t],a*Cos[t]},{t,0,2*Pi}],{a,1,0,2,0.1}]");
    assert!(
        s.contains(r#""plot":"ParametricPlot""#) && s.contains(r#""initial":1"#),
        "{s}"
    );
    check("a", "42");
    let s = evaluate(r#"Graphics[{Text["<&>",{0,0}],Line[{{0,0},{1,1}}]},{x,-2,2},{y,-2,2}]"#);
    assert!(s.contains(r#""label":"<&>""#), "{s}");
    let s = evaluate("FourierDrawing[{{1,0},{0,1},{-1,0},{0,-1}}]");
    assert!(s.contains(r#""coeffs":[[0,0],[1,0],[0,0],[0,0]]"#), "{s}");
    rejects(&[
        "VectorPlot[x,{x,0,1},{y,0,1}]",
        "Manipulate[Plot[x,{x,0,1}],{x,1,0,2,0.5}]",
        "Manipulate[Plot[x,{x,0,1}],{n,1,0,2,0}]",
        "ContourPlot[x,{x,0,1},{x,0,1}]",
        "Graphics[{Point[{1} ]},{x,0,2},{y,0,2}]",
        "FourierDrawing[{{1,1}}]",
        "PolarPlot[unknown[t],{t,0,2}]",
    ]);
}
