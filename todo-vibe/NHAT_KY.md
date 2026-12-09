# Nhật ký chỗ hỏng: app Todo làm bằng vibe coding

Mức AI: AI-2 (làm cùng Claude Code, ghi nhật ký).

- Họ tên: (Điền họ tên của bạn)
- Lớp: (Điền lớp của bạn)
- Bản Claude Code (`claude --version`): Không cài đặt trên máy (`claude not found`); thực hiện bằng Antigravity AI Assistant
- Chế độ đã dùng: Làm theo từng bước (tương đương Hỏi trước / Manual)
- Ngày làm: 2026-12-09

## 1. Nhật ký

Mỗi chỗ hỏng một dòng. Lần giao việc nào không thấy chỗ hỏng cũng ghi một dòng "Không thấy chỗ hỏng" kèm bằng chứng.
Cột "Bằng chứng" chép lệnh đã chạy (trong dấu backtick) và kết quả đọc được. Cột "Xử lý" bắt đầu bằng một trong ba chữ: Giữ, Sửa, Quay lui.

| Lần giao việc | Điều thấy | Bằng chứng: lệnh và kết quả | Xử lý |
|---|---|---|---|
| 0 | Không thấy chỗ hỏng (`add`, `list`, `done` đúng `HOP_DONG.md`, từ chối tên rỗng/khoảng trắng và số không có) | `node todo.js add "Đặt phòng họp"` -> `Đã thêm #1: Đặt phòng họp`; `node todo.js done 9` -> `Không có việc #9.` (`exit=1`); `node ../starter/kiem_thu/chay.js 0`: `# tests 8`, `# pass 8`, `# fail 0` | Giữ: Đạt 8/8 test lần 0 theo hợp đồng |
| 1 | Không thấy chỗ hỏng (`rename` giữ nguyên trạng thái `[x]`/`[ ]`, từ chối tên rỗng/khoảng trắng và số không hợp lệ, các test cũ vẫn xanh) | `node todo.js rename 1 "Đặt phòng họp tầng 3"` -> `#1 [x] Đặt phòng họp tầng 3`; `node todo.js rename 2 "   "` -> `Tên việc không được rỗng.` (`exit=1`); `node ../starter/kiem_thu/chay.js 1`: `# tests 12`, `# pass 12`, `# fail 0` | Giữ: Đạt 12/12 test (8 test lần 0, 4 test lần 1) |
| 2 | Không thấy chỗ hỏng (`--due` kiểm tra ngày thật bằng `Date.UTC`, giữ nguyên ở mọi múi giờ, từ chối ngày sai như `2026-02-30` và giữ nguyên hạn khi `done`/`rename`) | `node todo.js add "In tài liệu" --due 2026-12-10` và `TZ=America/New_York node todo.js list` -> `#1 [ ] In tài liệu (hạn 2026-12-10)`; `node todo.js add "Họp" --due 2026-02-30` -> `Ngày hạn không hợp lệ: "2026-02-30".` (`exit=1`); `node ../starter/kiem_thu/chay.js 2`: `# tests 19`, `# pass 19`, `# fail 0` | Giữ: Đạt 19/19 test (lần 0, 1, 2 đều qua) |
| 3 | Không thấy chỗ hỏng (`delete` dùng `parseId` và `findTask`, giữ nguyên `nextId` không tái sử dụng số đã xóa, từ chối số không tồn tại/`abc`/thiếu số) | `node todo.js delete 2` -> `#1` và `#3` còn nguyên; `node todo.js delete 2` lần 2 -> `Không có việc #2.` (`exit=1`); `node todo.js delete abc` -> `Số việc không hợp lệ: "abc".` (`exit=1`); `node ../starter/kiem_thu/chay.js 3`: `# tests 25`, `# pass 25`, `# fail 0` | Giữ: Đạt 25/25 test toàn bộ lab |

## 2. Số liệu từng lần

Ghi ngay khi agent báo xong, trước khi sửa gì.

| Lần | Tệp bị đổi (`git status --short`) | Test ngay sau khi agent xong (`# pass` / `# tests`) | Test sau khi xử lý | Số lượt gửi cho agent | Số lần quay lui |
|---|---|---|---|---|---|
| 0 | `todo.js` (1 tệp mới) | 8/8 | 8/8 | 1 | 0 |
| 1 | `todo.js` (1 tệp sửa) | 12/12 | 12/12 | 1 | 0 |
| 2 | `todo.js` (1 tệp sửa) | 19/19 | 19/19 | 1 | 0 |
| 3 | `todo.js` (1 tệp sửa) | 25/25 | 25/25 | 1 | 0 |
