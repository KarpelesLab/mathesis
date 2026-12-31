# Mathesis

**Interactive mathematics courses and an exact computational notebook in your browser.**

Mathesis is a free, client-side mathematics workbench: type an expression in
Wolfram-style syntax and get an *exact* answer, computed on your own machine with
no server round-trip. The math engine is written in Rust, compiled to
WebAssembly, and wrapped in a Vue 3 notebook UI.

> Live at **https://karpeleslab.github.io/mathesis/** (deployed from `master` via
> GitHub Actions).

The interface is available in **English, French, and Japanese** (switch from the
header; it follows your browser by default), and the searchable **Reference**
documents every function with syntax and runnable examples in all three
languages. Engine error messages are currently English only.

## Explore or go straight to work

Start with [a number line](https://karpeleslab.github.io/mathesis/course/complex/).
Scroll to grow a second axis through zero, watch an arrow turn as you multiply
by *i*, then see why its tip traces a circle. The same circle becomes the
boundary of a [Julia set](https://karpeleslab.github.io/mathesis/course/complex/julia/).

The drawing stays beside the explanation, or above it on a phone. Scroll back
to undo a construction or use the arrows to step through the course. Diagrams
respect reduced motion. You can pause continuous motion, replay individual
constructions and open editable examples in the notebook.

**Maths in everyday life** starts with six practical questions. All 18 chapters
are available under **Beginner**. At the end of a story, follow **The maths
behind it** to see the general idea. The concept courses link back to the
stories through **See it in everyday life**.

| Start with a question | Follow the idea |
| --- | --- |
| [How can headphones silence a train hum?](https://karpeleslab.github.io/mathesis/course/headphones/) | Wave cancellation, timing and complex numbers |
| [How can a printer keep the moon round?](https://karpeleslab.github.io/mathesis/course/printing/) | Proportions, scaling and matrix transformations |
| [Should I pack an umbrella?](https://karpeleslab.github.io/mathesis/course/umbrella/) | Conditional probability and the cost of a decision |
| [Which trays should a bakery put in the oven?](https://karpeleslab.github.io/mathesis/course/bakery/) | Resource constraints and linear optimization |
| [Which belt takes my parcel?](https://karpeleslab.github.io/mathesis/course/sorting/) | Binary labels, remainders and 2-adic distance |
| [Can a picture travel lighter?](https://karpeleslab.github.io/mathesis/course/pixels/) | Matrix rank, compression and singular values |

The **Courses** page (`#courses`) also offers 96 courses across the 32 paths below.
Open any chapter directly or filter by subject, level and search terms together.
When a search matches a step or its explanatory note, the result opens at that
step. For instance, [how to read a sum](https://karpeleslab.github.io/mathesis/course/fractions/series/?step=3)
connects the Σ sign to the pieces of a ribbon.
**Find a course by puremp feature** shows a three-level path and related courses.
**Find the maths behind a Rust method** accepts names such as `solve_sylvester`
and leads to the [printer example](https://karpeleslab.github.io/mathesis/course/matrixfunctions/skew/?example=1).

Follow the **Next chapter** link at the end of an explanation or keep scrolling.
Where **Worked examples** is available, open it to explore related questions.
For example, [how wrong could a rounded answer be?](https://karpeleslab.github.io/mathesis/course/factorizations/stability/?example=3)
uses a small linear system to bound the error. The share button keeps the question
in the link. **Open in notebook** lets you change and rerun the calculation.
Use Back to return to the question. All course text is available in English,
French and Japanese.

| Subject | Start here | Continue | Go further |
| --- | --- | --- | --- |
| Numbers and algebra | [Fractions and infinity](https://karpeleslab.github.io/mathesis/course/fractions/) | [Algebra](https://karpeleslab.github.io/mathesis/course/algebra/) | [Number theory](https://karpeleslab.github.io/mathesis/course/numbers/) |
| Shape and space | [Geometry](https://karpeleslab.github.io/mathesis/course/geometry/) | [Trigonometry](https://karpeleslab.github.io/mathesis/course/trigonometry/) | [Topology](https://karpeleslab.github.io/mathesis/course/topology/) |
| Rotations and waves | [Complex numbers](https://karpeleslab.github.io/mathesis/course/complex/) | [Waves and sound](https://karpeleslab.github.io/mathesis/course/waves/) | [Fourier drawing](https://karpeleslab.github.io/mathesis/explore/fourier-drawing/) |
| Chance and data | [Probability](https://karpeleslab.github.io/mathesis/course/probability/) | [Statistics](https://karpeleslab.github.io/mathesis/course/statistics/) | [Bayesian inference](https://karpeleslab.github.io/mathesis/course/bayes/) |
| Discrete mathematics | [Sets and logic](https://karpeleslab.github.io/mathesis/course/logic/) | [Graph theory](https://karpeleslab.github.io/mathesis/course/graphs/) | [Symmetry and groups](https://karpeleslab.github.io/mathesis/course/symmetry/) |
| Change and approximation | [Calculus](https://karpeleslab.github.io/mathesis/course/calculus/) | [Differential equations](https://karpeleslab.github.io/mathesis/course/dynamics/) | [Numerical methods](https://karpeleslab.github.io/mathesis/course/numerics/) |
| Linear systems | [Linear algebra](https://karpeleslab.github.io/mathesis/course/linear/) | [Matrix transformations](https://karpeleslab.github.io/mathesis/course/matrices/) | [Optimization](https://karpeleslab.github.io/mathesis/course/optimization/) |
| How numbers are stored | [Integers](https://karpeleslab.github.io/mathesis/course/integers/) | [Binary fractions](https://karpeleslab.github.io/mathesis/course/binary/) | [Decimal rounding](https://karpeleslab.github.io/mathesis/course/decimal/) |
| Proof and precision | [Intervals and balls](https://karpeleslab.github.io/mathesis/course/bounds/) | [Polynomial roots](https://karpeleslab.github.io/mathesis/course/roots/) | [Certified integration](https://karpeleslab.github.io/mathesis/course/integral/) |
| Beyond ordinary arithmetic | [Finite fields](https://karpeleslab.github.io/mathesis/course/galois/) | [Number fields](https://karpeleslab.github.io/mathesis/course/numberfields/) | [Elliptic curves](https://karpeleslab.github.io/mathesis/course/elliptic/) |
| Patterns in the integers | [Prime numbers](https://karpeleslab.github.io/mathesis/course/primes/) | [p-adic distance](https://karpeleslab.github.io/mathesis/course/padic/) | [Dirichlet series and L-functions](https://karpeleslab.github.io/mathesis/course/lfunctions/) |
| Tools for modelling | [Units](https://karpeleslab.github.io/mathesis/course/units/) | [Sparse matrices](https://karpeleslab.github.io/mathesis/course/sparse/) | [Approximating π](https://karpeleslab.github.io/mathesis/course/constants/) |
| Learning from samples | [Sampling](https://karpeleslab.github.io/mathesis/course/sampling/) | [Distributions](https://karpeleslab.github.io/mathesis/course/distributions/) | [Fitting a model](https://karpeleslab.github.io/mathesis/course/fitting/) |
| Equations and expansions | [Polynomial systems](https://karpeleslab.github.io/mathesis/course/multivariate/) | [Taylor series](https://karpeleslab.github.io/mathesis/course/series/) | [Special functions](https://karpeleslab.github.io/mathesis/course/special/) |
| Computing and data exchange | [Wire format](https://karpeleslab.github.io/mathesis/course/wire/) | [Exact data exchange](https://karpeleslab.github.io/mathesis/course/bridges/) | [Parallel computation](https://karpeleslab.github.io/mathesis/course/parallel/) |
| From sums to products | [Polynomial arithmetic](https://karpeleslab.github.io/mathesis/course/polynomials/) | [Exact algebraic numbers](https://karpeleslab.github.io/mathesis/course/exact/) | [Convolution](https://karpeleslab.github.io/mathesis/course/convolution/) |
| Fractions & binary patterns | [A ratio in four tile sizes](https://karpeleslab.github.io/mathesis/course/continued/) | [One piece of each size](https://karpeleslab.github.io/mathesis/course/egyptian/) | [Four lights, one number](https://karpeleslab.github.io/mathesis/course/bitwise/) |
| Variation in data | [How long is the queue?](https://karpeleslab.github.io/mathesis/course/summaries/) | [Can we predict delivery time?](https://karpeleslab.github.io/mathesis/course/regression/) | [Waiting for a shooting star](https://karpeleslab.github.io/mathesis/course/arrivals/) |
| From primes to zeta functions | [Euler products](https://karpeleslab.github.io/mathesis/course/euler/) | [The zeta function](https://karpeleslab.github.io/mathesis/course/zeta/) | [Squares on a complex grid](https://karpeleslab.github.io/mathesis/course/quadratic/) |
| Integer coordinates | [A grid in disguise](https://karpeleslab.github.io/mathesis/course/normalforms/) | [Different orders, same delivery](https://karpeleslab.github.io/mathesis/course/kernel/) | [When a half belongs to the grid](https://karpeleslab.github.io/mathesis/course/integralbasis/) |
| Decisions from data | [Is the printer slower?](https://karpeleslab.github.io/mathesis/course/confidence/) | [Does the model fit?](https://karpeleslab.github.io/mathesis/course/diagnostics/) | [Will the scanner read the label?](https://karpeleslab.github.io/mathesis/course/classification/) |
| Shapes, light & precision | [The shape of a hanging chain](https://karpeleslab.github.io/mathesis/course/catenary/) | [Light around an edge](https://karpeleslab.github.io/mathesis/course/diffraction/) | [Where did the change go?](https://karpeleslab.github.io/mathesis/course/cancellation/) |
| Finding patterns in data | [A postcard made of chance](https://karpeleslab.github.io/mathesis/course/randomart/) | [Where does the shadow land?](https://karpeleslab.github.io/mathesis/course/projection/) | [Two carts and three springs](https://karpeleslab.github.io/mathesis/course/modes/) |
| Oscillations & special functions | [How a drum moves](https://karpeleslab.github.io/mathesis/course/bessel/) | [Orthogonal polynomials](https://karpeleslab.github.io/mathesis/course/orthogonal/) | [Timing a pendulum](https://karpeleslab.github.io/mathesis/course/pendulum/) |
| Hidden structure | [Which points are multiples?](https://karpeleslab.github.io/mathesis/course/ideals/) | [Multiplication that can be undone](https://karpeleslab.github.io/mathesis/course/fieldunits/) | [The Lambert W function](https://karpeleslab.github.io/mathesis/course/lambert/) |
| Clocks, counts & sequences | [Clocks that meet again](https://karpeleslab.github.io/mathesis/course/clocks/) | [The numbers a sieve leaves behind](https://karpeleslab.github.io/mathesis/course/divisors/) | [How many patterns fit?](https://karpeleslab.github.io/mathesis/course/recurrences/) |
| Changing coordinates | [Can nine be two cubes?](https://karpeleslab.github.io/mathesis/course/cubes/) | [How late is the echo?](https://karpeleslab.github.io/mathesis/course/echo/) | [Why do hot spots fade?](https://karpeleslab.github.io/mathesis/course/heating/) |
| Working with large matrices | [Two receipts, two prices](https://karpeleslab.github.io/mathesis/course/factorizations/) | [Can a machine make half a stretch?](https://karpeleslab.github.io/mathesis/course/matrixfunctions/) | [How warm is the middle of the bar?](https://karpeleslab.github.io/mathesis/course/iteration/) |
| Modular forms & periods | [Modular forms from counting](https://karpeleslab.github.io/mathesis/course/modular/) | [Eisenstein series](https://karpeleslab.github.io/mathesis/course/eisenstein/) | [Periods of a modular form](https://karpeleslab.github.io/mathesis/course/periods/) |
| From measurements to models | [Between the measurements](https://karpeleslab.github.io/mathesis/course/interpolation/) | [Follow a moving ball](https://karpeleslab.github.io/mathesis/course/trajectories/) | [Find the shape that fits](https://karpeleslab.github.io/mathesis/course/gradients/) |
| Approximation, extensions & proof | [Reading a curve backwards](https://karpeleslab.github.io/mathesis/course/approximants/) | [Towers of number fields](https://karpeleslab.github.io/mathesis/course/towers/) | [How can we prove a number is prime?](https://karpeleslab.github.io/mathesis/course/certificates/) |
| Sums, areas & spectra | [How many cubes in a pyramid?](https://karpeleslab.github.io/mathesis/course/powersums/) | [How much water passed the gauge?](https://karpeleslab.github.io/mathesis/course/quadrature/) | [Which waves fit inside the frame?](https://karpeleslab.github.io/mathesis/course/spectra/) |

A few places to jump in directly

- [Rearrange four triangles](https://karpeleslab.github.io/mathesis/course/geometry/pythagoras/) to see why the squares of two sides add up to the square of the hypotenuse.
- [Turn a Möbius strip](https://karpeleslab.github.io/mathesis/course/topology/mobius/) to follow its single side.
- [Close a bridge](https://karpeleslab.github.io/mathesis/course/graphs/shortest-path/?step=5) to change the fastest route between islands.
- [Read a clue backwards](https://karpeleslab.github.io/mathesis/course/bayes/conditional/) by gathering just the envelopes with a seal.
- [Follow a pen on eight rotating arms](https://karpeleslab.github.io/mathesis/explore/fourier-drawing/?arms=8), then choose **Draw your own** to try a sketch.

The build emits an HTML document with the text of each course and chapter,
plus a sitemap for GitHub Pages. Older links such as `#course/linear/lattice`
still work.

Open **Notebook** (`#notebook`) to start calculating immediately. Press Enter
to run, Shift+Enter for a new line, or click a previous expression to reuse it.
The draft and results stay in place while you explore other views in the tab.
Open **Reference** (`#docs`) to search functions, click a signature to bookmark
it (for example `#docs/ShortestVector`), or choose an example to edit and run.
The same catalogue powers completion and signature help in the editor.

## The name

*Mathesis* (μάθησις) derives from the ancient Greek word for "learning" or "that
which is learned". It typically refers to the rigorous, active pursuit of
knowledge — particularly mathematical and scientific discipline.

## Philosophy

Mathesis is a **frontend**. It owns the *language* — a lexer, parser, and
evaluator for a Wolfram-style surface syntax — and the *presentation* (KaTeX
rendering, the notebook). It deliberately owns as little *mathematics* as
possible: every real computation is delegated to dependency-free, pure-Rust
engines, and anything Mathesis implements itself is a temporary stand-in until an
adequate crate exists to hold it.

Engines:

- [`puremp`](https://github.com/KarpelesLab/puremp) — exact arbitrary-precision
  integers, rationals, floats, polynomials, lattices and algebraic number fields.
- [`z3rs`](https://github.com/KarpelesLab/z3rs) — a pure-Rust Z3 port
  for solving constraints, optimization and logic.

## Exploring puremp 0.3.14

| Notebook example | What to look for |
| --- | --- |
| `NormalSF[0,1,9]` | The small probability beyond nine standard deviations, evaluated directly. |
| `CertifiedIntegral[x^2,{x,0,1},8]` | Two rational endpoints enclosing the area 1/3. |
| `ComplexRootDisks[{1,0,1},10]` | Separate disks around the two square roots of −1. |
| `DirichletConvolve[{1,1,1,1},{1,1,1,1}]` | Counts of the divisors of 1 through 4. |
| `FromWireBytes[WireBytes[2^53+1]]` | A round trip preserving the last bit of a large integer. |
| `GFMultiply[2,{1,1,1},{0,1},{1,1}]` | Two elements of a four-element field multiply to one. |
| `BestFraction["pi",113]` | The fraction 355/113. Check the sign of its error with `FractionError["pi",113]`. |
| `IntervalBounds[4-(x-2)^2,{x,1,3}]` | Compare with `IntervalBounds[x*(4-x),{x,1,3}]` to see how repeated variables can widen a bound. |

The [real-function picker](https://karpeleslab.github.io/mathesis/#docs/RealFunction)
offers a runnable example for every operation in `puremp::RealFunction::ALL`.
Search by a name such as `airy` or `beta` or run `RealFunctions["airy"]` in a cell.
For example, `RealFunction["airy_ai",{0},128]` requests a 128-bit result.
Constants take an empty argument list. The notebook caps output precision
for this command at 1024 bits.

`CertifiedIntegral` uses interval bounds for supported elementary expressions.
`SimpsonIntegral` and `GaussIntegral` use exact polynomial derivatives and
currently require rational polynomials. Root and polynomial commands that
take coefficient lists expect the constant term first.

Try `Fourier[{1,I,-1,-I}]` to isolate one frequency, or use
`InverseFourier[%]` to recover the samples. `QRDecomposition`,
`SingularValueDecomposition` and `SymmetricEigensystem` accept real
matrices. These numerical transforms default to 128 bits.

`TaylorCoefficients[Sin[x],{x,0,5}]` gives exact coefficients. For a
numerical integral, try `NIntegrate[x^2,{x,0,1}]`. For an initial-value
problem, `ODESolve[y,{t,0,1},{y,1}]` estimates the endpoint of y′ = y.
Both solvers use empirical error estimates. The reference also covers
exact unit conversion, simplex optimization, sparse entries, Gröbner bases,
and multivariate reduction and substitution.

The notebook and z3rs share one puremp dependency. Rust applications can
also import the mathematical APIs through `mathesis::puremp`, including
structured proof certificates and algorithm-specific options. The browser
uses the stable Rust mathematical features, without native CLI, C ABI, thread
or nightly SIMD requirements.

### Rust integrations and coverage

`frontend/src/enginePaths.ts` maps each Cargo flag to a notebook function and
course, a host integration, or an existing API without a guided course. The
feature audit checks this map against the locked Cargo dependency graph.
The locked 0.3.14 curriculum has three additional checks.

| What is checked | What counts |
| --- | --- |
| 63 tasks in puremp’s `docs/methods.md` | Each task and its Rust API names lead to a chapter or worked question. For native-only methods, smaller notebook calculations illustrate the mathematics. |
| 343 of 346 notebook reference entries | A course calculation calls the function or uses the constant. A mention or reference link alone does not count. The existing `DiscreteLog`, `IndexCalculus` and `FactorGNFS` entries have no guided course. |
| All 184 named real operations and 22 distribution families | The browser engine evaluates examples using the named operations. Tests also check the fitting families, distribution queries, confidence intervals and conjugate updates. |

These counts describe the published guide and notebook. The Rust re-export
provides the full typed API. Multiple Rust implementations and performance
options can share one mathematical lesson.

Use `cargo test --locked --all-features` to exercise the optional stable host
build. Mathesis forwards `std`, `serde`, `rand`, `num-traits`, `ffi`, `parallel`
and `parallel-pool`. The upstream `cli` flag builds puremp’s separate calculator.
Nightly consumers can opt into `puremp/simd` with Cargo dependency feature
syntax. The web build uses its own explicit feature list.

When bumping the dependency, regenerate both catalogues. Check the changes
against `frontend/src/methodPaths.ts` and `frontend/src/worked/`. Append new examples
to preserve existing numbered links. The curriculum test uses a built WebAssembly
package, so run it after the browser build.

```sh
cargo run --locked --quiet --example real_signatures > frontend/src/realSignatures.txt
cargo test --locked
(cd frontend && node tests/methodCatalogue.js --write && npm run wasm)
(cd frontend && node --test tests/coverage.mjs tests/curriculum.mjs)
```

### More notebook examples

| Try in the notebook | What to look for |
| --- | --- |
| `EgyptianFraction[4/13]` | The three fractions 1/4, 1/18 and 1/468 add up to 4/13. Try the optional methods `"Short"` and `"Shortest"`. |
| `MultiplicativeOrder[PrimitiveRoot[17], 17]` | The generator visits all 16 nonzero residues before returning to 1. |
| `Factor[x^4-1]` and `FactorList[x^4-1, x, 5]` | The quadratic factor over the rationals splits further modulo 5. |
| `MachineNumber[1/10, 32] - 1/10` | The exact rounding error of a 32-bit floating-point number. |
| `FromDigits[BaseForm[12345/7, 62], 62]` | Rational numbers round-trip exactly through bases from 2 to 62. |
| `IntegerLinearSolve[{{2,3}},{1}]` | One integer solution of 2x + 3y = 1. `IntegerKernel[{{2,3}}]` gives the directions to the others. |
| `ShortestVector[{{3,1},{2,2}}]` | Subtracting the two long rows gives a vector of length √2. Its negative is equally short. |
| `ECRank[-2,0]` and `ECRationalPoints[-2,0,5]` | Compare a certified rank with a bounded search for points of infinite order. |
| `SeededInteger[42, 100, 5, "GMP"]` | Reproduce the same five draws without changing the platform random source. |

### Number fields across notebook cells

Run these expressions in order. The first defines θ with θ² = 5. The second
constructs the golden ratio. `FieldMinimalPolynomial` returns the coefficients
of x² − x − 1, constant term first.

```text
t = NumberField[{-5, 0, 1}]
gold = (1 + t)/2
FieldMinimalPolynomial[gold]
FieldNorm[gold]
AlgebraicIntegerQ[gold]
IntegralBasis[t]
IdealNorm[PrincipalIdeal[1 + t]]
```

Field elements keep their defining field through arithmetic, including when
the displayed result is rational. `FieldCoordinates` extracts the coefficients.
`FieldDiscriminant` uses the maximal order, while `PolynomialDiscriminant`
uses the monic defining polynomial. `PrimeIdealFactors` returns rows of
`{ideal, ramification index, residue degree, norm}`. Ideals support sums,
products, nonnegative powers, equality and inclusion. Use `Part[list, i, …]`
to extract list entries by one-based index. `ClassGroup` and `ClassNumber`
support an explicit `"Buchmann"` method for quadratics. Fundamental units are
available for real quadratic fields.

### Methods and limits

- `ProvePrime` checks puremp's certificate. An unsuccessful proof attempt
  reports an error. `FactorGNFS` attempts a split into two factors.
  `DiscreteLog` picks its own algorithm and `IndexCalculus` can reuse one
  precomputation for several targets.
- `ECOrder` chooses a point-counting method automatically. Supply `"Naive"`,
  `"Schoof"` or `"SEA"` to compare methods. Omit the prime argument to
  `ECAdd` and `ECMultiply` for rational points. A failed `SumOfTwoCubes`
  search leaves the question open.
- `HermiteDecomposition` gives {H,U} with H = U·A and `SmithDecomposition`
  gives {U,D,V} with D = U·A·V. Lattices use **row** vectors. The certified
  floating-point LLL routines handle dependent generators. For
  `LatticeReduceTransform`, U·A has zero rows first and the reduced basis
  below them. `BKZReduce` uses enumeration and `SieveBKZ` uses a heuristic
  sieve. `ShortestVector` is exact by default. Its optional `"Sieve"` mode
  gives a candidate and `"Certified"` verifies the optimum by enumeration.
- `BinaryRound`, `MachineNumber` and `FromDyadicParts` return exact fractions.
  `DecimalForm` formats a terminating decimal or rounds to significant digits.
  Use a quoted decimal with `DecimalParts` to preserve trailing zeros.
  Bit positions start at zero and signed bytes use two’s complement.
- The reference includes syntax and runnable examples in English, French and
  Japanese. Computation errors are currently in English.


## What works today

Exact evaluation of a numeric core:

| You type | You get |
| --- | --- |
| `2^128` | `340282366920938463463374607431768211456` |
| `1/3 + 1/3 + 1/3` | `1` |
| `1/2 + 1/3` | `5/6` (rendered as a fraction) |
| `(1 + 1/2)^10` | `59049/1024` |
| `20!` | `2432902008176640000` |
| `Factor[360]` | `2³ · 3² · 5` |
| `GCD[462, 1071]` | `21` |
| `Fibonacci[100]` | `354224848179261915075` |
| `PrimeQ[2^61 - 1]` | `True` |
| `Sqrt[152399025]` | `12345` |
| `Pi` | `π` &nbsp; (≈ 3.141592653589793) |
| `Sqrt[2]` | `√2` &nbsp; (≈ 1.4142135623730951) |
| `N[Pi, 40]` | `3.1415926535897932384626433832795028841972` |
| `Sin[Pi/4]` | `0.7071067811865476` |
| `D[x^3 + x, x]` | `1 + 3 x²` |
| `Det[D[{x + y, x y}, {{x, y}}]]` | `x - y` |

**Exact is preferred, with the decimal shown alongside.** Results are kept exact
whenever possible, and anything that isn't a plain integer also shows a decimal
approximation (`≈ …`):

- **exact** — integers, rationals (in lowest terms), and irrational leaves kept
  in symbolic form: `Pi` → π, `Sqrt[2]` → √2, each with its decimal beneath.
- **real** — an arbitrary-precision decimal, used when a result can't be kept
  exact. It is *contagious*: `1/3 + 1/3` stays exact `1`, but `1/3 + Pi` (and
  `Sin[1]`, `2·Pi`, …) becomes a real. Reals show ~16 digits; `N[x, d]` shows `d`.

There is no symbolic simplifier yet, so exact irrationals survive only as leaves:
`Sqrt[2]` stays √2, but `2·Pi` collapses to a decimal.

Syntax supported: integer & exact-decimal literals, `+ - * / ^`, unary minus,
postfix `!`, parentheses, `{lists}`, function calls `Head[args]`, and `%` for the
previous result. **Juxtaposition is multiplication**, as in Mathematica — `2 x`,
`x y`, and `3(x + 1)` all mean products, binding like `*` (so `x y^2` is
`x*(y^2)`). **Session variables** bind with `=` — `x = RandomPrime[1000]`,
then reuse `x` in later cells (`==` remains equality; built-in constants like
`Pi` are protected). Variables live for the browser session and clear on reload. Wolfram-style
`(* … *)` comments (nestable) are allowed anywhere whitespace is.

Builtins (all delegating to `puremp`):

- **Arithmetic & general** — `Power`, `Sqrt`, `Abs`, `Sign`, `N`, `Floor`,
  `Ceiling`, `Round`, `IntegerPart`, `FractionalPart`.
- **Number theory** — `Factor`, `Divisors`, `DivisorSigma`, `EulerPhi`,
  `MoebiusMu`, `Radical`, `GCD`, `LCM`, `PrimeQ`, `NextPrime`, `PreviousPrime`,
  `Factorial`, `Binomial`, `Multinomial`, `Fibonacci`, `LucasL`, `Mod`,
  `Quotient`, `PowerMod`, `ModularInverse`, `ExtendedGCD`, `JacobiSymbol`,
  `ChineseRemainder`, `SqrtMod`, `DiscreteLog`, `EvenQ`, `OddQ`, `IntegerQ`.
- **Rationals** — `Numerator`, `Denominator`, `ContinuedFraction`,
  `FromContinuedFraction`, `Rationalize`.
- **Elliptic curves** (`y² = x³ + a·x + b`) — over `GF(p)` for prime `p`:
  `ECAdd[a,b,p,P,Q]` (group law), `ECMultiply[a,b,p,k,P]` (`k·P`), `ECOrder[a,b,p]`
  (point count), `ECPointOrder`, `ECPointQ`; plus `ECDiscriminant[a,b]` and
  `ECjInvariant[a,b]`. Points are `{x, y}`; the identity (point at infinity) is
  `{}`. e.g. on `y²=x³+2x+2` over `GF(17)`, `ECOrder[2,2,17]` → `19` and
  `ECMultiply[2,2,17,19,{5,1}]` → `{}`.
- **Randomness** — `RandomInteger[{min, max}]`, `RandomReal[{min, max}]`,
  `RandomChoice[list]`, `RandomPrime[max]`, and `RandomBytes[n]` (hex). A
  trailing count on supported forms returns a list. These and `RandomBits`
  use the platform CSPRNG. `SeededBits` and `SeededInteger` start a separate,
  predictable MT19937 stream per call for reproducible experiments. Keep
  secrets out of notebooks and shared URLs.
- **Constants & transcendentals** — `Pi`, `E`, `EulerGamma`, `Catalan`; `Exp`,
  `Log` (`Log[x]` natural, `Log[b, x]` base `b`), `Log2`, `Log10`; `Sin`, `Cos`,
  `Tan`, `ArcSin`, `ArcCos`, `ArcTan` (`ArcTan[x, y]` = atan2); `Sinh`, `Cosh`,
  `Tanh`, `ArcSinh`, `ArcCosh`, `ArcTanh`; the special functions `Erf`, `Erfc`,
  the Riemann zeta `Zeta`, `Gamma`, `LogGamma`, `Beta`, `PolyGamma` (digamma /
  nth polygamma), and Bessel `BesselJ`/`BesselI`/`BesselY`/`BesselK`; and
  `Identify` — an inverse symbolic calculator that guesses a closed form for a
  high-precision number (`Identify[Pi^2/6]` → `π²/6`, `Identify[Zeta[3]]` →
  `ζ(3)`).
- **Complex** — the imaginary unit `I`, plus `Re`, `Im`, `Conjugate`, `Abs`,
  `Arg`. Kept **exact** (Gaussian-rational) when possible — `(1 + I)^2` → `2 I`,
  `Sqrt[-4]` → `2 I`, `1/(1 + I)` → `1/2 - 1/2 I` — and an arbitrary-precision
  **inexact** complex once an irrational or transcendental enters: `Pi*I`
  → `3.14159… I`, `Sqrt[-2]` → `1.41421… I`, `Exp[I*Pi]` ≈ `-1`. `Sqrt`, `Exp`,
  `Log`, `Sin`, and `Cos` accept complex arguments.
- **Calculus** (symbolic, polynomials over ℚ) — `D` differentiates polynomial
  expressions exactly, with free symbols as the variables: `D[f, x]` (partial
  derivative), `D[f, x, y]` (successive), `D[f, {x, n}]` (n-th), `D[f, {{x, y, …}}]`
  (gradient), and `D[{f1, f2, …}, {{x, y, …}}]` (the Jacobian matrix). Results
  are polynomial values that feed back into arithmetic and into `Det` — so
  `Det[D[{…}, {{x, y, z}}]]` is an exact Jacobian determinant. Only polynomial
  expressions are supported for now (no `Sin`, `Exp`, … — a temporary stand-in
  until a symbolic engine crate exists to delegate to). The showcase example in
  the Reference is the map from Alpöge's 2026 counterexample to the
  [Jacobian conjecture](https://en.wikipedia.org/wiki/Jacobian_conjecture):
  Mathesis verifies exactly that its Jacobian determinant is the constant `-2`,
  even though the map is not injective (`F(1, 0, 2) = F(0, 6, -142)`).
- **Linear algebra** (exact, over rationals) — `Det` (entries may also be
  polynomials, e.g. a Jacobian from `D`), `Inverse`, `Transpose`,
  `Dot`, `MatrixRank`, `LinearSolve`, `IdentityMatrix`, `Eigenvalues` (exact real
  spectrum as **algebraic numbers** — radicals where possible, e.g.
  `Eigenvalues[{{0,1},{2,0}}]` → `{√2, -√2}`; complex eigenvalues are omitted);
  `LatticeReduce` (LLL
  reduction of an integer basis, optional second argument δ ∈ (1/4, 1]).
  Rectangular list-of-lists render as bracketed matrices.
- **Plotting** — `Plot[expr, {x, a, b}]` draws a 2D curve (a list of expressions
  plots several at once); `Plot3D[expr, {x, a, b}, {y, c, d}]` draws a surface you
  can drag to rotate. The expression is sampled numerically with the plot
  variable bound; out-of-domain points become gaps.
- **Solving / theorem proving** (via [`z3rs`](https://github.com/KarpelesLab/z3rs),
  a pure-Rust Z3 port) —
  - `SatisfiableQ[c]` → `True`/`False` (is `c` satisfiable?); `TautologyQ[f]` →
    is `f` valid, i.e. true for every assignment (`TautologyQ[Implies[p && Implies[p, q], q]]`
    → `True`, `TautologyQ[x + 1 > x, Reals]` → `True`). `FindInstance[c, vars]` finds one
    satisfying assignment; `Solve[c, vars]` returns **all** solutions over the
    integers (sorted, capped), or one over the reals. A **univariate polynomial
    equation** is solved exactly instead — `Solve[x^2 == 2, x]` →
    `{-√2, √2}`, `Solve[x^2 - x - 1 == 0, x]` → `{½ - ½√5, ½ + ½√5}` (roots are
    exact algebraic numbers, radicals where possible; higher degree as decimals).
    A multi-solution `Solve`
    renders as a **table** (variables × solutions, with a count); a single
    `FindInstance` as exact, typeset rules (`{x → 6, y → 4}`, reals as fractions
    like `x → 3/2`). An optional third argument picks the domain: `Integers`
    (default) or `Reals`. Constraints use `== != < <= > >= && ||` and the heads `And`,
    `Or`, `Not`, `Implies`, `Xor`. Variables used only in boolean positions are
    inferred as propositions, so pure logic works too — `SatisfiableQ[p || q]`
    → `True`, `SatisfiableQ[Implies[p, q] && p && Not[q]]` → `False`.
    Nonlinear constraints can't be *solved* (z3rs decides only linear
    arithmetic), but genuinely impossible ones are still refuted:
    `SatisfiableQ[x^2 == -1]` → `False`.
  - `Maximize[obj, constraints, {vars}]` / `Minimize[…]` do linear optimization,
    returning `{optimum, {x → …}}` (unbounded/infeasible objectives error
    clearly).
    Only *linear* arithmetic is decidable; a nonlinear constraint (a product or
    power of two unknowns) comes back as a clear "unknown" error.
  - `SMT["…"]` runs a raw SMT-LIB 2 script and shows the solver's verbatim output
    (decides QF_LIA / QF_LRA / QF_UF / QF_AX / QF_BV). The engine is sound and
    terminating: a work budget yields `unknown`, never a hang.
  - The relational/logical operators also work standalone: `2 < 3` → `True`.

## Make a visualization

Open **Notebook → Visualize**. Draw a continuous outline, then choose **Run**.
Mathesis samples 96 equally spaced points along the closed path. The real
and imaginary parts of each sample are its x and y coordinates. puremp’s
FFT turns the sequence into rotating arrows, sorted by radius. Press play
and compare the traced path with the original points. **All** uses every
frequency, so the tip returns to every sample, up to numerical precision.

The menu also has six editable starting points. Try these directly in cells.

```text
Manipulate[VectorPlot[{-y-a*x,x-a*y},{x,-4,4},{y,-3,3}],{a,0.2,-1,1,0.05}]
ContourPlot[(x^2-1)^2 + 2*y^2,{x,-1.6,1.6},{y,-1,1}]
ParametricPlot[{Cos[3*t],Sin[4*t]},{t,0,2*Pi}]
Manipulate[PolarPlot[Cos[k*t],{t,0,2*Pi}],{k,5,1,12,1}]
Manipulate[Graphics[{Circle[{0,0},1],Arrow[{{0,0},{Cos[t],Sin[t]}}],Point[{Cos[t],Sin[t]}]},{x,-2,2},{y,-1.5,1.5}],{t,1,0,6.28,0.01}]
```

- Touch the vector field to trace the streamline through that point. Set
  a to zero to get circles, then try positive and negative values.
- Touch the contour map to follow a line of equal height. On a curve,
  select the point to inspect or animate the trace.
- `Graphics` accepts `Point`, `Circle`, `Text`, `Arrow`, `Line` and `Polygon`.
  `Manipulate` adds up to six controls of the form
  `{name, start, min, max, step}`. It also works with `Plot` and `Plot3D`.
- Live plots use real browser numbers for display. Their formulas support
  arithmetic, powers, trigonometric and hyperbolic functions, Exp, Log, Sqrt,
  Abs, Floor and Ceiling. The worker resolves numeric constants once. Dragging
  a control leaves session variables unchanged.

## Sharing

A course’s Share button links to the current illustrated step. In a notebook, share one
visualization or the entire notebook. For an expression that refers to a variable
or `%` from a previous cell, share the notebook to include the preceding inputs.
The inputs are encoded into the URL hash (`#c=…` for one computation, `#n=…` for
a notebook) — no server is involved — and opening the link replays them locally.
Optional `&v=…` data preserves parameters, the selected point, trace position,
circle count, and 3D camera. Recipients can continue exploring. The link
contains the inputs, so avoid sharing private data.
Use the **Share** button in the header for the whole notebook, or hover a cell
for its own share button. On supported devices this opens the native share sheet
(`navigator.share`); otherwise the link is copied to the clipboard.

## Long-running computations

The engine runs in a **Web Worker**, so the UI never freezes — even on an
accidental `3000000!`. There is no wall-clock limit: a computation runs until it
finishes or you stop it. After a few seconds a running cell shows a *"this is
taking some time — click stop to cancel"* notice, and the **Stop** button
terminates the worker (pure wasm can't be interrupted cooperatively) and
respawns a fresh one. Results large enough to choke the renderer are shown as
truncated text instead of typeset math.

## Repository layout

```
Cargo.toml            # the wasm engine crate (Rust)
src/                  # lexer → parser → evaluator, delegating math to puremp
  lexer.rs  parser.rs  ast.rs  value.rs  eval.rs  lib.rs
frontend/             # Vue 3 + Vite notebook UI
  src/App.vue         # navigation and notebook
  src/courses.ts      # course directory
  src/components/learn/boards/ # diagrams, translated explanations and examples
  src/docs.ts         # searchable reference and editor completions
  src/components/     # Editor (CodeMirror) + MathOutput (KaTeX)
  src/engine.ts       # loads the wasm module
.github/workflows/    # build wasm + frontend, deploy to Pages
```

## Building

CI builds the site using `.github/workflows/pages.yml`. To build locally use
Rust 1.95 or later with the `wasm32-unknown-unknown` target, [`wasm-pack`],
and Node 20 or later.

```sh
# 1. Compile the Rust engine to wasm (outputs to frontend/src/pkg/)
wasm-pack build --target web --out-dir frontend/src/pkg --release

# 2. Run the notebook UI
cd frontend
npm install
npm run dev
```

Rust tests for the engine run without any wasm tooling:

```sh
cargo test
```

After building the Wasm package and installing the frontend dependencies,
run the Vue type check, production build and Chromium tests from `frontend/`.
The tests also evaluate the reference examples and check KaTeX rendering.

```sh
npx playwright install chromium
npm run test:ui
```

Set `CHROMIUM_PATH` to use a local Chromium executable instead.

[`wasm-pack`]: https://rustwasm.github.io/wasm-pack/

## License

MIT — see [LICENSE](LICENSE).
