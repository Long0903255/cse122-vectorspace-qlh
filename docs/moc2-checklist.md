# VectorSpace – Checklist kiểm tra Mốc 2 (Chu kỳ làm lại)

## Phạm vi kiểm tra theo cấu trúc hiện tại

- Cấu trúc chuẩn đặt giao diện trong `pages/guest/`, `pages/student/`, `pages/teacher/`, `pages/admin/` và CSS trong `css/style.css`, `css/responsive.css`, `css/admin.css`.
- Không sử dụng inline `style="..."` hoặc thẻ `<style>` trong HTML.
- Mỗi trang được kiểm thử thực tế ở `375px`, `768px`, `1280px`, `1440px` trước khi đánh dấu `[x]`.

## 1. Tài liệu & Quản trị viên (SV3 – `feature/rebuild-ui-admin`)

- [x] Chuẩn hóa [docs/screen-list.md](screen-list.md) theo 15 màn hình chính và đối chiếu Figma.
- [x] Chuẩn hóa [docs/team-assignment.md](team-assignment.md) giữ nguyên trách nhiệm 3 thành viên.
- [x] Hoàn thiện đặc tả [docs/ai-chat-spec.md](ai-chat-spec.md) (bắt buộc ẩn trên `exam-taking.html`, `403.html`, `404.html`).
- [x] Cập nhật [README.md](../README.md) đúng hiện trạng dự án.
- [x] Kiểm thử trình duyệt `pages/admin/admin-dashboard.html` (cả `Tổng quan` và `?muc=he-thong`) ở 4 kích thước (`e105a20`).
- [x] Kiểm thử trình duyệt `pages/admin/admin-users.html` (cả `Tài khoản`, `?muc=lop-hoc`, `?muc=phan-quyen`) ở 4 kích thước (`876e655`).
- [x] Kiểm thử trình duyệt `pages/admin/admin-courses.html` (cột `Người phụ trách`, tìm kiếm, lọc, tạo/sửa) ở 4 kích thước (`ddb9652`).
- [x] Xác nhận `0` lỗi Console, `0` inline `style=`, đủ 4 trạng thái `loading`/`empty`/`success`/`error`.

## 2. Khách & Sinh viên (SV1 – `feature/rebuild-ui-guest-student`)

- [x] Rà soát `css/style.css` và `css/responsive.css` trên `origin/feature/rebuild-ui-guest-student` (`4fb89b5`).
- [ ] Kiểm thử trình duyệt `index.html`, `pages/guest/courses.html`, `pages/guest/vector-visual.html` sau khi SV1 hoàn thiện trên nhánh rebuild.
- [ ] Kiểm thử trình duyệt `pages/student/lesson-view.html`, `matrix-practice.html`, `exam-taking.html`, `my-progress.html`, `flashcards.html`.
- [ ] Xác nhận ẩn hoàn toàn AI mini-chat tại `exam-taking.html`, `403.html`, `404.html`.

## 3. Giảng viên (SV2 – nhánh Giảng viên)

- [ ] Kiểm thử trình duyệt `pages/teacher/lesson-editor.html`, `assignment-manager.html`, `grading.html`, `class-stats.html`.
- [ ] Kiểm thử điều hướng tích hợp 4 vai trò trên nhánh `dev`.
- [ ] Ghi hình OBS giải trình từng thành viên.
