import { entry, t, type Category } from './docsEntry'

export const certifiedDocs: Category[] = [
  {
    id: 'roots',
    title: t('Polynomial roots', 'Racines des polynômes', '多項式の根'),
    fns: [
      entry("PolynomialRoots[coefficients, bits]", ["PolynomialRoots[{1,0,1}]", "PolynomialRoots[{1+I,2},80]"],
        "Approximate all complex roots with multiplicities. List coefficients in ascending powers, starting at the constant. Default precision is 128 bits.",
        "Approche toutes les racines complexes avec leurs multiplicités. Coefficients par puissances croissantes, terme constant en premier. Précision par défaut de 128 bits.",
        "重複度を含む全複素根を近似。係数は定数項から昇べき順に並べる。既定の精度は 128 ビット。"),
      entry("RealRootIntervals[coefficients, bits]", ["RealRootIntervals[{-2,0,1},10]", "RealRootIntervals[{1,-1,-1,1}]"],
        "Isolate each real root as {lower, upper, multiplicity}. Supply exact rational coefficients in ascending powers. Midpoint error ≤ 2⁻ᵇⁱᵗˢ, default 24 bits.",
        "Isole chaque racine réelle sous la forme {borne inférieure, borne supérieure, multiplicité}. Coefficients rationnels exacts par puissances croissantes. Erreur au milieu ≤ 2⁻ᵇⁱᵗˢ, 24 bits par défaut.",
        "各実根を {下限, 上限, 重複度} で分離。係数は有理数で昇べき順に指定。中点の誤差は 2⁻ᵇⁱᵗˢ 以下、既定は 24 ビット。"),
      entry("ComplexRootDisks[coefficients, bits]", ["ComplexRootDisks[{1,0,1},10]", "ComplexRootDisks[{-1,-2*I,1},16]"],
        "Disjoint certified disks {center, radius, multiplicity}. Supply exact real or complex rational coefficients in ascending powers. Default 24 bits.",
        "Disques certifiés disjoints {centre, rayon, multiplicité}. Coefficients à parties rationnelles exactes par puissances croissantes. 24 bits par défaut.",
        "各根を重ならない円板 {中心, 半径, 重複度} で囲む。実部・虚部が有理数の係数を昇べき順に指定。既定は 24 ビット。"),
    ],
  },
  {
    id: 'integral',
    title: t('Certified integration', 'Intégration certifiée', '精度保証付き積分'),
    fns: [
      entry("CertifiedIntegral[f, {x, a, b}, bits]", ["CertifiedIntegral[x^2,{x,0,1}]", "CertifiedIntegral[Abs[x],{x,-1,1},5]"],
        "Enclose the integral between exact lower and upper bounds using interval arithmetic. Use rational endpoints. Target error 2⁻ᵇⁱᵗˢ, default 8 bits. Lower the target bits if refinement runs out.",
        "Encadre l’intégrale par deux bornes exactes en arithmétique d’intervalles. Extrémités rationnelles. Erreur visée de 2⁻ᵇⁱᵗˢ, 8 bits par défaut. Réduisez ce nombre si le budget est dépassé.",
        "区間演算で積分値の厳密な下限と上限を返す。端点は有理数。目標誤差 2⁻ᵇⁱᵗˢ、既定は 8 ビット。計算量の上限を超える場合はビット数を減らす。"),
      entry("SimpsonIntegral[p, {x, a, b}, bits]", ["SimpsonIntegral[x^4,{x,0,1},12]"],
        "Certified Simpson bounds for a polynomial with rational coefficients and endpoints. The fourth derivative controls the error. Target error 2⁻ᵇⁱᵗˢ, default 24 bits.",
        "Bornes certifiées de Simpson pour un polynôme à coefficients et extrémités rationnels. La dérivée quatrième contrôle l’erreur. Erreur visée de 2⁻ᵇⁱᵗˢ, 24 bits par défaut.",
        "有理係数多項式を有理数の端点間でシンプソン法により積分。4 階導関数で誤差を評価し、上下限を返す。目標誤差 2⁻ᵇⁱᵗˢ、既定は 24 ビット。"),
      entry("GaussIntegral[p, {x, a, b}, bits]", ["GaussIntegral[x^6,{x,0,1},18]"],
        "Certified three-point Gaussian quadrature bounds for a polynomial with rational coefficients and endpoints. Uses the sixth derivative. Target error 2⁻ᵇⁱᵗˢ, default 24 bits.",
        "Bornes certifiées par quadrature de Gauss à trois points pour un polynôme à coefficients et extrémités rationnels. Utilise la dérivée sixième. Erreur visée de 2⁻ᵇⁱᵗˢ, 24 bits par défaut.",
        "有理係数多項式を有理数の端点間で 3 点ガウス求積。6 階導関数で誤差を評価し、上下限を返す。目標誤差 2⁻ᵇⁱᵗˢ、既定は 24 ビット。"),
    ],
  },
  {
    id: 'wire',
    title: t('Portable binary data', 'Données binaires portables', '移植可能なバイナリデータ'),
    fns: [
      entry("WireBytes[value, type]", ["WireBytes[-257]", 'WireBytes["1.50","Decimal"]', 'WireBytes[{16,7},"ModInt"]'],
        "Encode a number or exact real matrix as a typed puremp message. Optional types include Nat, Int, Rational, Decimal, Float, Dyadic, ModInt for {value, modulus} and Interval for {lower, upper}.",
        "Encode un nombre ou une matrice réelle exacte en message puremp typé. Types facultatifs Nat, Int, Rational, Decimal, Float, Dyadic, ModInt pour {valeur, module} et Interval pour {borne inférieure, borne supérieure}.",
        "数または有理数行列を型付き puremp メッセージに変換。型は省略可。Nat、Int、Rational、Decimal、Float、Dyadic、{値, 法} には ModInt、{下限, 上限} には Interval を指定。"),
      entry("FromWireBytes[bytes]", ["FromWireBytes[{80,77,1,2,5,1,1}]", "FromWireBytes[WireBytes[-257/3]]", "FromWireBytes[WireBytes[{{1,2},{3,4/5}}]]"],
        "Read a single complete puremp message up to 65,536 bytes. Decimals and dyadics become exact rationals. Invalid tags, trailing bytes and oversized components are rejected.",
        "Lit un message puremp complet de 65 536 octets au maximum. Les décimaux et dyadiques deviennent des rationnels exacts. Rejette les types invalides, les octets en trop et les composantes trop grandes.",
        "65,536 バイト以内の完全な puremp メッセージを 1 件読み込む。十進数と二進有理数は厳密な有理数に変換。不正な型、末尾の余分なバイト、過大な成分はエラー。"),
    ],
  },
]
