import { test } from 'node:test'
import assert from 'node:assert/strict'
import { visibleRange } from '../src/components/VirtualWordList'
import { hanChars } from '../src/components/wordChars'
import { allWords } from '../src/data/all'

test('visible window covers viewport with overscan and clamps to list bounds', () => {
  assert.deepEqual(visibleRange(0, 500, 100, 50), { first: 0, last: 7 })
  assert.deepEqual(visibleRange(1000, 500, 100, 50), { first: 8, last: 17 })
  assert.deepEqual(visibleRange(4900, 500, 100, 50), { first: 47, last: 50 })
  assert.deepEqual(visibleRange(0, 120, 100, 2), { first: 0, last: 2 })
})

test('every vocabulary word has at least one writable character', () => {
  assert.ok(allWords.every((w) => hanChars(w.hanzi).length > 0))
  assert.deepEqual(hanChars('你好，a1'), ['你', '好'])
})
