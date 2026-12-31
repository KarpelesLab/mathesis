import { attachExamples } from './worked'
import { text, type Text, type Course } from './courseTypes'
import { drawingCourse } from './drawing'
import complex from './components/learn/boards/complex'
import waves from './components/learn/boards/waves'
import matrices from './components/learn/boards/matrices'
import calculus from './components/learn/boards/calculus'
import linear from './components/learn/boards/linear'
import fractions from './components/learn/boards/fractions'
import algebra from './components/learn/boards/algebra'
import numbers from './components/learn/boards/numbers'
import geometry from './components/learn/boards/geometry'
import trigonometry from './components/learn/boards/trigonometry'

import graphs from './components/learn/boards/graphs'
import topology from './components/learn/boards/topology'
import probability from './components/learn/boards/probability'
import statistics from './components/learn/boards/statistics'

import bayes from './components/learn/boards/bayes'

import logic from './components/learn/boards/logic'
import symmetry from './components/learn/boards/symmetry'
import dynamics from './components/learn/boards/dynamics'
import numerics from './components/learn/boards/numerics'
import optimization from './components/learn/boards/optimization'

import integers from './components/learn/boards/integers'
import binary from './components/learn/boards/binary'
import decimal from './components/learn/boards/decimal'

import bounds from './components/learn/boards/bounds'
import roots from './components/learn/boards/roots'
import integral from './components/learn/boards/integral'

import galois from './components/learn/boards/galois'
import numberfields from './components/learn/boards/numberfields'
import elliptic from './components/learn/boards/elliptic'

import primes from './components/learn/boards/primes'
import padic from './components/learn/boards/padic'
import lfunctions from './components/learn/boards/lfunctions'

import units from './components/learn/boards/units'
import sparse from './components/learn/boards/sparse'
import constants from './components/learn/boards/constants'

import sampling from './components/learn/boards/sampling'
import distributions from './components/learn/boards/distributions'
import fitting from './components/learn/boards/fitting'

import multivariate from './components/learn/boards/multivariate'
import series from './components/learn/boards/series'
import special from './components/learn/boards/special'

import wire from './components/learn/boards/wire'
import bridges from './components/learn/boards/bridges'
import parallel from './components/learn/boards/parallel'

import polynomials from './components/learn/boards/polynomials'
import exact from './components/learn/boards/exact'
import convolution from './components/learn/boards/convolution'

import headphones from './components/learn/boards/headphones'
import printing from './components/learn/boards/printing'
import umbrella from './components/learn/boards/umbrella'
import bakery from './components/learn/boards/bakery'
import sorting from './components/learn/boards/sorting'
import pixels from './components/learn/boards/pixels'

import continued from './components/learn/boards/continued'
import egyptian from './components/learn/boards/egyptian'
import bitwise from './components/learn/boards/bitwise'

import summaries from './components/learn/boards/summaries'
import regression from './components/learn/boards/regression'
import arrivals from './components/learn/boards/arrivals'

import euler from './components/learn/boards/euler'
import zeta from './components/learn/boards/zeta'
import quadratic from './components/learn/boards/quadratic'

import normalforms from './components/learn/boards/normalforms'
import kernel from './components/learn/boards/kernel'
import integralbasis from './components/learn/boards/integralbasis'

import confidence from './components/learn/boards/confidence'
import diagnostics from './components/learn/boards/diagnostics'
import classification from './components/learn/boards/classification'

import catenary from './components/learn/boards/catenary'
import diffraction from './components/learn/boards/diffraction'
import cancellation from './components/learn/boards/cancellation'

import randomart from './components/learn/boards/randomart'
import projection from './components/learn/boards/projection'
import modes from './components/learn/boards/modes'

import bessel from './components/learn/boards/bessel'
import orthogonal from './components/learn/boards/orthogonal'
import pendulum from './components/learn/boards/pendulum'

import ideals from './components/learn/boards/ideals'
import fieldunits from './components/learn/boards/fieldunits'
import lambert from './components/learn/boards/lambert'

import clocks from './components/learn/boards/clocks'
import divisors from './components/learn/boards/divisors'
import recurrences from './components/learn/boards/recurrences'

import cubes from './components/learn/boards/cubes'

import factorizations from './components/learn/boards/factorizations'
import matrixfunctions from './components/learn/boards/matrixfunctions'
import iteration from './components/learn/boards/iteration'

