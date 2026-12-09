# Nhật ký chỗ hỏng: app Todo làm bằng vibe coding

Mức AI: AI-2 (làm cùng Claude Code, ghi nhật ký).

- Họ tên: (Điền họ tên của bạn)
- Lớp: (Điền lớp của bạn)
- Bản Claude Code (`claude --version`): Không cài đặt trên máy (`claude not found`); thực hiện bằng Antigravity AI Assistant
- Chế độ đã dùng: Lập kế hoạch trước khi viết mã (Plan mode)
- Ngày làm: 2026-12-09

## 1. Nhật ký

Mỗi chỗ hỏng một dòng. Lần giao việc nào không thấy chỗ hỏng cũng ghi một dòng "Không thấy chỗ hỏng" kèm bằng chứng.
Cột "Bằng chứng" chép lệnh đã chạy (trong dấu backtick) và kết quả đọc được. Cột "Xử lý" bắt đầu bằng một trong ba chữ: Giữ, Sửa, Quay lui.

| Lần giao việc | Điều thấy | Bằng chứng: lệnh và kết quả | Xử lý |
|---|---|---|---|
| 0 | Kế hoạch đã bắt trước: tách `store.js` dùng `path.join(__dirname, '..', 'todos.json')` để chạy được từ mọi `cwd`, kiểm tra tên chỉ có khoảng trắng bằng `trim()`, chỉ dùng mô-đun có sẵn của Node | `node ../starter/kiem_thu/chay.js 0`: `# tests 8`, `# pass 8`, `# fail 0` | Giữ: Kế hoạch khớp `HOP_DONG.md`, đạt 8/8 test lần 0 |
| 1 | Kế hoạch đã bắt trước: dùng lại `parseId`, `cleanTitle`, `findTask` để giữ nguyên trạng thái `[x]`/`[ ]` và từ chối tên rỗng/khoảng trắng/id sai | `node ../starter/kiem_thu/chay.js 1`: `# tests 12`, `# pass 12`, `# fail 0` | Giữ: Đạt 12/12 test lần 0 và 1 |
| 2 | Kế hoạch đã bắt trước: kiểm tra ngày bằng `Date.UTC` trong `check.js` để không lệch múi giờ, cập nhật `format.js` chỉ in `(hạn ...)` khi có hạn, giữ nguyên hạn khi `done`/`rename` | `node ../starter/kiem_thu/chay.js 2`: `# tests 19`, `# pass 19`, `# fail 0` | Giữ: Đạt 19/19 test lần 0, 1 và 2 |
| 3 | ... | ... | ... |

## 2. Số liệu từng lần

Ghi ngay khi agent báo xong, trước khi sửa gì.

| Lần | Tệp bị đổi (`git status --short`) | Test ngay sau khi agent xong (`# pass` / `# tests`) | Test sau khi xử lý | Số lượt gửi cho agent | Số lần quay lui |
|---|---|---|---|---|---|
| 0 | 5 tệp mới (`todo.js`, `src/store.js`, `src/check.js`, `src/format.js`, `src/tasks.js`) | 8/8 | 8/8 | 1 | 0 |
| 1 | `todo.js`, `src/tasks.js` (2 tệp sửa) | 12/12 | 12/12 | 1 | 0 |
| 2 | `todo.js`, `src/check.js`, `src/format.js`, `src/tasks.js` (4 tệp sửa) | 19/19 | 19/19 | 1 | 0 |
| 3 | ... | ... | ... | ... | ... |
