import { test } from 'node:test'
import assert from 'node:assert/strict'
import { allWords, allLessons, allGrammar } from '../src/data/all'
import generated from '../src/data/hsk-generated.json'

test('full dataset covers HSK1-9 vocabulary', () => {
  const counts = [1, 2, 3, 4, 5, 6, 7].map((lv) => allWords.filter((w) => w.hsk === lv).length)
  assert.deepEqual(counts, [299, 201, 496, 999, 1591, 1792, 5584])
  assert.equal(allWords.length, 10962)
  assert.ok(allWords.every((w) => w.pinyin && w.meaning && w.hanzi))
})

test('every generated lesson references an existing word and valid answer', () => {
  const ids = new Set(allWords.map((w) => w.id))
  for (const lesson of allLessons) for (const e of lesson.exercises) {
    assert.ok(ids.has(e.wordId), `${e.id} missing word ${e.wordId}`)
    assert.ok(e.options.includes(e.answer), `${e.id} answer not in options`)
    assert.equal(new Set(e.options).size, e.options.length, `${e.id} duplicate options`)
  }
})

test('each HSK band has ten weekly lessons', () => {
  for (const level of [1, 2, 3, 4, 5, 6, 7]) {
    assert.equal(generated.lessons.filter((l) => l.hsk === level).length, 10, `HSK ${level}`)
  }
  assert.equal(allLessons.length, 72)
})

test('grammar index covers all 593 HSK1-9 topics', () => {
  assert.equal(generated.grammar.length, 593)
  assert.equal(allGrammar.length, 598)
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
