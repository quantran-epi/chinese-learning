import { readFileSync, existsSync } from 'node:fs'
import { words } from '../src/data/words'
import { lessons } from '../src/data/lessons'
import { grammarPoints } from '../src/data/grammar'
import { strokeLessons } from '../src/data/hanzi'

function checkDuplicateKeys(text: string, label: string) {
  const keys = text.match(/"(?:[^"\\]|\\.)*"\s*:/g) ?? []
  const seen = new Set<string>()
  for (const raw of keys) {
    const key = raw.slice(0, raw.lastIndexOf('"')).replace(/^"/, '')
    if (seen.has(key)) problems.push(`duplicate JSON key ${key} in ${label}`)
    seen.add(key)
  }
}
const problems: string[] = []
const ids = new Set<string>()
for (const w of words) {
  if (ids.has(w.id)) problems.push(`duplicate word id ${w.id}`)
  ids.add(w.id)
  if (!w.hanzi || !w.pinyin || !w.meaning) problems.push(`incomplete word ${w.id}`)
  if (![1, 2, 3, 4, 5, 6, 7].includes(w.hsk)) problems.push(`bad hsk level ${w.id}`)
}
const grammarIds = new Set<string>(grammarPoints.map((g) => g.id))
for (const l of lessons) {
  if (!l.exercises.some((e) => e.type === 'listen')) problems.push(`no listen exercise in ${l.id}`)
  for (const e of l.exercises) {
  if (e.wordId && !ids.has(e.wordId)) problems.push(`lesson ${l.id} references missing word ${e.wordId}`)
  if (e.grammarId && !grammarIds.has(e.grammarId)) problems.push(`lesson ${l.id} references missing grammar ${e.grammarId}`)
  if (!e.options.includes(e.answer)) problems.push(`lesson ${l.id} answer not in options: ${e.id}`)
  if (new Set(e.options).size !== e.options.length) problems.push(`duplicate options in ${e.id}`)
  }
}
for (const g of grammarPoints) if (!g.pattern) problems.push(`incomplete grammar ${g.id}`)
for (const s of strokeLessons) if (!s.strokes.length) problems.push(`no strokes for ${s.char}`)

// Generated dataset: every level file must be present and every word must have a Vietnamese gloss.
const raw = JSON.parse(readFileSync('data/generated/hsk-words-raw.json', 'utf8')) as Record<string, { h: string; p: string; m: string }[]>
for (const level of [1, 2, 3, 4]) {
  const path = `data/generated/vi-${level}.json`
  if (!existsSync(path)) { problems.push(`missing ${path}`); continue }
  const viText = readFileSync(path, 'utf8')
  checkDuplicateKeys(viText, path)
  const vi = JSON.parse(viText) as Record<string, string>
  for (const item of raw[String(level)] ?? []) {
    if (!vi[item.h]) problems.push(`missing Vietnamese gloss for ${item.h} (HSK${level})`)
  }
}

const packed = JSON.parse(readFileSync('src/data/hsk-generated.json', 'utf8')) as {
  w: [string, string, string, string, number][]
  g: [string, string, string, string, unknown, number][]
  l: [string, string, number, number[], [string, string, string, number, string[], string, string | null][]][]
}
const generatedWords = packed.w.map(([id, hanzi, pinyin, meaning]) => ({ id, hanzi, pinyin, meaning }))
const generatedGrammar = packed.g.map(([id, title, pattern, explanation, examples, hsk]) => ({ id, title, pattern, explanation, examples, hsk }))
const generatedLessons = packed.l.map(([id, title, hsk, grammarIdx, exercises]) => ({
  id, title, hsk,
  grammarIds: grammarIdx.map((i) => packed.g[i]?.[0]),
  exercises: exercises.map(([eId, type, prompt, ref, options, answer]) => ({
    id: eId, type, prompt, options, answer,
    wordId: ref >= 0 ? packed.w[ref]?.[0] : undefined,
    grammarId: ref < -1 ? packed.g[-ref - 2]?.[0] : undefined
  }))
}))
for (const w of generatedWords) {
  if (ids.has(w.id)) problems.push(`duplicate generated word id ${w.id}`)
  ids.add(w.id)
  if (!w.hanzi || !w.pinyin || !w.meaning) problems.push(`incomplete generated word ${w.id}`)
}
if (generatedWords.some((w) => /(?:peddle|fracture|extort|fatigue|renovation|numerous|retort|radical)\b|see also|[一-鿿]|^(?:(?:n|v|adj|adv|conj|prep|pron|num|num_mw|mw)(?:\s*,\s*(?:n|v|adj|adv|conj|prep|pron|num|num_mw|mw))*):/i.test(w.meaning))) {
  problems.push('generated word meanings contain untranslated English, Chinese, or POS residue')
}
if (generatedGrammar.length !== 593) problems.push(`expected 593 grammar topics, got ${generatedGrammar.length}`)
for (const g of generatedGrammar) if (g.id) grammarIds.add(g.id)
for (const l of generatedLessons) {
  if (!l.exercises.some((e) => e.type === 'listen')) problems.push(`no listen exercise in ${l.id}`)
  for (const gid of l.grammarIds) if (!gid || !grammarIds.has(gid)) problems.push(`lesson ${l.id} references missing grammar ${gid}`)
  for (const e of l.exercises) {
    if (e.wordId && !ids.has(e.wordId)) problems.push(`lesson ${l.id} references missing word ${e.wordId}`)
    if (e.grammarId && !grammarIds.has(e.grammarId)) problems.push(`lesson ${l.id} references missing grammar ${e.grammarId}`)
    if (!e.options.includes(e.answer)) problems.push(`lesson ${l.id} answer not in options: ${e.id}`)
    if (new Set(e.options).size !== e.options.length) problems.push(`duplicate options in ${e.id}`)
  }
}

// Every HSK5-9 word must have a Vietnamese translation, including homograph keys.
const translated: Record<string, string> = {}
for (let i = 1; i <= 6; i++) {
  const path = `data/generated/vi-translate-out-${i}.json`
  if (!existsSync(path)) { problems.push(`missing ${path}`); continue }
  Object.assign(translated, JSON.parse(readFileSync(path, 'utf8')))
}
for (let i = 1; i <= 6; i++) {
  const chunk = JSON.parse(readFileSync(`data/generated/vi-translate-chunk-${i}.json`, 'utf8')) as { k: string }[]
  for (const item of chunk) {
    if (!translated[item.k]) problems.push(`missing Vietnamese translation for ${item.k}`)
  }
}

if (problems.length) {
  console.error(`Validation failed (${problems.length}):`)
  for (const p of problems.slice(0, 30)) console.error(' -', p)
  process.exit(1)
}
console.log(`Data valid: ${words.length} seed words, ${lessons.length} lessons, ${grammarPoints.length} grammar points, ${strokeLessons.length} char tutorials.`)
