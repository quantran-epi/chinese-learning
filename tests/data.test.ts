import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { allWords, allLessons, allGrammar } from '../src/data/all'
import generatedRaw from '../src/data/hsk-generated.json'
import { generatedGrammar, generatedLessons } from '../src/data/generated'
const generated = { words: generatedRaw.w, grammar: generatedGrammar, lessons: generatedLessons }

test('full dataset covers HSK1-9 vocabulary', () => {
  const counts = [1, 2, 3, 4, 5, 6, 7].map((lv) => allWords.filter((w) => w.hsk === lv).length)
  assert.deepEqual(counts, [299, 201, 496, 999, 1591, 1792, 5584])
  assert.equal(allWords.length, 10962)
  assert.ok(allWords.every((w) => w.pinyin && w.meaning && w.hanzi))
})

test('every lesson exercise references valid content and unique options', () => {
  const wordIds = new Set(allWords.map((w) => w.id))
  const grammarIds = new Set(allGrammar.map((g) => g.id))
  for (const lesson of allLessons) for (const e of lesson.exercises) {
    if (e.wordId) assert.ok(wordIds.has(e.wordId), `${e.id} missing word ${e.wordId}`)
    else assert.equal(e.type, 'grammar', `${e.id} has no word or grammar reference`)
    if (e.grammarId) assert.ok(grammarIds.has(e.grammarId), `${e.id} missing grammar ${e.grammarId}`)
    assert.ok(e.options.includes(e.answer), `${e.id} answer not in options`)
    assert.equal(new Set(e.options).size, e.options.length, `${e.id} duplicate options`)
  }
})

test('each lesson shows and practices grammar', () => {
  for (const lesson of allLessons) {
    assert.ok(lesson.grammarIds && lesson.grammarIds.length >= 2, `${lesson.id} missing grammar points`)
    assert.ok(lesson.exercises.filter((e) => e.type === 'grammar').length >= 2, `${lesson.id} missing grammar exercises`)
  }
})

test('each HSK band has ten weekly lessons', () => {
  for (const level of [1, 2, 3, 4, 5, 6, 7]) {
    assert.equal(generated.lessons.filter((l) => l.hsk === level).length, 10, `HSK ${level}`)
  }
  assert.equal(allLessons.length, 72)
})

test('grammar index covers all 593 HSK1-9 topics plus curated expansion', () => {
  assert.equal(generated.grammar.length, 593)
  assert.equal(allGrammar.length, 640)
})

test('homographs have pinyin-specific meanings', () => {
  const find = (h: string, p: string) => allWords.find((w) => w.hanzi === h && w.pinyin === p)
  assert.equal(find('得', 'dé')?.meaning, 'được; nhận được')
  assert.equal(find('得', 'děi')?.meaning, 'phải; cần phải')
  assert.equal(find('重', 'chóng')?.meaning, 'lại; lặp lại')
  assert.equal(find('重', 'zhòng')?.meaning, 'nặng; nghiêm trọng')
  assert.equal(find('红绿灯', 'hónglǜdēng')?.pinyin, 'hónglǜdēng')
})

test('grammar rules do not teach incorrect patterns', () => {
  assert.ok(allGrammar.every((g) => !g.pattern.includes('他是在教室里') && !g.pattern.includes('他老师') && !g.pattern.includes('我把门开了')))
  assert.equal(generated.grammar.find((g) => g.id === 'gg1-0')?.examples[0]?.hanzi, '小王 / 第一')
})

test('every vocabulary character has stroke data', () => {
  for (const word of allWords) for (const char of word.hanzi) {
    if (!/\p{Script=Han}/u.test(char)) continue
    assert.ok(existsSync(`public/hanzi/${char}.json`), `missing stroke data for ${char}`)
  }
})

test('Vietnamese meanings have no raw POS tags and keep basic senses', () => {
  assert.ok(allWords.every((w) => !/^(?:n|v|adj|adv|conj|prep|pron|num|num_mw|mw):/i.test(w.meaning)))
  const find = (h: string, p: string) => allWords.find((w) => w.hanzi === h && w.pinyin === p)
  assert.equal(find('才', 'cái')?.meaning, 'mới; chỉ sau khi')
  assert.equal(find('本', 'běn')?.meaning, 'lượng từ cho sách, vở')
  assert.equal(find('和', 'hé')?.meaning, 'và; với')
  assert.equal(find('别', 'bié')?.meaning, 'đừng, không được')
  assert.equal(find('打', 'dǎ')?.meaning, 'đánh, gõ, đập')
  assert.notEqual(find('不动产', 'búdòngchǎn')?.meaning, find('房地产', 'fángdìchǎn')?.meaning)
  assert.notEqual(find('星球', 'xīngqiú')?.meaning, find('行星', 'xíngxīng')?.meaning)
})

test('exercise options include distinct meanings and correct pinyin answers', () => {
  const byId = new Map(allWords.map((w) => [w.id, w]))
  for (const lesson of allLessons) for (const e of lesson.exercises) {
    if (e.type === 'pinyin' && e.wordId) assert.equal(e.answer, byId.get(e.wordId)?.pinyin, `${e.id} pinyin answer`)
    if ((e.type === 'choice' || e.type === 'listen') && e.wordId) {
      assert.equal(e.answer.toLowerCase(), byId.get(e.wordId)?.meaning.toLowerCase(), `${e.id} meaning answer`)
    }
    assert.ok(e.options.filter((o) => o === e.answer).length === 1, `${e.id} answer duplicated`)
  }
})
