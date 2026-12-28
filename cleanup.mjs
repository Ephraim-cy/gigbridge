// Run from the gigbridge folder:  node cleanup.mjs   (commit first, so you can undo)
import { existsSync, readdirSync, readFileSync, writeFileSync, rmSync } from 'node:fs'
import { join, relative } from 'node:path'
const root = import.meta.dirname
const at = p => join(root, p)
const read = p => readFileSync(at(p), 'utf8')
if (!existsSync(at('src/pages/public/landing/CreativeCard.jsx'))) {
  console.error('Stopped, nothing changed. Put this file in the gigbridge folder.')
  process.exit(1)
}

// 1. Stray copy src/src: removed only if every file in it also exists in src.
if (existsSync(at('src/src'))) {
  const files = readdirSync(at('src/src'), { recursive: true, withFileTypes: true }).filter(e => e.isFile())
    .map(e => relative(at('src/src'), join(e.parentPath, e.name)))
  const unique = files.filter(f => !existsSync(at(join('src', f))))
  if (unique.length) console.log('KEPT src/src, it has files found nowhere else:', unique)
  else { rmSync(at('src/src'), { recursive: true }); console.log('removed src/src') }
}

// 2. Files nothing imports any more.
for (const f of ['src/pages/public/landing/studios.js', 'src/pages/public/portfolio/TarigPortfolioCard.jsx', 'src/pages/public/portfolio/TarigPortfolioCard.css'])
  if (existsSync(at(f))) { rmSync(at(f)); console.log('removed', f) }

// 3. CSS for the old 3D cards, and rules repeated word for word.
function clean(css) {
  const rules = []
  let i = 0
  while (i < css.length) {
    const open = css.indexOf('{', i)
    if (open < 0) break
    let depth = 1, j = open + 1
    for (; j < css.length && depth; j++) depth += css[j] === '{' ? 1 : css[j] === '}' ? -1 : 0
    const head = css.slice(i, open).replace(/\/\*[\s\S]*?\*\//g, '').trim()
    const body = css.slice(open + 1, j - 1)
    if (head.startsWith('@media')) {
      const inner = clean(body)
      if (inner) rules.push(`${head}{\n${inner}\n}`)
    } else if (head.startsWith('@')) rules.push(`${head}{${body}}`)
    else {
      const keep = head.split(/,(?![^(]*\))/).map(s => s.trim())
        .filter(s => !/\.(st|tag|ctl|info)(?![\w-])|\.studio:nth-child/.test(s))
      if (keep.length) rules.push(`${keep.join(',')}{${body}}`)
    }
    i = j
  }
  return rules.filter((r, n) => rules.lastIndexOf(r) === n).join('\n')
}
const cssPath = 'src/pages/public/Landing.css'
writeFileSync(at(cssPath), clean(read(cssPath)) + '\n')
console.log('tidied', cssPath)

// 4. Drawing code only the old 3D cards used.
const paintPath = 'src/pages/public/landing/painters.js'
let skip = false
const painters = read(paintPath).split('\n').filter(line => {
  if (/^(function|var|const|export|import)\b/.test(line)) skip = /^function (card|T2|feed)\(|^var PAL=|^import \* as THREE/.test(line)
  return !skip
}).join('\n')
  .replace(/var P=\{[^}]*\};/, 'var P={logo:logo,social:social,frame:frame,ui:ui};')
  .replace(/export \{[^}]*\}/, 'export { cv, land, P }')
writeFileSync(at(paintPath), painters)
console.log('tidied', paintPath)

// 5. The one-time scripts.
rmSync(at('apply-cards.mjs'), { force: true })
rmSync(at('cleanup.mjs'), { force: true })
console.log('Done. Now run: npm run build')
