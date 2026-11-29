import { test } from 'node:test'
import assert from 'node:assert/strict'
import { newCard, schedule } from '../src/engine/srs'

const NOW = 1_700_000_000_000
const DAY = 86_400_000

test('new card is immediately due', () => {
  assert.equal(newCard('w-你好', NOW).due, NOW)
})

test('again resets interval and counts a lapse', () => {
  const card = { ...newCard('w-吃', NOW), intervalDays: 9, reps: 4 }
  const next = schedule(card, 'again', NOW)
  assert.equal(next.intervalDays, 1)
  assert.equal(next.reps, 0)
  assert.equal(next.lapses, 1)
  assert.equal(next.due, NOW + DAY)
})

test('good grows interval using ease, never below one day', () => {
  const first = schedule(newCard('w-水', NOW), 'good', NOW)
  assert.equal(first.intervalDays, 1)
  const second = schedule(first, 'easy', NOW + DAY)
  assert.ok(second.intervalDays >= 3)
  assert.ok(second.ease > first.ease)
})

test('early review schedules from existing due date', () => {
  const card = { ...newCard('w-早', NOW), due: NOW + 10 * DAY, intervalDays: 10 }
  assert.equal(schedule(card, 'good', NOW + 2 * DAY).due, NOW + 35 * DAY)
})

test('overdue review schedules forward from now', () => {
  const card = { ...newCard('w-晚', NOW - 30 * DAY), due: NOW - 20 * DAY, intervalDays: 10 }
  assert.equal(schedule(card, 'hard', NOW).due, NOW + 10 * DAY)
  assert.equal(schedule(card, 'good', NOW).due, NOW + 25 * DAY)
})

test('hard never shortens an established interval', () => {
  const card = { ...newCard('w-苹果', NOW), intervalDays: 12 }
  const next = schedule(card, 'hard', NOW)
  assert.equal(next.intervalDays, 12)
  assert.ok(next.ease < card.ease)
})
