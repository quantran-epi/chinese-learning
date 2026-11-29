import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import type { HskLevel, LearnerState, Rating, SpeechSpeed, ThemeName } from '../types'
import { completeLesson, initialState, loadState, logPractice, rateWord, saveState, setDailyGoal, setLevel, setTheme, toggleSaved } from '../engine/store'
import { applyTheme, writeStoredTheme } from '../engine/theme'

interface LearnerApi {
  state: LearnerState
  ready: boolean
  rate: (wordId: string, rating: Rating) => void
  practice: (exerciseId: string, correct: boolean) => void
  level: (level: HskLevel) => void
  dailyGoal: (minutes: number) => void
  finishLesson: (lessonId: string) => void
  saveWord: (wordId: string) => void
  setting: (key: keyof LearnerState['settings'], value: boolean) => void
  speechRate: (speed: SpeechSpeed) => void
  theme: (name: ThemeName) => void
  toast: (message: string) => void
  message: string | null
}

const Ctx = createContext<LearnerApi | null>(null)

export function LearnerProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<LearnerState>(initialState)
  const [ready, setReady] = useState(false)
  const [message, setMessage] = useState<string | null>(null)
  const live = useRef(true)
  const latest = useRef(state)
  latest.current = state

  useEffect(() => {
    live.current = true
    void loadState().then((s) => {
      if (!live.current) return
      applyTheme(s.settings.theme)
      setState(s)
      setReady(true)
    })
    return () => { live.current = false }
  }, [])

  useEffect(() => {
    if (!ready) return
    const timer = setTimeout(() => void saveState(state), 250)
    return () => clearTimeout(timer)
  }, [state, ready])

  // Flush pending debounced write when the page is hidden or unloaded; mobile Safari often skips unload.
  useEffect(() => {
    const flush = () => { if (ready) void saveState(latest.current) }
    const onVisibility = () => { if (document.visibilityState === 'hidden') flush() }
    window.addEventListener('pagehide', flush)
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      window.removeEventListener('pagehide', flush)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [ready])

  useEffect(() => {
    if (!message) return
    const timer = setTimeout(() => setMessage(null), 2200)
    return () => clearTimeout(timer)
  }, [message])

  const toast = useCallback((m: string) => setMessage(m), [])
  const rate = useCallback((wordId: string, rating: Rating) => setState((s) => rateWord(s, wordId, rating)), [])
  const practice = useCallback((exerciseId: string, correct: boolean) => setState((s) => logPractice(s, exerciseId, correct)), [])
  const level = useCallback((l: HskLevel) => setState((s) => setLevel(s, l)), [])
  const dailyGoal = useCallback((minutes: number) => setState((s) => setDailyGoal(s, minutes)), [])
  const finishLesson = useCallback((id: string) => setState((s) => completeLesson(s, id)), [])
  const saveWord = useCallback((id: string) => setState((s) => toggleSaved(s, id)), [])
  const setting = useCallback((key: keyof LearnerState['settings'], value: boolean) =>
    setState((s) => ({ ...s, settings: { ...s.settings, [key]: value } })), [])
  const speechRate = useCallback((speed: SpeechSpeed) =>
    setState((s) => ({ ...s, settings: { ...s.settings, speechRate: speed } })), [])
  const theme = useCallback((name: ThemeName) => {
    writeStoredTheme(name)
    applyTheme(name)
    setState((s) => setTheme(s, name))
  }, [])

  // Apply the saved theme after hydration; index.html already set it before first paint.
  useEffect(() => {
    if (ready) applyTheme(state.settings.theme)
  }, [ready, state.settings.theme])

  const value = useMemo(() => ({ state, ready, rate, practice, level, dailyGoal, finishLesson, saveWord, setting, speechRate, theme, toast, message }),
    [state, ready, rate, practice, level, dailyGoal, finishLesson, saveWord, setting, speechRate, theme, toast, message])

  if (!ready) return <div className="app"><div className="card">Đang tải tiến trình học…</div></div>
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useLearner(): LearnerApi {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useLearner must be used inside LearnerProvider')
  return ctx
}
