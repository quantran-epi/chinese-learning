import type { GrammarPoint } from '../types'

export const grammarPoints: GrammarPoint[] = [
  {
    id: 'g-是', title: 'Câu với 是 (là)', pattern: 'A + 是 + B', hsk: 1,
    explanation: 'Dùng 是 để nói A là B. Phủ định là 不是 (bú shì).',
    examples: [
      { hanzi: '我是学生。', pinyin: 'Wǒ shì xuésheng.', meaning: 'Tôi là học sinh.' },
      { hanzi: '他不是老师。', pinyin: 'Tā bú shì lǎoshī.', meaning: 'Anh ấy không phải giáo viên.' }
    ]
  },
  {
    id: 'g-喜欢', title: 'Dùng 喜欢 (thích)', pattern: 'A + 喜欢 + B', hsk: 1,
    explanation: 'Đặt 喜欢 giữa chủ ngữ và thứ được thích. Thêm 很 trước 喜欢 để nói "rất thích".',
    examples: [
      { hanzi: '我喜欢苹果。', pinyin: 'Wǒ xǐhuan píngguǒ.', meaning: 'Tôi thích táo.' },
      { hanzi: '她很喜欢唱歌。', pinyin: 'Tā hěn xǐhuan chànggē.', meaning: 'Cô ấy rất thích hát.' }
    ]
  },
  {
    id: 'g-吗', title: 'Câu hỏi với 吗', pattern: 'Câu khẳng định + 吗？', hsk: 1,
    explanation: 'Thêm 吗 vào cuối câu để tạo câu hỏi có/không. Không cần đảo ngữ.',
    examples: [
      { hanzi: '你好吗？', pinyin: 'Nǐ hǎo ma?', meaning: 'Bạn có khỏe không?' },
      { hanzi: '你去学校吗？', pinyin: 'Nǐ qù xuéxiào ma?', meaning: 'Bạn có đi học không?' }
    ]
  },
  {
    id: 'g-的', title: 'Sở hữu với 的', pattern: 'A + 的 + B', hsk: 2,
    explanation: '的 nối người sở hữu với vật sở hữu. Với từ chỉ quan hệ thân thiết có thể bỏ 的.',
    examples: [
      { hanzi: '我的朋友', pinyin: 'wǒ de péngyou', meaning: 'bạn của tôi' },
      { hanzi: '这是我妈妈。', pinyin: 'Zhè shì wǒ māma.', meaning: 'Đây là mẹ tôi.' }
    ]
  },
  {
    id: 'g-了', title: '了 chỉ hoàn thành', pattern: 'Động từ + 了', hsk: 2,
    explanation: '了 sau động từ báo hiệu hành động đã xong. Không dùng cho thói quen.',
    examples: [
      { hanzi: '我吃了苹果。', pinyin: 'Wǒ chīle píngguǒ.', meaning: 'Tôi đã ăn táo.' },
      { hanzi: '他去了学校。', pinyin: 'Tā qùle xuéxiào.', meaning: 'Anh ấy đã đi học.' }
    ]
  }
]
