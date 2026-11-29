import { test } from 'node:test'
import assert from 'node:assert/strict'
import { certificateProgress, certificates, officialTargets } from '../src/data/certificates'
import { allLessons } from '../src/data/all'

test('certificates cover HSK1 through HSK7-9', () => {
  assert.deepEqual(certificates.map((c) => c.level), [1, 2, 3, 4, 5, 6, 7])
  assert.equal(certificates.at(-1)?.name, 'HSK 7-9')
  assert.equal(officialTargets.length, 7)
  assert.ok(certificates.every((c) => c.lessons > 0 && c.grammar > 0))
})

test('certificate progress counts sequential lessons', () => {
  const cert = certificates[0]
  assert.equal(certificateProgress(cert.level, []).percent, 0)
  const first = allLessons.find((l) => l.hsk === cert.level)!
  assert.equal(certificateProgress(cert.level, [first.id]).done, 1)
})
