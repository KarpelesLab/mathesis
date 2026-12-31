// Extract the upstream task/API pairs without running Cargo during a Vite build.
// From frontend/, use node tests/methodCatalogue.js --write after a version bump.
import { readFileSync, writeFileSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { dirname, join } from 'node:path'

export function catalogue(manifest) {
  const file = join(dirname(manifest), 'docs', 'methods.md')
  const entries = readFileSync(file, 'utf8')
    .split('\n')
    .filter((line) => line.startsWith('| ') && !line.startsWith('| Task |'))
    .map((line) => {
      const [, label, api] = line.split('|')
      const task = label.trim().replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
      return [task, Array.from(api.matchAll(/\x60([^\x60]+)\x60/g), (m) => m[1])]
    })
  return Object.fromEntries(entries)
}

if (process.argv.includes('--write')) {
  const metadata = JSON.parse(
    execFileSync('cargo', ['metadata', '--locked', '--format-version', '1'], {
      encoding: 'utf8',
      maxBuffer: 4 * 1024 * 1024,
    }),
  )
  const engine = metadata.packages.find((p) => p.name === 'puremp')
  writeFileSync(
    new URL('../src/methods.json', import.meta.url),
    JSON.stringify(catalogue(engine.manifest_path), null, 2) + '\n',
  )
}
