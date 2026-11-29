import type { Exercise, HskLevel } from '../types'

// ponytail: exercises generated from the seeded word list; authored HSK sequences replace this when content is ready.
export const lessons: { id: string; title: string; hsk: HskLevel; grammarIds: string[]; exercises: Exercise[] }[] = [
  {
    id: 'lesson-1', title: 'Chào hỏi cơ bản', hsk: 1, grammarIds: ['g-是', 'g-吗'],
    exercises: [
      { id: 'e1', type: 'choice', prompt: '「你好」nghĩa là gì?', wordId: 'w-你好', options: ['Xin chào', 'Cảm ơn', 'Tạm biệt'], answer: 'Xin chào' },
      { id: 'e2', type: 'pinyin', prompt: 'Chọn pinyin đúng cho 谢谢', wordId: 'w-谢谢', options: ['xièxie', 'xiexie', 'xiěxiě'], answer: 'xièxie' },
      { id: 'e3', type: 'translate', prompt: 'Tôi là học sinh → Chọn câu đúng', wordId: 'w-学生', options: ['我是学生。', '我学生是。', '是学生我。'], answer: '我是学生。' },
      { id: 'e4', type: 'choice', prompt: '「吃」nghĩa là gì?', wordId: 'w-吃', options: ['Uống', 'Ăn', 'Ngủ'], answer: 'Ăn' },
      { id: 'e12', type: 'listen', prompt: 'Nghe và chọn nghĩa đúng cho từ bạn nghe được', wordId: 'w-你好', options: ['Xin chào', 'Cảm ơn', 'Tạm biệt'], answer: 'Xin chào' },
      { id: 'e9', type: 'grammar', grammarId: 'g-是', prompt: 'Chọn câu đúng để nói "Tôi là học sinh"', options: ['我是学生。', '我学生是。', '是学生我。'], answer: '我是学生。', explanation: 'Dùng 是 giữa chủ ngữ và danh từ để nói A là B; phủ định là 不是.' },
      { id: 'e10', type: 'grammar', grammarId: 'g-吗', prompt: 'Chọn câu hỏi đúng với 吗', options: ['你好吗？', '吗你好？', '你好不吗？'], answer: '你好吗？', explanation: 'Thêm 吗 vào cuối câu khẳng định để hỏi có/không, không cần đảo ngữ.' }
    ]
  },
  {
    id: 'lesson-2', title: 'Thích và không thích', hsk: 1, grammarIds: ['g-喜欢', 'g-的'],
    exercises: [
      { id: 'e5', type: 'arrange', prompt: 'Sắp xếp: tôi / thích / táo', wordId: 'w-喜欢', options: ['我喜欢苹果。', '我苹果喜欢。', '喜欢我苹果。'], answer: '我喜欢苹果。' },
      { id: 'e6', type: 'pinyin', prompt: 'Chọn pinyin đúng cho 苹果', wordId: 'w-苹果', options: ['píngguǒ', 'píngguo', 'pìngguǒ'], answer: 'píngguǒ' },
      { id: 'e7', type: 'choice', prompt: '「水」nghĩa là gì?', wordId: 'w-水', options: ['Nước', 'Trà', 'Cà phê'], answer: 'Nước' },
      { id: 'e13', type: 'listen', prompt: 'Nghe và chọn nghĩa đúng cho từ bạn nghe được', wordId: 'w-水', options: ['Nước', 'Trà', 'Cà phê'], answer: 'Nước' },
      { id: 'e8', type: 'grammar', grammarId: 'g-喜欢', prompt: 'Sắp xếp đúng: tôi / thích / táo', options: ['我喜欢苹果。', '我苹果喜欢。', '喜欢我苹果。'], answer: '我喜欢苹果。', explanation: 'Đặt 喜欢 giữa chủ ngữ và tân ngữ: A + 喜欢 + B.' },
      { id: 'e11', type: 'grammar', grammarId: 'g-的', prompt: 'Chọn câu đúng cho "bạn của tôi"', options: ['我的朋友', '我朋友的朋友', '朋友的我'], answer: '我的朋友', explanation: '的 nối người sở hữu (我) với vật được sở hữu (朋友).' }
    ]
  }
]
