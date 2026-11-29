import { hskLabel, type HskLevel } from '../types'
import { allGrammar, allLessons, allWords } from './all'

export interface CertificateOverview {
  level: HskLevel
  name: string
  words: number
  newWords: number
  grammar: number
  lessons: number
  focus: string
  skills: string[]
}

const focus: Record<HskLevel, string> = {
  1: 'Chào hỏi, giới thiệu bản thân, số đếm, thời gian cơ bản.',
  2: 'Giao tiếp hằng ngày, mua sắm, chỉ đường, nói về thói quen.',
  3: 'Giao tiếp xã hội, công việc, kể chuyện đơn giản.',
  4: 'Thảo luận chủ đề quen thuộc, đọc đoạn văn dài hơn.',
  5: 'Đọc viết học thuật cơ bản, trình bày ý kiến cá nhân.',
  6: 'Nghe - đọc nhanh hơn, viết đoạn văn có cấu trúc.',
  7: 'HSK 7-9: hiểu văn bản học thuật, phân tích và tranh luận.'
}

const skills: Record<HskLevel, string[]> = {
  1: ['Nghe', 'Đọc', 'Viết chữ cơ bản'],
  2: ['Nghe', 'Đọc', 'Viết chữ', 'Nói'],
  3: ['Nghe', 'Đọc', 'Viết chữ', 'Nói'],
  4: ['Nghe', 'Đọc', 'Viết', 'Nói'],
  5: ['Nghe', 'Đọc học thuật', 'Viết đoạn', 'Nói'],
  6: ['Nghe tốc độ cao', 'Đọc dài', 'Viết bài', 'Nói'],
  7: ['Nghe chuyên sâu', 'Đọc học thuật', 'Viết luận', 'Thảo luận']
}

const cumulative = [500, 1272, 2245, 3245, 4316, 5456, 11092]

export const certificates: CertificateOverview[] = ([1, 2, 3, 4, 5, 6, 7] as HskLevel[]).map((level) => ({
  level,
  name: hskLabel(level),
  words: allWords.filter((w) => w.hsk <= level).length,
  newWords: allWords.filter((w) => w.hsk === level).length,
  grammar: allGrammar.filter((g) => g.hsk === level).length,
  lessons: allLessons.filter((l) => l.hsk === level).length,
  focus: focus[level],
  skills: skills[level]
}))

// Official cumulative vocabulary targets; app dataset is a subset of the syllabus.
export const officialTargets = cumulative

export function certificateProgress(level: HskLevel, completed: string[]) {
  const lessons = allLessons.filter((l) => l.hsk === level)
  const done = lessons.filter((l) => completed.includes(l.id)).length
  return { done, total: lessons.length, percent: lessons.length ? Math.round(done / lessons.length * 100) : 0 }
}
