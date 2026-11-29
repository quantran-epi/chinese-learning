import { copyFileSync, existsSync, mkdirSync, readFileSync } from 'node:fs'
import { words as curated } from '../src/data/words'

// Copy stroke data only for characters that actually appear in the vocabulary.
// Keeps the deploy small (~8MB instead of the full 46MB hanzi-writer-data package).
const outDir = 'public/hanzi'
mkdirSync(outDir, { recursive: true })
const words = JSON.parse(readFileSync('src/data/hsk-generated.json', 'utf8')).w as [string, string, ...unknown[]][]
const chars = new Set<string>()
for (const w of words) for (const char of w[1]) if (/\p{Script=Han}/u.test(char)) chars.add(char)
for (const w of curated) for (const char of w.hanzi) if (/\p{Script=Han}/u.test(char)) chars.add(char)
let copied = 0
let missing: string[] = []
for (const char of chars) {
  const source = `node_modules/hanzi-writer-data/${char}.json`
  if (!existsSync(source)) { missing.push(char); continue }
  copyFileSync(source, `${outDir}/${char}.json`)
  copied++
}
console.log(`Copied ${copied} character stroke files; missing: ${missing.length ? missing.join('') : 'none'}`)
