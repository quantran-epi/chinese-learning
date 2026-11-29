# Hành trình HSK

PWA/web-first học tiếng Trung từ Zero đến HSK4. Sidebar trên desktop, bottom nav trên điện thoại, precache offline, giao diện tiếng Việt, phong cách Mascot pastel.

## Chạy

```bash
npm install
npm test                  # 17 tests, import trực tiếp TS engine/store/data
npm run validate:data     # kiểm tra dataset, id, pinyin, nghĩa tiếng Việt
npm run build
npm run preview
```

## Deploy GitHub Pages

Đẩy `main`, bật Settings → Pages → Source: GitHub Actions. Workflow build với `VITE_BASE_PATH=/<repo>/` rồi deploy `dist/`. Dùng HashRouter nên không cần rule 404.

## Tính năng

- **Học:** 42 bài (2 seed + 40 sinh từ HSK1-4), 5 dạng câu: nghĩa, pinyin, dịch, sắp xếp, nghe.
- **Ôn tập:** SRS SM-2 rút gọn, Again/Hard/Good/Easy, hàng đợi ổn định theo phiên, lưu IndexedDB.
- **Viết chữ:** Hanzi Writer dạy từng nét theo thứ tự. Xem nét, xem cả chữ, tự viết từng nét, chấm ngay, gợi ý sau 2 lần sai. Danh sách nét bằng tiếng Việt.
- **Nghe:** phát âm zh-CN, transcript toggle, chọn nghĩa. **Nói:** SpeechRecognition, so sánh câu nói với mẫu, chỉ gợi ý, không chặn tiến trình.
- **Đọc & giao tiếp:** 8 đoạn hội thoại HSK1-4, 344 điểm ngữ pháp lọc theo cấp, tap-to-lookup, bật/tắt pinyin.
- **Từ điển:** tra cứu 2033 từ theo chữ/pinyin/nghĩa, lọc HSK, lưu từ, phát âm.
- **Tiến độ:** streak ngày liên tiếp (local date), độ chính xác, kỹ năng, mức sẵn sàng HSK.
- **Thi thử:** 10 câu HSK4 có timer, chấm điểm, thử lại.
- **Cài đặt:** mục tiêu ngày, nhắc nhở, âm thanh, pinyin, mẫu viết chữ; lưu offline.
- **Chất lượng:** error boundary, hydrate state trước khi render, debounced persistence, lazy-load pages, font self-hosted, manifest/icons PWA.

## Dữ liệu

- Từ vựng HSK 3.0 (2032 entries) và 339 chủ điểm ngữ pháp: [HSKBoost HSK 3.0 Resources](https://github.com/hskboost/hsk-3.0-resources), CC BY 4.0. Đây là tập con HSK1-4, **chưa đầy đủ** theo chuẩn HSK 3.0 (cộng dồn HSK1 500 / HSK2 1272 / HSK3 2245 / HSK4 3245). App cũng chưa phủ HSK5-9, HSKK, MCT, BCT hay YCT. Nguồn số liệu chuẩn: [HSKBoost](https://hskboost.com/en/). Nghĩa tiếng Việt do quy trình tạo nội dung trong dự án dịch từ gloss tiếng Anh; kiểm tra bằng `npm run validate:data`.
- Dữ liệu nét chữ: `hanzi-writer-data`.
- Raw data nằm ở `data/raw/`; dữ liệu đã dịch ở `data/generated/`; bundle ứng dụng tạo bằng `npx tsx scripts/build-data.ts` ra `src/data/hsk-generated.json`.
- Đây là bộ học nền tảng, không phải đề thi HSK chính thức. Mode thi thử chỉ là luyện từ vựng.

## Cấu trúc

`src/engine/` SRS + store, `src/state/` LearnerContext, `src/data/` seed + generated, `src/pages/` routes, `.planning/sketches/` 15 sketch × 3 variants, `.planning/codebase/` map code.
