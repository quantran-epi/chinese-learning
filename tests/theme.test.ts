import { test } from 'node:test'
import assert from 'node:assert/strict'
import { initialState, setTheme } from '../src/engine/store'
import { normalizeTheme, themeColors } from '../src/engine/theme'
import { themeNames } from '../src/types'

test('theme defaults to pastel and setTheme is pure', () => {
  assert.equal(initialState.settings.theme, 'pastel')
  const next = setTheme(initialState, 'night')
  assert.equal(next.settings.theme, 'night')
  assert.equal(initialState.settings.theme, 'pastel')
})

test('theme names all have a browser theme color', () => {
  assert.deepEqual(themeNames, ['pastel', 'ink', 'night', 'citrus'])
  for (const name of themeNames) assert.match(themeColors[name], /^#[0-9a-f]{6}$/i)
})

test('legacy dark setting maps to night and unknown values are rejected', () => {
  assert.equal(normalizeTheme('dark'), 'night')
  assert.equal(normalizeTheme('night'), 'night')
  assert.equal(normalizeTheme('unknown'), null)
  assert.equal(normalizeTheme(undefined), null)
})
