const studyMethods = [
  { title: 'Học theo lô nhỏ (chunking)', text: 'Học 5–7 từ mỗi lần, rồi tự kiểm tra lại cả lô. Não nhớ nhóm tốt hơn nhớ từng từ rời rạc; 72 bài trong app đã chia sẵn theo lô này.' },
  { title: 'Nhớ chủ động (active recall)', text: 'Đọc nghĩa rồi tự đoán chữ/pinyin trước khi bấm đáp án. Cố nhớ dù còn lúng túng hiệu quả hơn đọc lại nhiều lần.' },
  { title: 'Lặp lại ngắt quãng (SRS)', text: 'Mở tab Ôn mỗi ngày, trả lời trước khi lật thẻ. "Lại" đưa từ về 1 ngày, "Khó" giữ nhịp cũ nhưng giảm độ dễ, "Dễ" đẩy lịch xa hơn.' },
  { title: 'Nghe – nói theo cặp', text: 'Nghe mẫu zh-CN, nhắc lại ngay, rồi dùng tab Nói để so sánh. Với câu nghe trong bài: nghe 2–3 lần, tắt suy nghĩ chữ viết, chỉ chọn nghĩa.' },
  { title: 'Viết tay theo thứ tự nét', text: 'Xem nét → tự viết → so sánh. Viết tay kích hoạt trí nhớ cơ bắp; với chữ nhiều nét, bấm "Xem nét" trước khi tự viết.' },
  { title: 'Học theo ngữ cảnh, không học rời', text: 'Đọc ví dụ ngữ pháp và hội thoại trong tab Đọc; tra từ lạ trong Từ điển. Đặt từ vào câu giúp nhớ nghĩa và cách dùng cùng lúc.' },
  { title: 'Phân loại nghĩa (semantic grouping)', text: 'Gom từ cùng chủ đề (ăn uống, đi lại, thời gian) khi ôn; lưu các từ dễ nhầm vào danh sách "Đã lưu" để ôn riêng.' },
  { title: 'So sánh tối thiểu (minimal pairs)', text: 'So sánh cặp dễ nhầm: thanh điệu (mā/mà), pinyin gần nhau, từ đồng âm khác nghĩa. Nghe mẫu từng cặp rồi đoán.' },
  { title: 'Phương pháp 3 lần trong ngày', text: 'Gặp từ mới buổi sáng → ôn lại giữa trưa → ôn tối trước ngủ. Ba lần ngắn cách nhau nhớ lâu hơn một lần học dài.' },
  { title: 'Tự kiểm tra cuối tuần', text: 'Dùng Thi thử 10 câu và xem Tiến độ. Độ chính xác thấp nghĩa là cần ôn lại từ "Lại/Khó" thay vì học từ mới.' },
  { title: 'Đọc to và tự ghi âm', text: 'Đọc to mỗi từ 2–3 lần, nghe lại giọng mình trong tab Nói. Tự nghe giúp phát hiện sai thanh điệu mà mắt không thấy.' },
  { title: 'Ngủ đủ và nghỉ ngơi', text: 'Ngủ sau khi học giúp củng cố trí nhớ. Nếu mệt, chuyển sang ôn từ cũ thay vì nhồi từ mới.' }
]

export function StudyGuide() {
  return (
    <div className="stack">
      {studyMethods.map((s, i) => (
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
