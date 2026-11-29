import type { Dialogue } from '../types'

export const dialogues: Dialogue[] = [
  {
    id: 'd-你好', title: 'Gặp nhau lần đầu', hsk: 1,
    lines: [
      { speaker: 'a', hanzi: '你好！', pinyin: 'Nǐ hǎo!', meaning: 'Xin chào!' },
      { speaker: 'b', hanzi: '你好！你叫什么名字？', pinyin: 'Nǐ hǎo! Nǐ jiào shénme míngzi?', meaning: 'Xin chào! Bạn tên gì?' },
      { speaker: 'a', hanzi: '我叫小明。你呢？', pinyin: 'Wǒ jiào Xiǎomíng. Nǐ ne?', meaning: 'Tôi là Tiểu Minh. Còn bạn?' },
      { speaker: 'b', hanzi: '我叫小红。很高兴认识你。', pinyin: 'Wǒ jiào Xiǎohóng. Hěn gāoxìng rènshi nǐ.', meaning: 'Tôi là Tiểu Hồng. Rất vui gặp bạn.' }
    ]
  },
  {
    id: 'd-买东西', title: 'Mua đồ ở chợ', hsk: 2,
    lines: [
      { speaker: 'a', hanzi: '这个多少钱？', pinyin: 'Zhège duōshao qián?', meaning: 'Cái này bao nhiêu tiền?' },
      { speaker: 'b', hanzi: '十块。', pinyin: 'Shí kuài.', meaning: 'Mười tệ.' },
      { speaker: 'a', hanzi: '太贵了，便宜一点吧。', pinyin: 'Tài guì le, piányi yìdiǎn ba.', meaning: 'Đắt quá, giảm chút đi.' },
      { speaker: 'b', hanzi: '好吧，八块。', pinyin: 'Hǎo ba, bā kuài.', meaning: 'Được thôi, tám tệ.' }
    ]
  }
]

export const extraDialogues: Dialogue[] = [
  { id: 'd-时间', title: 'Hỏi giờ', hsk: 1, lines: [
    { speaker: 'a', hanzi: '现在几点？', pinyin: 'Xiànzài jǐ diǎn?', meaning: 'Bây giờ mấy giờ?' },
    { speaker: 'b', hanzi: '现在八点。', pinyin: 'Xiànzài bā diǎn.', meaning: 'Bây giờ tám giờ.' },
    { speaker: 'a', hanzi: '谢谢！', pinyin: 'Xièxie!', meaning: 'Cảm ơn!' }
  ]},
  { id: 'd-吃饭', title: 'Mời ăn', hsk: 1, lines: [
    { speaker: 'a', hanzi: '你吃饭了吗？', pinyin: 'Nǐ chī fàn le ma?', meaning: 'Bạn ăn cơm chưa?' },
    { speaker: 'b', hanzi: '还没有。', pinyin: 'Hái méiyǒu.', meaning: 'Chưa.' },
    { speaker: 'a', hanzi: '一起吃吧。', pinyin: 'Yìqǐ chī ba.', meaning: 'Ăn cùng nhau nhé.' }
  ]},
  { id: 'd-购物', title: 'Mua quần áo', hsk: 2, lines: [
    { speaker: 'a', hanzi: '这件衣服多少钱？', pinyin: 'Zhè jiàn yīfu duōshao qián?', meaning: 'Cái áo này bao nhiêu tiền?' },
    { speaker: 'b', hanzi: '一百二十块。', pinyin: 'Yìbǎi èrshí kuài.', meaning: 'Một trăm hai mươi tệ.' },
    { speaker: 'a', hanzi: '可以便宜一点吗？', pinyin: 'Kěyǐ piányi yìdiǎn ma?', meaning: 'Có thể rẻ hơn một chút không?' }
  ]},
  { id: 'd-问路', title: 'Hỏi đường', hsk: 2, lines: [
    { speaker: 'a', hanzi: '请问，地铁站在哪里？', pinyin: 'Qǐngwèn, dìtiě zhàn zài nǎlǐ?', meaning: 'Xin lỗi, ga tàu điện ngầm ở đâu?' },
    { speaker: 'b', hanzi: '往前走，右边就是。', pinyin: 'Wǎng qián zǒu, yòubiān jiù shì.', meaning: 'Đi thẳng, bên phải là.' },
    { speaker: 'a', hanzi: '非常感谢。', pinyin: 'Fēicháng gǎnxiè.', meaning: 'Cảm ơn rất nhiều.' }
  ]},
  { id: 'd-电话', title: 'Gọi điện', hsk: 3, lines: [
    { speaker: 'a', hanzi: '喂，你好，请问你是谁？', pinyin: 'Wèi, nǐ hǎo, qǐngwèn nǐ shì shuí?', meaning: 'Alo, xin chào, bạn là ai?' },
    { speaker: 'b', hanzi: '我是小李，我找王老师。', pinyin: 'Wǒ shì Xiǎo Lǐ, wǒ zhǎo Wáng lǎoshī.', meaning: 'Tôi là Tiểu Lý, tôi tìm thầy Vương.' },
    { speaker: 'a', hanzi: '他现在不在，请留言。', pinyin: 'Tā xiànzài bú zài, qǐng liúyán.', meaning: 'Anh ấy không có ở đây, xin để lại lời nhắn.' }
  ]},
  { id: 'd-工作', title: 'Nói về công việc', hsk: 4, lines: [
    { speaker: 'a', hanzi: '你现在在哪儿工作？', pinyin: 'Nǐ xiànzài zài nǎr gōngzuò?', meaning: 'Bạn hiện làm việc ở đâu?' },
    { speaker: 'b', hanzi: '我在一家公司做设计。', pinyin: 'Wǒ zài yì jiā gōngsī zuò shèjì.', meaning: 'Tôi làm thiết kế ở một công ty.' },
    { speaker: 'a', hanzi: '工作忙吗？', pinyin: 'Gōngzuò máng ma?', meaning: 'Công việc có bận không?' },
    { speaker: 'b', hanzi: '有一点儿忙，但是很有意思。', pinyin: 'Yǒu yìdiǎnr máng, dànshì hěn yǒu yìsi.', meaning: 'Hơi bận, nhưng rất thú vị.' }
  ]}
]
