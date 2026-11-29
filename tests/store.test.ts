import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { currentStreak, initialState, localDay, rateWord, setDailyGoal, toggleSaved } from '../src/engine/store'
import { allLessons, allWords } from '../src/data/all'

test('localDay uses local calendar date, not UTC', () => {
  const d = new Date(2026, 0, 1, 23, 30)
  assert.equal(localDay(d), '2026-01-01')
})

test('currentStreak requires consecutive local days', () => {
  assert.equal(currentStreak(['2026-01-01', '2026-01-30'], new Date(2026, 0, 30)), 1)
  assert.equal(currentStreak(['2026-01-28', '2026-01-29', '2026-01-30'], new Date(2026, 0, 30)), 3)
  assert.equal(currentStreak(['2026-01-28'], new Date(2026, 0, 30)), 0)
})

test('currentStreak counts run ending yesterday until today ends', () => {
  assert.equal(currentStreak(['2026-01-28', '2026-01-29'], new Date(2026, 0, 30)), 2)
})

test('daily goal is clamped and persisted in state', () => {
  assert.equal(setDailyGoal(initialState, 500).dailyGoalMinutes, 120)
  assert.equal(setDailyGoal(initialState, 0).dailyGoalMinutes, 1)
  assert.equal(setDailyGoal(initialState, 15).dailyGoalMinutes, 15)
})

test('rating a word saves card, history and streak', () => {
  const next = rateWord(initialState, 'w-你好', 'good', new Date(2026, 0, 30))
  assert.equal(next.srs['w-你好'].reps, 1)
  assert.equal(next.history.at(-1)?.wordId, 'w-你好')
  assert.equal(currentStreak(next.streakDays, new Date(2026, 0, 30)), 1)
})

test('speech rate defaults to normal', () => {
  assert.equal(initialState.settings.speechRate, 'normal')
})

test('lesson listen exercises expose audio and grade the spoken word', () => {
  assert.ok(allLessons.every((l) => l.exercises.some((e) => e.type === 'listen' && e.wordId && e.options.includes(e.answer))))
  const generated = JSON.parse(readFileSync('src/data/hsk-generated.json', 'utf8')) as { words: { hanzi: string }[] }
  assert.ok(generated.words.every((w) => !('example' in w)), 'generated words must not duplicate the word as an example')
  assert.ok(allWords.find((w) => w.id === 'w-你好')?.example, 'curated words keep authored examples')
})

test('toggleSaved adds then removes word', () => {
  const once = toggleSaved(initialState, 'w-你好')
  assert.deepEqual(once.savedWords, ['w-你好'])
  assert.deepEqual(toggleSaved(once, 'w-你好').savedWords, [])
})
