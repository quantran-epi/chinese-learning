import { get, set } from 'idb-keyval'
import { type HskLevel, type LearnerState, type Rating, type ThemeName } from '../types'
import { newCard, schedule } from './srs'
import { normalizeTheme, readStoredTheme } from './theme'

const KEY = 'learner-v1'

export const initialState: LearnerState = {
  name: 'Bạn học',
  dailyGoalMinutes: 10,
  level: null,
  points: 0,
  streakDays: [],
  srs: {},
  history: [],
  practice: [],
  completedLessons: [],
  savedWords: [],
  settings: { sound: true, pinyinByDefault: true, reminders: false, handwritingHints: true, speechRate: 'normal', theme: 'pastel' }
}

export function localDay(d = new Date()): string {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

function dayOffset(day: string, delta: number): string {
  const [y, m, d] = day.split('-').map(Number)
  return localDay(new Date(y, m - 1, d + delta))
}

export function currentStreak(days: string[], now = new Date()): number {
  const unique = [...new Set(days)].sort()
  if (!unique.length) return 0
  const today = localDay(now)
  const yesterday = dayOffset(today, -1)
  const last = unique[unique.length - 1]
  if (last !== today && last !== yesterday) return 0
  let cursor = last === today ? today : yesterday
  let count = 0
  while (unique.includes(cursor)) { count++; cursor = dayOffset(cursor, -1) }
  return count
}

export async function loadState(): Promise<LearnerState> {
  try {
    const saved = await get<LearnerState>(KEY)
    const stored = readStoredTheme()
    if (!saved) return stored ? { ...initialState, settings: { ...initialState.settings, theme: stored } } : initialState
    const theme = stored ?? normalizeTheme(saved.settings?.theme)
    return {
      ...initialState, ...saved,
      settings: {
        ...initialState.settings, ...saved.settings,
        theme: theme ?? initialState.settings.theme
      }
    }
  } catch {
    return initialState
  }
}

export async function saveState(state: LearnerState): Promise<void> {
  try { await set(KEY, state) } catch { /* private mode: session-only state */ }
}

export function touchStreak(state: LearnerState, now = new Date()): string[] {
  const day = localDay(now)
  if (state.streakDays.includes(day)) return state.streakDays
  return [...state.streakDays, day].slice(-365)
}

export function rateWord(state: LearnerState, wordId: string, rating: Rating, now = new Date()): LearnerState {
  const card = state.srs[wordId] ?? newCard(wordId, now.getTime())
  return {
    ...state,
    srs: { ...state.srs, [wordId]: schedule(card, rating, now.getTime()) },
    history: [...state.history, { wordId, ratedAt: now.getTime(), rating }].slice(-2000),
    points: state.points + (rating === 'again' ? 1 : 5),
    streakDays: touchStreak(state, now)
  }
}

export function logPractice(state: LearnerState, exerciseId: string, correct: boolean, now = new Date()): LearnerState {
  return {
    ...state,
    practice: [...state.practice, { exerciseId, at: now.getTime(), correct }].slice(-2000),
    points: state.points + (correct ? 2 : 1),
    streakDays: touchStreak(state, now)
  }
}

export function setLevel(state: LearnerState, level: HskLevel): LearnerState {
  return { ...state, level }
}

export function setDailyGoal(state: LearnerState, minutes: number): LearnerState {
  return { ...state, dailyGoalMinutes: Math.min(120, Math.max(1, Math.round(minutes))) }
}

export function completeLesson(state: LearnerState, lessonId: string): LearnerState {
  if (state.completedLessons.includes(lessonId)) return state
  return {
    ...state,
    completedLessons: [...state.completedLessons, lessonId],
    points: state.points + 20,
    streakDays: touchStreak(state)
  }
}

export function setTheme(state: LearnerState, theme: ThemeName): LearnerState {
  return { ...state, settings: { ...state.settings, theme } }
}

export function toggleSaved(state: LearnerState, wordId: string): LearnerState {
  return {
    ...state,
    savedWords: state.savedWords.includes(wordId)
      ? state.savedWords.filter((id) => id !== wordId)
      : [...state.savedWords, wordId]
  }
}
