// Level 7 represents the joint HSK 7-9 band; the official source does not split its word list.
export type HskLevel = 1 | 2 | 3 | 4 | 5 | 6 | 7
export const hskLevels: HskLevel[] = [1, 2, 3, 4, 5, 6, 7]
export const hskLabel = (level: HskLevel | 0) => level === 0 ? 'Tất cả' : level === 7 ? 'HSK 7-9' : `HSK ${level}`

export interface Word {
  id: string
  hanzi: string
  pinyin: string
  meaning: string
  hsk: HskLevel
  example?: string
  examplePinyin?: string
  exampleMeaning?: string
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
export type ThemeName = 'pastel' | 'ink' | 'night' | 'citrus'
export const themeNames: ThemeName[] = ['pastel', 'ink', 'night', 'citrus']
export const themeLabels: Record<ThemeName, string> = {
  pastel: 'Mascot Pastel',
  ink: 'Giấy Mực',
  night: 'Đêm Tập Trung',
  citrus: 'Cam Năng Động'
}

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

export interface PracticeLog {
  exerciseId: string
  at: number
  correct: boolean
}

export interface LearnerState {
  name: string
  dailyGoalMinutes: number
  level: HskLevel | null
  points: number
  streakDays: string[]
  srs: Record<string, SrsCard>
  history: ReviewLog[]
  practice: PracticeLog[]
  completedLessons: string[]
  savedWords: string[]
  settings: {
    sound: boolean
    pinyinByDefault: boolean
    reminders: boolean
    handwritingHints: boolean
    speechRate: SpeechSpeed
    theme: ThemeName
  }
}

export interface Exercise {
  id: string
  type: 'choice' | 'pinyin' | 'translate' | 'arrange' | 'listen' | 'grammar'
  prompt: string
  wordId?: string
  grammarId?: string
  options: string[]
  answer: string
  explanation?: string
}
