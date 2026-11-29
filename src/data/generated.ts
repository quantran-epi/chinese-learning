import raw from './hsk-generated.json'
import type { Exercise, GrammarPoint, HskLevel, Word } from '../types'

// Packed format from scripts/build-data.ts: [id, hanzi, pinyin, meaning, hsk] etc.
// One decode at module load keeps repeated keys and ids out of the download.
// Exercise ref: >=0 word index, <=-2 grammar index, -1 none.
type PackedWord = [string, string, string, string, HskLevel]
type PackedExample = [string, string, string]
type PackedGrammar = [string, string, string, string, PackedExample[], HskLevel]
type PackedExercise = [string, Exercise['type'], string, number, string[], string, string | null]
type PackedLesson = [string, string, HskLevel, number[], PackedExercise[]]
const packed = raw as unknown as { w: PackedWord[]; g: PackedGrammar[]; l: PackedLesson[] }

export const generatedWords: Word[] = packed.w.map(([id, hanzi, pinyin, meaning, hsk]) => ({ id, hanzi, pinyin, meaning, hsk }))
export const generatedGrammar: GrammarPoint[] = packed.g.map(([id, title, pattern, explanation, examples, hsk]) => ({
  id, title, pattern, explanation, examples: examples.map(([eHanzi, ePinyin, eMeaning]) => ({ hanzi: eHanzi, pinyin: ePinyin, meaning: eMeaning })), hsk
}))
export const generatedLessons = packed.l.map(([id, title, hsk, grammarIdx, exercises]) => ({
  id, title, hsk,
  grammarIds: grammarIdx.map((i) => packed.g[i][0]),
  exercises: exercises.map(([eId, type, prompt, ref, options, answer, explanation]): Exercise => ({
    id: eId, type, prompt,
    wordId: ref >= 0 ? packed.w[ref][0] : undefined,
    grammarId: ref < -1 ? packed.g[-ref - 2][0] : undefined,
    options, answer, ...(explanation ? { explanation } : {})
  }))
}))
