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

interface Subject {
  id: string
  title: Text
  courses: Course[]
}

// Each row is also a suggested path. The Fourier drawing keeps its original
// /explore/ URL while the other courses have chapter documents of their own.
export const subjects: Subject[] = [
  {
    id: 'foundations',
    title: text('Numbers & algebra', 'Nombres et algèbre', '数と代数'),
    courses: [fractions, algebra, numbers],
  },
  {
    id: 'space',
    title: text('Shape & space', 'Formes et espace', '図形と空間'),
    courses: [geometry, trigonometry],
  },
  {
    id: 'waves',
    title: text('Rotations & waves', 'Rotations et ondes', '回転と波'),
    courses: [complex, waves, drawingCourse],
  },
  { id: 'change', title: text('Change', 'Variations', '変化'), courses: [calculus] },
  { id: 'structure', title: text('Linear systems', 'Systèmes linéaires', '線形系'), courses: [linear, matrices] },
]
export const courses = subjects.flatMap((s) => s.courses).filter((c) => c !== drawingCourse)