import modular from './components/learn/boards/modular'
import eisenstein from './components/learn/boards/eisenstein'
import periods from './components/learn/boards/periods'

import echo from './components/learn/boards/echo'
import heating from './components/learn/boards/heating'

import interpolation from './components/learn/boards/interpolation'
import trajectories from './components/learn/boards/trajectories'
import gradients from './components/learn/boards/gradients'

import approximants from './components/learn/boards/approximants'
import towers from './components/learn/boards/towers'
import certificates from './components/learn/boards/certificates'

import powersums from './components/learn/boards/powersums'
import quadrature from './components/learn/boards/quadrature'

import spectra from './components/learn/boards/spectra'

interface Subject {
  id: string
  title: Text
  courses: Course[]
}

// Each row is also a suggested path. The Fourier drawing keeps its original
// /explore/ URL while the other courses have chapter documents of their own.
export const subjects: Subject[] = [
  {
    id: 'everyday',
    title: text('Maths in everyday life', 'Les maths du quotidien', '暮らしの中の数学'),
    courses: [headphones, printing, umbrella, bakery, sorting, pixels],
  },
  {
    id: 'foundations',
    title: text('Numbers & algebra', 'Nombres et algèbre', '数と代数'),
    courses: [fractions, algebra, numbers],
  },
  {
    id: 'space',
    title: text('Shape & space', 'Formes et espace', '図形と空間'),
    courses: [geometry, trigonometry, topology],
  },
  {
    id: 'waves',
    title: text('Rotations & waves', 'Rotations et ondes', '回転と波'),
    courses: [complex, waves, drawingCourse],
  },
  {
    id: 'data',
    title: text('Chance & data', 'Hasard et données', '確率とデータ'),
    courses: [probability, statistics, bayes],
  },
  {
    id: 'discrete',
    title: text('Discrete mathematics', 'Mathématiques discrètes', '離散数学'),
    courses: [logic, graphs, symmetry],
  },
  {
    id: 'change',
    title: text('Change & approximation', 'Variations et approximation', '変化と近似'),
    courses: [calculus, dynamics, numerics],
  },
  {
    id: 'structure',
    title: text('Linear systems', 'Systèmes linéaires', '線形系'),
    courses: [linear, matrices, optimization],
  },
  {
    id: 'formats',
    title: text('How numbers are stored', 'Écrire les nombres', '数の表し方'),
    courses: [integers, binary, decimal],
  },
  {
    id: 'certified',
    title: text('Proof & precision', 'Preuves et précision', '証明と精度'),
    courses: [bounds, roots, integral],
  },
  {
    id: 'extensions',
    title: text('Beyond ordinary arithmetic', 'Au-delà de l’arithmétique usuelle', '数の世界を広げる'),
    courses: [galois, numberfields, elliptic],
  },
  {
    id: 'patterns',
    title: text('Patterns in the integers', 'Motifs dans les entiers', '整数の規則性'),
    courses: [primes, padic, lfunctions],
  },
  {
    id: 'modelling',
    title: text('Tools for modelling', 'Outils de modélisation', 'モデル化の道具'),
    courses: [units, sparse, constants],
  },
  {
    id: 'inference',
    title: text('Learning from samples', 'Apprendre des échantillons', '標本から学ぶ'),
    courses: [sampling, distributions, fitting],
  },
  {
    id: 'expansions',
    title: text('Equations & expansions', 'Équations et développements', '方程式と展開'),
    courses: [multivariate, series, special],
  },
  {
    id: 'computing',
    title: text('Computing & data exchange', 'Calcul et échange de données', '計算とデータ交換'),
    courses: [wire, bridges, parallel],
  },
  {
    id: 'calculations',
    title: text('From sums to products', 'Des sommes aux produits', '和から積へ'),
    courses: [polynomials, exact, convolution],
  },
  {
    id: 'pieces',
    title: text('Fractions & binary patterns', 'Fractions et motifs binaires', '分数とビットの模様'),
    courses: [continued, egyptian, bitwise],
  },
  {
    id: 'processes',
    title: text('Variation in data', 'Les variations des données', 'データのばらつき'),
    courses: [summaries, regression, arrivals],
  },
  {
    id: 'zetas',
    title: text('From primes to zeta functions', 'Des nombres premiers aux fonctions zêta', '素数からゼータ関数へ'),
    courses: [euler, zeta, quadratic],
  },
  {
    id: 'integerbases',
    title: text('Integer coordinates', 'Coordonnées entières', '整数座標'),
    courses: [normalforms, kernel, integralbasis],
  },
  {
    id: 'predictions',
    title: text('Decisions from data', 'Décider à partir des données', 'データで判断する'),
    courses: [confidence, diagnostics, classification],
  },
  {
    id: 'signals',
    title: text('Shapes, light & precision', 'Formes, lumière et précision', '形と光と精度'),
    courses: [catenary, diffraction, cancellation],
  },
  {
    id: 'patternsdata',
    title: text('Finding patterns in data', 'Reconnaître les motifs', 'データの規則性'),
    courses: [randomart, projection, modes],
  },
  {
    id: 'oscillations',
    title: text('Oscillations & special functions', 'Oscillations et fonctions spéciales', '振動と特殊関数'),
    courses: [bessel, orthogonal, pendulum],
  },
  {
    id: 'objects',
    title: text('Hidden structure', 'Structures cachées', '隠れた構造'),
    courses: [ideals, fieldunits, lambert],
  },
  {
    id: 'integerpatterns',
    title: text('Clocks, counts & sequences', 'Horloges, comptages et suites', '時計と数え方と数列'),
    courses: [clocks, divisors, recurrences],
  },
  {
    id: 'transformations',
    title: text('Changing coordinates', 'Changer de coordonnées', '座標を変える'),
    courses: [cubes, echo, heating],
  },
  {
    id: 'matrixmethods',
    title: text('Working with large matrices', 'Calculer avec de grandes matrices', '大きな行列を扱う'),
    courses: [factorizations, matrixfunctions, iteration],
  },
  {
    id: 'forms',
    title: text('Modular forms & periods', 'Formes modulaires et périodes', 'モジュラー形式と周期'),
    courses: [modular, eisenstein, periods],
  },
  {
    id: 'simulation',
    title: text('From measurements to models', 'Des mesures aux modèles', '測定からモデルへ'),
    courses: [interpolation, trajectories, gradients],
  },
  {
    id: 'certification',
    title: text('Approximation, extensions & proof', 'Approximation, extensions et preuve', '近似・拡大・証明'),
    courses: [approximants, towers, certificates],
  },
  {
    id: 'numericaltools',
    title: text('Sums, areas & spectra', 'Sommes, aires et spectres', '和・面積・スペクトル'),
    courses: [powersums, quadrature, spectra],
  },
]
export const courses = subjects.flatMap((s) => s.courses).filter((c) => c !== drawingCourse)
attachExamples(courses)

