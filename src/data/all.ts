import { generatedWords, generatedGrammar, generatedLessons } from './generated'
import { words as seedWords } from './words'
import { lessons as seedLessons } from './lessons'
import { grammarPoints } from './grammar'
import { extraGrammar } from './grammarExtra'
import type { Exercise, GrammarPoint, HskLevel, Word } from '../types'

export const allWords: Word[] = [...seedWords, ...generatedWords]

export interface LessonData { id: string; title: string; hsk: HskLevel; grammarIds?: string[]; exercises: Exercise[] }
export const allLessons: LessonData[] = [...seedLessons, ...generatedLessons]
export const allGrammar: GrammarPoint[] = [...grammarPoints, ...generatedGrammar, ...extraGrammar]
