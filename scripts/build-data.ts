import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import type { Exercise, HskLevel, Word } from '../src/types'
import { words as curated } from '../src/data/words'

const raw = JSON.parse(readFileSync('data/generated/hsk-words-raw.json', 'utf8')) as Record<string, { h: string; p: string; m: string; pos?: string }[]>
const extraRaw = JSON.parse(readFileSync('data/generated/hsk-words-raw-7-9.json', 'utf8')) as { h: string; p: string; m: string; pos?: string }[]
for (const level of [5, 6, 7]) {
  const source = level === 7 ? extraRaw : JSON.parse(readFileSync(`data/generated/hsk-words-raw-${level}.json`, 'utf8'))
  raw[String(level)] = source as { h: string; p: string; m: string; pos?: string }[]
}

// Vietnamese translations for HSK5-9, keyed by hanzi|pinyin.
const viExtra: Record<string, string> = {}
for (let i = 1; i <= 6; i++) {
  const path = `data/generated/vi-translate-out-${i}.json`
  if (existsSync(path)) Object.assign(viExtra, JSON.parse(readFileSync(path, 'utf8')))
}

// Homographs share one Vietnamese gloss key; disambiguate by pinyin at build time.
const wordFixes: Record<string, string> = {
  '不|bù': 'không',
  '得|dé': 'được; nhận được',
  '得|děi': 'phải; cần phải',
  '过|guò': 'đi qua; trải qua; ăn mừng',
  '过|guo': 'đã từng (trợ từ kinh nghiệm)',
  '重|chóng': 'lại; lặp lại',
  '重|zhòng': 'nặng; nghiêm trọng',
  '有些|yǒuxiē': 'một số',
  '红绿灯|hóng-lǜdēng': 'đèn giao thông',
  '红绿灯|hónglǜdēng': 'đèn giao thông'
}
const curatedHanzi = new Set(curated.map((w) => w.hanzi))
const seenKeys = new Set<string>()
const out: Word[] = []
const byLevel: Record<number, Word[]> = { 1: [], 2: [], 3: [], 4: [], 5: [], 6: [], 7: [] }

for (const level of [1, 2, 3, 4, 5, 6, 7]) {
  const viPath = `data/generated/vi-${level}.json`
  const vi: Record<string, string> = existsSync(viPath) ? JSON.parse(readFileSync(viPath, 'utf8')) : {}
  const meaningOf = (item: { h: string; p: string; m: string }) =>
    wordFixes[`${item.h}|${item.p}`] ?? viExtra[`${item.h}|${item.p}`] ?? vi[item.h] ?? item.m
  for (const [i, item] of (raw[String(level)] ?? []).entries()) {
    if (curatedHanzi.has(item.h)) continue
    const key = `${item.h}|${item.p}`
    if (seenKeys.has(key)) continue
    seenKeys.add(key)
    const word: Word = {
      id: `hsk${level}-${i}`,
      hanzi: item.h,
      pinyin: item.p === 'hóng-lǜdēng' ? 'hónglǜdēng' : item.p,
      meaning: meaningOf(item),
      hsk: level as HskLevel,
      example: item.h,
      examplePinyin: item.p === 'hóng-lǜdēng' ? 'hónglǜdēng' : item.p,
      exampleMeaning: meaningOf(item)
    }
    out.push(word)
    byLevel[level].push(word)
  }
}

