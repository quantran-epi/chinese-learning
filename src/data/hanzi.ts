// Dữ liệu thứ tự nét cho chữ HSK1. Mỗi item là 1 nét, theo đúng thứ tự Hanzi Writer.
export interface StrokeLesson {
  char: string
  pinyin: string
  meaning: string
  strokes: { hint: string; detail: string }[]
}

export const strokeLessons: StrokeLesson[] = [
  {
    char: '你', pinyin: 'nǐ', meaning: 'bạn',
    strokes: [
      { hint: 'Nét 1: 撇 bên trái trên', detail: 'Bắt đầu từ phải sang trái xuống, nét xiên dài.' },
      { hint: 'Nét 2: 竖 bên trái', detail: 'Kẻ dọc từ trên xuống, nằm dưới nét 1.' },
      { hint: 'Nét 3: 撇 bên phải trên', detail: 'Nét xiên ngắn ở nửa phải phía trên.' },
      { hint: 'Nét 4: 横撇 bên phải', detail: 'Kẻ ngang rồi gập xiên xuống bên trái.' },
      { hint: 'Nét 5: 竖钩 giữa', detail: 'Kẻ dọc xuống rồi móc lên ở cuối.' },
      { hint: 'Nét 6: 撇 bên phải dưới', detail: 'Chạm xiên ngắn từ giữa sang trái.' },
      { hint: 'Nét 7: 点 bên phải dưới', detail: 'Chạm ngắn từ trái sang phải.' }
    ]
  },
  {
    char: '好', pinyin: 'hǎo', meaning: 'tốt, giỏi',
    strokes: [
      { hint: 'Nét 1: 撇点 bên trái', detail: 'Chạm xiên rồi gập xuống tạo thành 女.' },
      { hint: 'Nét 2: 撇 bên trái', detail: 'Kẻ xiên từ phải sang trái.' },
      { hint: 'Nét 3: 横 bên trái', detail: 'Kẻ ngang qua thân chữ 女.' },
      { hint: 'Nét 4: 子, 横撇', detail: 'Kẻ ngang rồi gập xuống, nằm ở phần trên bên phải.' },
      { hint: 'Nét 5: 子, 弯钩', detail: 'Đường cong xuống rồi móc lên ở cuối.' },
      { hint: 'Nét 6: 子, 横', detail: 'Kẻ ngang cuối cùng, nằm dưới cùng.' }
    ]
  },
  {
    char: '我', pinyin: 'wǒ', meaning: 'tôi',
    strokes: [
      { hint: 'Nét 1: 撇 ngắn', detail: 'Chạm xiên ngắn ở góc trên bên trái.' },
      { hint: 'Nét 2: 横', detail: 'Kẻ ngang dài qua phần trên.' },
      { hint: 'Nét 3: 竖钩', detail: 'Kẻ dọc rồi móc lên ở giữa.' },
      { hint: 'Nét 4: 提', detail: 'Kẻ xiên lên sang phải.' },
      { hint: 'Nét 5: 斜钩', detail: 'Đường xiên cong xuống bên phải rồi móc lên.' },
      { hint: 'Nét 6: 撇 ngắn', detail: 'Chạm xiên ngắn ở giữa bên phải.' },
      { hint: 'Nét 7: 点', detail: 'Chạm ngắn ở góc trên bên phải.' }
    ]
  },
  {
    char: '学', pinyin: 'xué', meaning: 'học',
    strokes: [
      { hint: 'Nét 1: 点 trên', detail: 'Chạm ngắn ở đỉnh chữ.' },
      { hint: 'Nét 2: 点 trái', detail: 'Chạm ngắn bên trái.' },
      { hint: 'Nét 3: 撇', detail: 'Kẻ xiên từ phải sang trái.' },
      { hint: 'Nét 4: 点 phải', detail: 'Chạm ngắn bên phải.' },
      { hint: 'Nét 5: 横钩', detail: 'Kẻ ngang rồi móc xuống, tạo mái.' },
      { hint: 'Nét 6: 子, 横撇', detail: 'Bắt đầu phần 子 bên dưới.' },
      { hint: 'Nét 7: 子, 弯钩', detail: 'Đường cong xuống rồi móc lên.' },
      { hint: 'Nét 8: 子, 横', detail: 'Kẻ ngang cuối cùng.' }
    ]
  }
]
