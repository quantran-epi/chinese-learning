import type { Exercise } from '../types'

// ponytail: exercises generated from the seeded word list; authored HSK sequences replace this when content is ready.
export const lessons: { id: string; title: string; hsk: 1 | 2 | 3 | 4; exercises: Exercise[] }[] = [
  {
    id: 'lesson-1', title: 'Chào hỏi cơ bản', hsk: 1,
    exercises: [
      { id: 'e1', type: 'choice', prompt: '「你好」nghĩa là gì?', wordId: 'w-你好', options: ['Xin chào', 'Cảm ơn', 'Tạm biệt'], answer: 'Xin chào' },
      { id: 'e2', type: 'pinyin', prompt: 'Chọn pinyin đúng cho 谢谢', wordId: 'w-谢谢', options: ['xièxie', 'xiexie', 'xiěxiě'], answer: 'xièxie' },
      { id: 'e3', type: 'translate', prompt: 'Tôi là học sinh → Chọn câu đúng', wordId: 'w-学生', options: ['我是学生。', '我学生是。', '是学生我。'], answer: '我是学生。' },
      { id: 'e4', type: 'choice', prompt: '「吃」nghĩa là gì?', wordId: 'w-吃', options: ['Uống', 'Ăn', 'Ngủ'], answer: 'Ăn' }
    ]
  },
  {
    id: 'lesson-2', title: 'Thích và không thích', hsk: 1,
    exercises: [
      { id: 'e5', type: 'arrange', prompt: 'Sắp xếp: tôi / thích / táo', wordId: 'w-喜欢', options: ['我喜欢苹果。', '我苹果喜欢。', '喜欢我苹果。'], answer: '我喜欢苹果。' },
      { id: 'e6', type: 'pinyin', prompt: 'Chọn pinyin đúng cho 苹果', wordId: 'w-苹果', options: ['píngguǒ', 'píngguo', 'pìngguǒ'], answer: 'píngguǒ' },
      { id: 'e7', type: 'choice', prompt: '「水」nghĩa là gì?', wordId: 'w-水', options: ['Nước', 'Trà', 'Cà phê'], answer: 'Nước' }
    ]
  }
]
