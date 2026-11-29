import type { Word } from '../types'

// ponytail: seed subset only; full HSK1-4 list (~1500 entries) ships as data/words.json in a later pass. Upgrade when lesson content is authored, not before.
export const words: Word[] = [
  { id: 'w-你好', hanzi: '你好', pinyin: 'nǐ hǎo', meaning: 'xin chào', hsk: 1, example: '你好！很高兴认识你。', examplePinyin: 'Nǐ hǎo! Hěn gāoxìng rènshi nǐ.', exampleMeaning: 'Xin chào! Rất vui được gặp bạn.' },
  { id: 'w-谢谢', hanzi: '谢谢', pinyin: 'xièxie', meaning: 'cảm ơn', hsk: 1, example: '谢谢你帮我。', examplePinyin: 'Xièxie nǐ bāng wǒ.', exampleMeaning: 'Cảm ơn bạn đã giúp tôi.' },
  { id: 'w-吃', hanzi: '吃', pinyin: 'chī', meaning: 'ăn', hsk: 1, example: '我吃苹果。', examplePinyin: 'Wǒ chī píngguǒ.', exampleMeaning: 'Tôi ăn táo.' },
  { id: 'w-学生', hanzi: '学生', pinyin: 'xuésheng', meaning: 'học sinh, sinh viên', hsk: 1, example: '我是学生。', examplePinyin: 'Wǒ shì xuésheng.', exampleMeaning: 'Tôi là học sinh.' },
  { id: 'w-老师', hanzi: '老师', pinyin: 'lǎoshī', meaning: 'giáo viên', hsk: 1, example: '她是我的老师。', examplePinyin: 'Tā shì wǒ de lǎoshī.', exampleMeaning: 'Cô ấy là giáo viên của tôi.' },
  { id: 'w-苹果', hanzi: '苹果', pinyin: 'píngguǒ', meaning: 'quả táo', hsk: 1, example: '这个苹果很甜。', examplePinyin: 'Zhège píngguǒ hěn tián.', exampleMeaning: 'Quả táo này rất ngọt.' },
  { id: 'w-水', hanzi: '水', pinyin: 'shuǐ', meaning: 'nước', hsk: 1, example: '我要一杯水。', examplePinyin: 'Wǒ yào yì bēi shuǐ.', exampleMeaning: 'Tôi muốn một ly nước.' },
  { id: 'w-喜欢', hanzi: '喜欢', pinyin: 'xǐhuan', meaning: 'thích', hsk: 1, example: '我喜欢唱歌。', examplePinyin: 'Wǒ xǐhuan chànggē.', exampleMeaning: 'Tôi thích hát.' },
  { id: 'w-朋友', hanzi: '朋友', pinyin: 'péngyou', meaning: 'bạn bè', hsk: 1, example: '他是我的朋友。', examplePinyin: 'Tā shì wǒ de péngyou.', exampleMeaning: 'Anh ấy là bạn tôi.' },
  { id: 'w-学校', hanzi: '学校', pinyin: 'xuéxiào', meaning: 'trường học', hsk: 1, example: '我去学校。', examplePinyin: 'Wǒ qù xuéxiào.', exampleMeaning: 'Tôi đi học.' },
  { id: 'w-今天', hanzi: '今天', pinyin: 'jīntiān', meaning: 'hôm nay', hsk: 1, example: '今天星期几？', examplePinyin: 'Jīntiān xīngqī jǐ?', exampleMeaning: 'Hôm nay là thứ mấy?' },
  { id: 'w-明天', hanzi: '明天', pinyin: 'míngtiān', meaning: 'ngày mai', hsk: 1, example: '明天见！', examplePinyin: 'Míngtiān jiàn!', exampleMeaning: 'Hẹn gặp ngày mai!' },
  { id: 'w-多少钱', hanzi: '多少钱', pinyin: 'duōshao qián', meaning: 'bao nhiêu tiền', hsk: 2, example: '这个多少钱？', examplePinyin: 'Zhège duōshao qián?', exampleMeaning: 'Cái này bao nhiêu tiền?' },
  { id: 'w-便宜', hanzi: '便宜', pinyin: 'piányi', meaning: 'rẻ', hsk: 2, example: '这个很便宜。', examplePinyin: 'Zhège hěn piányi.', exampleMeaning: 'Cái này rất rẻ.' },
  { id: 'w-机场', hanzi: '机场', pinyin: 'jīchǎng', meaning: 'sân bay', hsk: 2, example: '我去机场接人。', examplePinyin: 'Wǒ qù jīchǎng jiē rén.', exampleMeaning: 'Tôi đi sân bay đón người.' },
  { id: 'w-工作', hanzi: '工作', pinyin: 'gōngzuò', meaning: 'công việc, làm việc', hsk: 2, example: '我的工作很忙。', examplePinyin: 'Wǒ de gōngzuò hěn máng.', exampleMeaning: 'Công việc của tôi rất bận.' },
  { id: 'w-生活', hanzi: '生活', pinyin: 'shēnghuó', meaning: 'cuộc sống', hsk: 3, example: '我喜欢这里的生活。', examplePinyin: 'Wǒ xǐhuan zhèlǐ de shēnghuó.', exampleMeaning: 'Tôi thích cuộc sống ở đây.' },
  { id: 'w-经验', hanzi: '经验', pinyin: 'jīngyàn', meaning: 'kinh nghiệm', hsk: 3, example: '你有工作经验吗？', examplePinyin: 'Nǐ yǒu gōngzuò jīngyàn ma?', exampleMeaning: 'Bạn có kinh nghiệm làm việc không?' },
  { id: 'w-环境', hanzi: '环境', pinyin: 'huánjìng', meaning: 'môi trường', hsk: 4, example: '这里环境很好。', examplePinyin: 'Zhèlǐ huánjìng hěn hǎo.', exampleMeaning: 'Môi trường ở đây rất tốt.' },
  { id: 'w-发展', hanzi: '发展', pinyin: 'fāzhǎn', meaning: 'phát triển', hsk: 4, example: '城市发展很快。', examplePinyin: 'Chéngshì fāzhǎn hěn kuài.', exampleMeaning: 'Thành phố phát triển rất nhanh.' }
]

export const wordById = new Map(words.map((w) => [w.id, w]))
