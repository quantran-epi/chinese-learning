import { test } from 'node:test'
import assert from 'node:assert/strict'
import { allWords, allLessons, allGrammar } from '../src/data/all'
import generated from '../src/data/hsk-generated.json'

test('full dataset covers HSK1-4 vocabulary', () => {
  const counts = [1, 2, 3, 4].map((lv) => allWords.filter((w) => w.hsk === lv).length)
  assert.deepEqual(counts, [299, 207, 506, 1021])
  assert.equal(allWords.length, 2033)
  assert.ok(allWords.every((w) => w.pinyin && w.meaning && w.hanzi))
})

test('every generated lesson references an existing word and valid answer', () => {
  const ids = new Set(allWords.map((w) => w.id))
  for (const lesson of allLessons) for (const e of lesson.exercises) {
    assert.ok(ids.has(e.wordId), `${e.id} missing word ${e.wordId}`)
    assert.ok(e.options.includes(e.answer), `${e.id} answer not in options`)
  }
})

test('grammar index covers all 339 HSK1-4 topics', () => {
  assert.equal(generated.grammar.length, 339)
  assert.equal(allGrammar.length, 344)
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
