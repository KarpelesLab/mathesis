// Each path points to a whole three-level course. Keep host build options
// separate from calculations that a reader can run in the browser.
export const engineVersion = '0.3.14'
interface Path {
  scope: 'math' | 'host' | 'api'
  course?: string
  reference?: string
}
const math = (course: string, reference: string): Path => ({ scope: 'math', course, reference })
const host = (course: string): Path => ({ scope: 'host', course })

export const enginePaths: Record<string, Path> = {
  algebraic: math('exact', 'AlgebraicRoot'),
  alloc: host('bridges'),
  ball: math('bounds', 'BallBounds'),
  cli: host('bridges'),
  complex: math('complex', 'I'),
  decimal: math('decimal', 'DecimalForm'),
  default: host('bridges'),
  dlog: { scope: 'api' },
  dyadic: math('binary', 'DyadicParts'),
  elliptic: math('elliptic', 'ECAdd'),
  ffi: host('bridges'),
  fft: math('convolution', 'ListConvolve'),
  float: math('binary', 'RealFunction'),
  galois: math('galois', 'GFMultiply'),
  gnfs: { scope: 'api' },
  identify: math('constants', 'Identify'),
  int: math('integers', 'IntegerBytes'),
  integral: math('integral', 'CertifiedIntegral'),
  interval: math('bounds', 'IntervalBounds'),
  lattice: math('linear', 'LatticeReduce'),
  lfunctions: math('lfunctions', 'DirichletL'),
  linalg: math('matrices', 'SingularValueDecomposition'),
  matrix: math('matrices', 'Det'),
  multivariate: math('multivariate', 'GroebnerBasis'),
  'num-traits': host('bridges'),
  numberfield: math('numberfields', 'NumberField'),
  numerics: math('dynamics', 'ODESolve'),
  padic: math('padic', 'PadicDigits'),
  parallel: host('parallel'),
  'parallel-pool': host('parallel'),
  poly: math('polynomials', 'PolynomialGCD'),
  primality: math('primes', 'ProvePrime'),
  rand: host('sampling'),
  rational: math('fractions', 'Denominator'),
  roots: math('roots', 'RealRootIntervals'),
  serde: host('bridges'),
  series: math('series', 'TaylorCoefficients'),
  simd: host('parallel'),
  simplex: math('optimization', 'SimplexMaximize'),
  sparse: math('sparse', 'SparseEntries'),
  stats: math('distributions', 'NormalCDF'),
  std: host('bridges'),
  symbolic: math('multivariate', 'PolynomialSubstitute'),
  units: math('units', 'UnitConvert'),
  wire: math('wire', 'WireBytes'),
}

export function featuresOf(id: string) {
  return Object.keys(enginePaths).filter((f) => enginePaths[f].course === id)
}
