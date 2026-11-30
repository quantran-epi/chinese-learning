import { test } from 'node:test'
import assert from 'node:assert/strict'
import { allGrammar } from '../src/data/all'
import { allDialogues, journeyDialogues, journeyStages, stageDialogues, stageGrammar } from '../src/data/journey'
import { extraGrammar } from '../src/data/grammarExtra'

test('journey covers 30 guided stages with all five learning steps', () => {
  assert.equal(journeyStages.length, 30)
  const ids = new Set(journeyStages.map((s) => s.id))
  assert.equal(ids.size, journeyStages.length)
  for (const s of journeyStages) {
    for (const key of ['goal', 'before', 'notice', 'practice', 'reuse'] as const) assert.ok(s[key].length > 10, `${s.id} missing ${key}`)
    assert.ok(s.check.length >= 2, `${s.id} too few checks`)
    const grammar = stageGrammar(s, allGrammar)
    assert.ok(grammar.length >= 2, `${s.id} missing grammar`)
    assert.ok(grammar.every((g) => g.examples.length >= 1), `${s.id} grammar without examples`)
    const levels = new Map(extraGrammar.map((g) => [g.id, g.hsk]))
    assert.ok(grammar.every((g) => !levels.has(g.id) || levels.get(g.id)! <= s.hsk), `${s.id} grammar above stage level`)
    assert.ok(stageDialogues(s).length >= 1, `${s.id} missing dialogue`)
  }
})

test('journey checks have unambiguous answers and explanations', () => {
  for (const s of journeyStages) for (const c of s.check) {
    assert.ok(c.options.includes(c.answer), `${s.id}: answer not in options`)
    assert.equal(new Set(c.options).size, c.options.length, `${s.id}: duplicate options`)
    assert.ok(c.why.length > 10, `${s.id}: missing explanation`)
  }
})

test('curated grammar expansion is complete and unique', () => {
  assert.equal(extraGrammar.length, 102)
  assert.equal(new Set(extraGrammar.map((g) => g.id)).size, 102)
  for (const g of extraGrammar) {
    assert.ok(g.title && g.pattern && g.explanation, `${g.id} incomplete`)
    assert.ok(g.hsk >= 1 && g.hsk <= 7, `${g.id} bad level`)
    assert.equal(g.examples.length, 2, `${g.id} needs two examples`)
    for (const ex of g.examples) assert.ok(ex.hanzi && ex.pinyin && ex.meaning, `${g.id} incomplete example`)
  }
})

test('journey dialogues have valid HSK levels, unique ids and complete lines', () => {
  const ids = new Set<string>()
  for (const d of allDialogues) {
    assert.ok(!ids.has(d.id), `duplicate dialogue ${d.id}`)
    ids.add(d.id)
    assert.ok(d.hsk >= 1 && d.hsk <= 7, `${d.id} bad level`)
    assert.ok(d.lines.length >= 3, `${d.id} too short`)
    for (const l of d.lines) assert.ok(l.hanzi && l.pinyin && l.meaning, `${d.id} incomplete line`)
  }
  assert.equal(new Set(journeyDialogues.map((d) => d.id)).size, 30)
  for (const d of journeyDialogues) assert.ok(journeyStages.some((s) => s.id === d.stageId), `${d.id} orphan stage`)
  for (const s of journeyStages) assert.ok(s.dialogueIds.includes(`d-${s.id}`), `${s.id} missing authored dialogue`)
})
