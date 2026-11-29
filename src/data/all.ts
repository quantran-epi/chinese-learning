import generated from './hsk-generated.json'
import { words as seedWords } from './words'
import { lessons as seedLessons } from './lessons'
import { grammarPoints } from './grammar'
import type { Exercise, GrammarPoint, HskLevel, Word } from '../types'

export const allWords: Word[] = [...seedWords, ...(generated.words as Word[])]
export const allWordById = new Map(allWords.map((w) => [w.id, w]))

export interface LessonData { id: string; title: string; hsk: HskLevel; grammarIds?: string[]; exercises: Exercise[] }
export const allLessons: LessonData[] = [...seedLessons, ...(generated.lessons as LessonData[])]
export const allGrammar: GrammarPoint[] = [...grammarPoints, ...(generated.grammar as GrammarPoint[])]
