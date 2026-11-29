import { readFileSync, existsSync } from 'node:fs'
import { words } from '../src/data/words'
import { lessons } from '../src/data/lessons'
import { grammarPoints } from '../src/data/grammar'
import { strokeLessons } from '../src/data/hanzi'

const problems: string[] = []
const ids = new Set<string>()
for (const w of words) {
  if (ids.has(w.id)) problems.push(`duplicate word id ${w.id}`)
  ids.add(w.id)
  if (!w.hanzi || !w.pinyin || !w.meaning) problems.push(`incomplete word ${w.id}`)
  if (![1, 2, 3, 4].includes(w.hsk)) problems.push(`bad hsk level ${w.id}`)
}
for (const l of lessons) for (const e of l.exercises) {
  if (!ids.has(e.wordId)) problems.push(`lesson ${l.id} references missing word ${e.wordId}`)
  if (!e.options.includes(e.answer)) problems.push(`lesson ${l.id} answer not in options: ${e.id}`)
  if (new Set(e.options).size !== e.options.length) problems.push(`duplicate options in ${e.id}`)
}
for (const g of grammarPoints) if (!g.pattern) problems.push(`incomplete grammar ${g.id}`)
for (const s of strokeLessons) if (!s.strokes.length) problems.push(`no strokes for ${s.char}`)

// Generated dataset: every level file must be present and every word must have a Vietnamese gloss.
const raw = JSON.parse(readFileSync('data/generated/hsk-words-raw.json', 'utf8')) as Record<string, { h: string; p: string; m: string }[]>
for (const level of [1, 2, 3, 4]) {
  const path = `data/generated/vi-${level}.json`
  if (!existsSync(path)) { problems.push(`missing ${path}`); continue }
  const vi = JSON.parse(readFileSync(path, 'utf8')) as Record<string, string>
  for (const item of raw[String(level)] ?? []) {
    if (!vi[item.h]) problems.push(`missing Vietnamese gloss for ${item.h} (HSK${level})`)
  }
}

const generated = JSON.parse(readFileSync('src/data/hsk-generated.json', 'utf8')) as { words: typeof words; lessons: typeof lessons; grammar: typeof grammarPoints }
for (const w of generated.words) {
  if (ids.has(w.id)) problems.push(`duplicate generated word id ${w.id}`)
  ids.add(w.id)
  if (!w.hanzi || !w.pinyin || !w.meaning) problems.push(`incomplete generated word ${w.id}`)
}
if (generated.grammar.length !== 339) problems.push(`expected 339 grammar topics, got ${generated.grammar.length}`)

if (problems.length) {
  console.error(`Validation failed (${problems.length}):`)
  for (const p of problems.slice(0, 30)) console.error(' -', p)
  process.exit(1)
}
console.log(`Data valid: ${words.length} seed words, ${lessons.length} lessons, ${grammarPoints.length} grammar points, ${strokeLessons.length} char tutorials.`)
