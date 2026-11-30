# Hành trình HSK

PWA/web-first học tiếng Trung từ Zero đến HSK 7-9, có lộ trình chứng chỉ tuần tự. Sidebar trên desktop, bottom nav trên điện thoại, precache offline, giao diện tiếng Việt, 4 theme đổi ngay (Mascot Pastel / Giấy Mực / Đêm Tập Trung / Cam Năng Động).

## Chạy

```bash
npm install
npm test                  # test TS engine/store/data bằng node:test
npm run validate:data     # kiểm tra dataset, id, pinyin, nghĩa tiếng Việt
npm run build
npm run preview
```

## Deploy GitHub Pages

Đẩy `main`, bật Settings → Pages → Source: GitHub Actions. Workflow build với `VITE_BASE_PATH=/<repo>/` rồi deploy `dist/`. Dùng HashRouter nên không cần rule 404.

## Tính năng

- **Học:** 72 bài theo tuần, HSK1-9 (HSK7-9 gộp theo nguồn). Mỗi bài mở trang tổng quan: số từ, dạng câu, ngữ pháp, danh sách từ vựng có nút nghe, hướng dẫn cách học; bấm "Bắt đầu làm bài" mới vào phần thi. Các dạng câu: chọn nghĩa, pinyin, nghe, ngữ pháp; bài seed có thêm dịch và sắp xếp. Khi làm bài, phần giải thích được ẩn nếu trùng đáp án.
- **Ôn tập:** SRS SM-2 rút gọn, Again/Hard/Good/Easy, hàng đợi ổn định theo phiên, lưu IndexedDB.
- **Viết chữ:** Hanzi Writer dạy từng nét theo thứ tự. Xem nét, xem cả chữ, tự viết từng nét, chấm ngay, gợi ý sau 2 lần sai. Mở được từ mọi từ vựng: trang Viết chữ, danh sách từ của từng chứng chỉ, từ điển, tổng quan bài học và thẻ ôn tập; chọn từng chữ trong từ nhiều chữ. Dữ liệu nét có đủ 3087 chữ trong từ vựng, tải theo yêu cầu và cache offline.
- **Nghe:** phát âm zh-CN, chọn tốc độ chậm/bình thường/nhanh, transcript toggle, chọn nghĩa. **Nói:** SpeechRecognition, so sánh câu nói với mẫu, chỉ gợi ý, không chặn tiến trình.
- **Đọc & giao tiếp:** 38 đoạn hội thoại HSK1-7, 700 điểm ngữ pháp lọc theo cấp, tap-to-lookup có nghe/lưu/luyện viết, bật/tắt pinyin; lọc và tải thêm theo trang để giữ nhẹ.
- **Hành trình ngữ pháp & hội thoại:** 30 chặng HSK1-7, mỗi chặng đi theo 5 bước nghe/đọc hiểu → nhận diện mẫu → tự nói → nhớ lại → dùng lại, có 60 câu kiểm tra giải thích ngay và lộ trình ôn dãn cách. Cách dẫn dắt dựa trên input dễ hiểu, chú ý có chủ đích, output có hướng dẫn, retrieval practice và spaced review; tiến độ lưu offline.
- **Từ điển:** tra cứu 10962 từ theo chữ/pinyin/nghĩa, lọc HSK, lưu từ, phát âm, luyện viết; danh sách dùng virtual scrolling để chỉ render các hàng đang thấy.
- **Tiến độ:** streak ngày liên tiếp (local date), độ chính xác, kỹ năng, mức sẵn sàng HSK.
- **Thi thử:** 10 câu theo cấp đang học, có timer, chấm điểm, thử lại.
- **Lộ trình chứng chỉ:** tổng quan HSK1-9, số từ/ngữ pháp/bài, kỹ năng, tiến độ từng cấp; bài tuần tự chỉ là gợi ý, học tự do; tra cứu, nghe, xem cách viết, luyện viết và ôn toàn bộ từ vựng của từng cấp với danh sách ảo hóa; danh sách ngữ pháp đầy đủ của từng cấp.
- **Cài đặt:** âm thanh, tốc độ đọc, pinyin, mẫu viết chữ; đổi 4 theme giao diện, lưu offline, áp dụng trước khi render.
- **Chất lượng:** error boundary, hydrate state trước khi render, debounced persistence, lazy-load pages, font self-hosted, manifest/icons PWA.

## Dữ liệu

- Từ vựng HSK 3.0 (10962 entries trong app) và 700 điểm ngữ pháp trong app (593 từ nguồn + 5 điểm seed + 102 điểm biên soạn có review) cho HSK1-9: [HSKBoost HSK 3.0 Resources](https://github.com/hskboost/hsk-3.0-resources), CC BY 4.0. Nguồn xếp HSK7/8/9 thành một band chung (hiển thị là HSK 7-9); app giữ cách gộp đó. Chuẩn cộng dồn: HSK1 500 / HSK2 1272 / HSK3 2245 / HSK4 3245 / HSK5 4316 / HSK6 5456 / HSK7-9 11092 từ. App là tập con đã dịch, không phải toàn bộ syllabus và không phải đề thi chính thức. Chưa phủ HSKK, MCT, BCT, YCT. Nguồn số liệu: [HSKBoost](https://hskboost.com/en/). Nghĩa tiếng Việt dịch từ gloss tiếng Anh; kiểm tra bằng `npm run validate:data`.
- Dữ liệu nét chữ: `hanzi-writer-data`.
- Raw data nằm ở `data/raw/`; dữ liệu đã dịch ở `data/generated/`; bundle ứng dụng tạo bằng `npx tsx scripts/build-data.ts` ra `src/data/hsk-generated.json`.
- Đây là bộ học nền tảng, không phải đề thi HSK chính thức. Mode thi thử chỉ là luyện từ vựng.

## Cấu trúc

`src/engine/` SRS + store, `src/state/` LearnerContext, `src/data/` seed + generated, `src/pages/` routes, `.planning/sketches/` 15 sketch × 3 variants, `.planning/codebase/` map code.
