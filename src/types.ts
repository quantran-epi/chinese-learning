export type HskLevel = 1 | 2 | 3 | 4

export interface Word {
  id: string
  hanzi: string
  pinyin: string
  meaning: string
  hsk: HskLevel
  example: string
  examplePinyin: string
  exampleMeaning: string
}

export interface GrammarPoint {
  id: string
  title: string
  pattern: string
  explanation: string
  examples: { hanzi: string; pinyin: string; meaning: string }[]
  hsk: HskLevel
}

export interface Dialogue {
  id: string
  title: string
  hsk: HskLevel
  lines: { speaker: 'a' | 'b'; hanzi: string; pinyin: string; meaning: string }[]
}

export type Rating = 'again' | 'hard' | 'good' | 'easy'
export type SpeechSpeed = 'slow' | 'normal' | 'fast'

export interface SrsCard {
  wordId: string
  due: number
  intervalDays: number
  ease: number
  reps: number
  lapses: number
}

export interface ReviewLog {
  wordId: string
  ratedAt: number
  rating: Rating
}

export interface LearnerState {
  name: string
  dailyGoalMinutes: number
  level: HskLevel | null
  points: number
  streakDays: string[]
  srs: Record<string, SrsCard>
  history: ReviewLog[]
  completedLessons: string[]
  savedWords: string[]
  settings: {
    sound: boolean
    pinyinByDefault: boolean
    reminders: boolean
    handwritingHints: boolean
    speechRate: SpeechSpeed
  }
}

export interface Exercise {
  id: string
  type: 'choice' | 'pinyin' | 'translate' | 'arrange' | 'listen'
  prompt: string
  wordId: string
  options: string[]
  answer: string
}
