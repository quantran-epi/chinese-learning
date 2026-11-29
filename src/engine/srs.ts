import type { Rating, SrsCard } from '../types'

const DAY = 86_400_000

export function newCard(wordId: string, now = Date.now()): SrsCard {
  return { wordId, due: now, intervalDays: 0, ease: 2.5, reps: 0, lapses: 0 }
}

// SM-2-lite: again resets to 1 day, hard keeps interval, good/easy grow by ease. One-day floor after a lapse prevents same-hour churn.
export function schedule(card: SrsCard, rating: Rating, now = Date.now()): SrsCard {
  if (rating === 'again') {
    return { ...card, due: now + DAY, intervalDays: 1, ease: Math.max(1.3, card.ease - 0.2), reps: 0, lapses: card.lapses + 1 }
  }
  const intervalDays = rating === 'hard'
    ? Math.max(1, card.intervalDays)
    : rating === 'good'
      ? Math.max(1, Math.round(card.intervalDays * card.ease))
      : Math.max(3, Math.round(card.intervalDays * card.ease * 1.3))
  const ease = rating === 'hard' ? Math.max(1.3, card.ease - 0.15) : rating === 'easy' ? card.ease + 0.15 : card.ease
  // Schedule from the existing due date, not the review time: early reviews must not pull later cards closer.
  const base = Math.max(now, card.due)
  return { ...card, due: base + intervalDays * DAY, intervalDays, ease, reps: card.reps + 1 }
}

export function isDue(card: SrsCard, now = Date.now()): boolean {
  return card.due <= now
}
