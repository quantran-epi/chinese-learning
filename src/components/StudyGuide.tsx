const steps = [
  { title: 'Xem từ trước', text: 'Đọc pinyin và nghĩa, bấm nghe mẫu vài lần rồi mới làm bài.' },
  { title: 'Làm bài chủ động', text: 'Tự nhớ đáp án trước khi bấm; câu nghe bật âm, không nhìn chữ.' },
  { title: 'Ôn đúng hạn', text: 'Mở tab Ôn mỗi ngày. Từ khó sẽ được xếp lịch lại sớm hơn.' },
  { title: 'Viết và nói', text: 'Viết theo thứ tự nét ở tab Viết, đọc to hoặc tự kiểm tra ở tab Nói.' }
]

export function StudyGuide() {
  return (
    <div className="stack">
      {steps.map((s, i) => (
        <div className="row" key={s.title} style={{ alignItems: 'flex-start' }}>
          <span className="stroke-num">{i + 1}</span>
          <div style={{ minWidth: 0 }}>
            <strong>{s.title}</strong>
            <div className="muted">{s.text}</div>
          </div>
        </div>
      ))}
    </div>
  )
}
