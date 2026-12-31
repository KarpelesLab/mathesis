import { courses } from './courses'
import { heart } from './drawing'

// Keep the original fragment names as view IDs so older bookmarks still open.
// Each presentation also has its own HTML document in the Pages build.
export const presentations = courses.flatMap((course) => [
  { path: 'course/' + course.id + '/', course, lesson: undefined },
  ...course.lessons.map((lesson) => ({
    path: 'course/' + course.id + '/' + lesson.id + '/',
    course,
    lesson,
  })),
])

const base = import.meta.env.BASE_URL

export function hrefFor(route: string): string {
  if (route === heart.route) return base + heart.path
  if (route.startsWith('#course/')) {
    const [, id, lesson] = route.split('/')
    const item = presentations.find((p) => p.course.id === id && p.lesson?.id === lesson)
    if (item) return base + item.path
  }
  return base + route
}

// The drawing predates numbered course steps and has bookmarks by arm count.
export const drawingArms = [1, 2, 4, 8]
export function stepQuery(course: string, index: number) {
  return course === 'drawing' ? '?arms=' + drawingArms[index] : '?step=' + (index + 1)
}

export function currentRoute() {
  const path = location.pathname.slice(base.length).replace(/(?:\/index\.html|\/)$/, '')
  const route = location.hash || (path ? '#' + path : '#courses')
  if (route.startsWith('#course/')) {
    const url = hrefFor(route)
    if (!url.includes('#')) {
      if (location.hash || location.pathname !== url) history.replaceState(null, '', url + location.search)
      return '#' + url.slice(base.length, -1)
    }
  }
  return route
}

export function navigate(route: string, search = '') {
  const url = hrefFor(route) + search
  if (location.pathname + location.search + location.hash !== url) history.pushState(null, '', url)
}

// Use client navigation only for unmodified internal clicks. Open-in-new-tab,
// bookmarking, deep linking and reloading use the same static page URLs.
export function follow(event: MouseEvent) {
  if (
    event.defaultPrevented ||
    event.button !== 0 ||
    event.ctrlKey ||
    event.metaKey ||
    event.shiftKey ||
    event.altKey
  )
    return false
  const a = (event.target as Element).closest<HTMLAnchorElement>('a[href]')
  if (!a || a.target || a.origin !== location.origin) return false
  const page = presentations.find((p) => base + p.path === a.pathname)
  const route =
    a.hash || (a.pathname === base + heart.path ? heart.route : page ? '#' + page.path.slice(0, -1) : '')
  if (route !== heart.route && !/^#(courses$|course\/|notebook$|docs($|\/))/.test(route)) return false
  event.preventDefault()
  navigate(route, (page || route === heart.route) && !a.hash ? a.search : '')
  return true
}
