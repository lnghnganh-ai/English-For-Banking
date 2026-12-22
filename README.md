# English for Banking & Finance – Banking English Lab

Web ôn thi môn Tiếng Anh chuyên ngành Tài chính – Ngân hàng (AVTCNH).

## Chia sẻ / sử dụng
- **`english-for-banking.html`**: file duy nhất, chứa đủ nội dung. Tải về rồi mở bằng trình duyệt là dùng được, gửi file này cho bạn bè để chia sẻ.
- Bản online (GitHub Pages): https://lnghnganh-ai.github.io/English-For-Banking/
- Tiến độ học lưu trên trình duyệt của từng máy.

## Nội dung
- 234 thuật ngữ theo topic: thẻ ghi nhớ (ôn giãn cách), trắc nghiệm, danh sách tra cứu
- Trắc nghiệm A–D (293 câu: Review Topics, quiz của lớp, bộ theo topic, 4 bộ nâng cao)
- Xếp chữ cái (255 câu) và Sửa lỗi sai (38 câu)
- Sắp xếp câu (141 câu), Điền từ vào đoạn văn (12 đoạn), Reading True/False (8 bài), Matching responses (5 bộ)
- Thi thử 80 phút chấm điểm tự động, Sổ lỗi

## Cấu trúc mã nguồn
| File | Vai trò |
|---|---|
| `site/data.js` | Toàn bộ nội dung: từ vựng, câu sắp xếp, đoạn văn, bài đọc, matching, mẹo |
| `site/vi.js` | Bản dịch tiếng Việt hiện dưới kết quả, mỗi khối `## khóa` có các dòng theo đúng thứ tự câu trong data.js (thêm câu mới thì thêm dòng dịch tương ứng) |
| `site/app.js` | Giao diện và logic |
| `site/index.html` | Khung trang và CSS |
| `build.js` | Gộp 3 file trên thành `english-for-banking.html` |

## Cập nhật
1. Sửa file trong `site/` (thêm từ, câu… vào `site/data.js`).
2. Chạy `node build.js` để tạo lại `english-for-banking.html`.
3. Commit và push.