// Keep the everyday examples and their more abstract counterparts connected
// in both directions without changing the chapters of the original courses.
export function connections(course: Course) {
  return courses.filter((c) => course.applicationOf?.includes(c.id) || c.applicationOf?.includes(course.id))
}

// Follow a subject's reading order. At the end of a path, pick up an idea
// from its final chapter instead of moving to an unrelated catalogue entry.
const continuations = new Map<string, Course>()
for (const { courses: path } of subjects) {
  for (let i = 1; i < path.length; i++) continuations.set(path[i - 1].id, path[i])
}
const connectionsAcrossPaths: [Course, Course][] = [
  [headphones, echo],
  [printing, matrixfunctions],
  [umbrella, confidence],
  [bakery, linear],
  [sorting, bitwise],
  [pixels, factorizations],
  [numbers, clocks],
  [topology, graphs],
  [drawingCourse, convolution],
  [bayes, fitting],
  [symmetry, galois],
  [numerics, roots],
  [optimization, gradients],
  [decimal, bounds],
  [integral, quadrature],
  [elliptic, cubes],
  [lfunctions, euler],
  [constants, continued],
  [fitting, diagnostics],
  [special, bessel],
  [parallel, graphs],
  [convolution, echo],
  [bitwise, wire],
  [arrivals, distributions],
  [quadratic, ideals],
  [integralbasis, numberfields],
  [classification, regression],
  [cancellation, bounds],
  [modes, spectra],
  [pendulum, integral],
  [lambert, numerics],
  [recurrences, series],
  [cubes, numberfields],
  [heating, spectra],
  [iteration, sparse],
  [periods, lfunctions],
  [gradients, projection],
  [certificates, elliptic],
  [spectra, bessel],
]
for (const [from, to] of connectionsAcrossPaths) continuations.set(from.id, to)

export function nextCourse(course: Course) {
  return continuations.get(course.id)
}
