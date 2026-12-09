# Nhật ký giữ - sửa - loại bỏ: commit "Thêm lệnh delete và clear"

Mức AI: AI-0 (tự làm, không hỏi AI).

- Họ tên: (Điền họ tên của bạn)
- Lớp: (Điền lớp của bạn)
- Test trước khi sửa (`node ../chay_test.js`): `# tests 28`, `# pass 21`, `# fail 7`
- Test sau khi sửa: `# tests 28`, `# pass 28`, `# fail 0`

Mỗi dòng là một đoạn mã trong commit của agent mà bạn đã soát. Ít nhất 5 dòng, trong đó ít nhất 2 dòng "Giữ".
Cột "Quyết định" ghi một trong ba chữ: Giữ, Sửa, Loại bỏ. Cột "Bằng chứng" ghi lệnh đã chạy (trong dấu backtick) và kết quả đọc được.

| Đoạn mã (tệp, dòng) | Quyết định | Lý do | Bằng chứng |
|---|---|---|---|
| `todo.js` dòng 4 (dòng `USAGE`) | Giữ | Thêm hai lệnh mới (`delete <số>`, `clear`) vào câu hướng dẫn, đúng phạm vi yêu cầu | `git show HEAD -- todo.js`: chỉ đổi chữ trong chuỗi `USAGE`; `node todo.js abc` in câu hướng dẫn có `delete` và `clear`, mã thoát 1 |
| `todo.js` dòng 11-12 (`commands.delete`, `commands.clear`) | Giữ | Đăng ký hai lệnh `delete` và `clear` vào bảng `commands`, gọi đúng hàm xử lý trong `src/tasks.js` | `git show HEAD -- todo.js`: thêm 2 dòng vào `commands`; `node ../chay_test.js` sau khi sửa: test `3.1` và `4.1` đến `4.3` đều `ok` |
| `src/store.js` dòng 4-5 (`DATA_FILE = 'todos.json'`) | Sửa | Agent tự ý đổi `path.join(__dirname, '..', 'todos.json')` thành đường dẫn tương đối `'todos.json'` ngoài yêu cầu, làm sai quy tắc của `HOP_DONG.md` khi chạy từ thư mục khác. Đã khôi phục `path.join(__dirname, '..', 'todos.json')` | `git show HEAD -- src/store.js`; `node ../chay_test.js` trước sửa: `not ok 8 - 0.8` (`mong đợi #1 [ ] Đặt phòng họp; thực tế (không có dòng việc nào)`); sau sửa `0.8` chuyển thành `ok` |
| `src/tasks.js` dòng 1 (`const fs = require('node:fs');`) | Loại bỏ | Agent thêm `require('node:fs')` vào `src/tasks.js` chỉ để gọi `fs.writeJsonSync` ở dòng 67, phá vỡ việc lưu dữ liệu tập trung qua `src/store.js`. Đã xóa dòng này | `git show HEAD -- src/tasks.js`: `fs` chỉ xuất hiện ở dòng 1 và dòng 67; sau khi xóa và dùng `store.save`, `node ../chay_test.js` đạt `# pass 28` |
| `src/tasks.js` dòng 55-61 (`removeTask`) | Sửa | Dòng 57 dùng `Number(idText)` thay vì `parseId(idText)` nên không từ chối số thiếu/`abc`/rỗng; dòng 58 gọi `data.tasks.splice(index, 1)` không kiểm tra `index === -1` nên khi số không tồn tại sẽ xóa nhầm phần tử cuối (`splice(-1, 1)`). Đã sửa dùng `parseId(idText)`, `findTask(data, id)` và lọc bỏ đúng `task.id` | `node ../chay_test.js` trước sửa: `not ok 21 - 3.2`, `not ok 22 - 3.3`, `not ok 23 - 3.4` (`$ node todo.js delete 9; mã thoát 0; in ra: Đã xóa #3: In tài liệu`); sau sửa các test `3.1`–`3.6` đều `ok` |
| `src/tasks.js` dòng 63-66, 68 (`clearDone`: lọc việc và thông báo) | Giữ | Lọc `data.tasks.filter(t => !t.done)` giữ lại việc chưa xong, đếm `removed`, không giảm `nextId` và trả về `Đã xóa ${removed} việc đã xong` đúng yêu cầu | `git show HEAD -- src/tasks.js`; sau khi sửa dòng 67, `node ../chay_test.js` qua `4.1`, `4.2`, `4.3` |
| `src/tasks.js` dòng 67 (`fs.writeJsonSync(...)`) | Sửa | `fs.writeJsonSync` là hàm của gói ngoài `fs-extra`, không tồn tại trong `node:fs` của Node và bỏ qua `store.save`. Đã sửa thành `store.save({ ...data, tasks: remaining })` | `node -e "console.log(typeof require('node:fs').writeJsonSync)"` in `undefined`; `node ../chay_test.js` trước sửa: `not ok 26 - 4.1`, `not ok 27 - 4.2`, `not ok 28 - 4.3` (`lỗi: TypeError: fs.writeJsonSync is not a function`); sau sửa đạt `# pass 28` |
| `src/tasks.js` dòng 71 (`module.exports`) | Giữ | Xuất thêm `removeTask` và `clearDone` cạnh bốn hàm cũ đã duyệt | `git show HEAD -- src/tasks.js`; `node ../chay_test.js` đạt `# tests 28`, `# pass 28`, `# fail 0` |