// Generate 10 lessons per level × 5 mixed exercises from the level's vocabulary.
const lessons: { id: string; title: string; hsk: HskLevel; exercises: Exercise[] }[] = []
const distractors = out.map((w) => w.meaning)
for (const level of [1, 2, 3, 4, 5, 6, 7]) {
  const pool = byLevel[level]
  for (let lessonNo = 0; lessonNo < 10; lessonNo++) {
    const slice = pool.slice(lessonNo * 24, lessonNo * 24 + 12)
    if (!slice.length) continue
    const exercises: Exercise[] = slice.slice(0, 5).map((w, i) => {
      const others = distractors.filter((m) => m !== w.meaning).slice((lessonNo * 7 + i * 13) % (distractors.length - 3), (lessonNo * 7 + i * 13) % (distractors.length - 3) + 2)
      if (i % 3 === 0) return { id: `g${level}-${lessonNo}-${i}`, type: 'choice', prompt: `「${w.hanzi}」nghĩa là gì?`, wordId: w.id, options: [w.meaning, ...others], answer: w.meaning }
      if (i % 3 === 1) return { id: `g${level}-${lessonNo}-${i}`, type: 'pinyin', prompt: `Chọn pinyin đúng cho ${w.hanzi}`, wordId: w.id, options: [w.pinyin, ...byLevel[level].filter((x) => x.pinyin !== w.pinyin).slice(i * 3, i * 3 + 2).map((x) => x.pinyin)], answer: w.pinyin }
      return { id: `g${level}-${lessonNo}-${i}`, type: 'listen', prompt: `Nghe và chọn nghĩa đúng cho „${w.hanzi}“`, wordId: w.id, options: [w.meaning, ...others], answer: w.meaning }
    })
    lessons.push({ id: `lesson-hsk${level}-${lessonNo + 1}`, title: `${level === 7 ? 'HSK 7-9' : `HSK ${level}`} · Tuần ${lessonNo + 1}`, hsk: level as HskLevel, exercises })
  }
}

// Example sentences tied to the grammar rule. Keyed by the original English topic title.
const grammarExamples: Record<string, { hanzi: string; pinyin: string; meaning: string }> = {
  'Existence and location with 是': { hanzi: '他在教室里。', pinyin: 'tā zài jiàoshì lǐ.', meaning: 'Anh ấy đang ở trong lớp học.' },
  'Noun phrases as predicates in Chinese': { hanzi: '他是老师。', pinyin: 'tā shì lǎoshī.', meaning: 'Anh ấy là giáo viên.' },
  '把 and 被: Object-focused and passive sentences': { hanzi: '我把门打开了。', pinyin: 'wǒ bǎ mén dǎkāi le.', meaning: 'Tôi đã mở cửa.' },
  'The prefixes 小- and 第-': { hanzi: '小王 / 第一', pinyin: 'xiǎo Wáng / dì-yī', meaning: 'Anh Vương / thứ nhất' }
}

const grammarTitles = JSON.parse(readFileSync('data/generated/grammar-titles-all.json', 'utf8')) as Record<string, string[]>
const grammarAdvancedPath = 'data/generated/grammar-vi-5-9.json'
const grammarAdvanced: Record<string, { title: string; explain: string; pattern: string }> = existsSync(grammarAdvancedPath)
  ? JSON.parse(readFileSync(grammarAdvancedPath, 'utf8')) : {}
const grammar: { id: string; title: string; pattern: string; explanation: string; examples: { hanzi: string; pinyin: string; meaning: string }[]; hsk: HskLevel }[] = []
for (const level of [1, 2, 3, 4, 5, 6, 7]) {
  const path = `data/generated/grammar-vi-${level}.json`
  const vi: Record<string, { title: string; explain: string; pattern: string }> = existsSync(path)
    ? JSON.parse(readFileSync(path, 'utf8'))
    : level >= 5 ? grammarAdvanced : {}
  for (const [i, title] of (grammarTitles[level === 7 ? '7–9' : String(level)] ?? []).entries()) {
    const g = vi[title]
    grammar.push({
      id: `gg${level}-${i}`,
      title: g?.title ?? title,
      pattern: g?.pattern ?? '',
      explanation: g?.explain ?? title,
      examples: grammarExamples[title] ? [grammarExamples[title]] : [],
      hsk: level as HskLevel
    })
  }
}

writeFileSync('src/data/hsk-generated.json', JSON.stringify({ words: out, lessons, grammar }))
console.log(`Generated ${out.length} words, ${lessons.length} lessons, ${grammar.length} grammar points.`)
