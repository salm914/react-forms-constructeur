import { mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const from = 'dist/types'
const to = 'dist/types-cjs'

rmSync(to, { recursive: true, force: true })

function copy(dir) {
  for (const name of readdirSync(join(from, dir))) {
    const src = join(from, dir, name)
    if (statSync(src).isDirectory()) {
      copy(join(dir, name))
    } else if (name.endsWith('.d.ts')) {
      const code = readFileSync(src, 'utf8').replace(/(from\s+['"]\.{1,2}\/[^'"]+)\.js(['"])/g, '$1.cjs$2')
      mkdirSync(join(to, dir), { recursive: true })
      writeFileSync(join(to, dir, name.replace(/\.d\.ts$/, '.d.cts')), code)
    }
  }
}

copy('')
