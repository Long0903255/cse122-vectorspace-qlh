# BẢNG PHÂN CÔNG THÀNH VIÊN NHÓM QLH – VECTORSPACE

## 1. Thông tin chung

- **Dự án:** VectorSpace – Hệ thống hỗ trợ giảng dạy và học tập môn Đại số tuyến tính (CSE122)
- **Tên nhóm:** `qlh`
- **Repository duy nhất:** `https://github.com/Long0903255/cse122-vectorspace-qlh.git`

| Thành viên | Họ và tên | Vai trò chính | Nhánh Mốc 2 (Rebuild) | Nhánh Mốc 3 / Tích hợp |
|---|---|---|---|---|
| **SV1** | Nguyễn Thành Long (Nhóm trưởng) | Khách, Sinh viên, CSS chung, Responsive, Điều phối nhóm | `feature/rebuild-ui-guest-student` | Theo điều phối nhóm |
| **SV2** | Lương Hữu Huy | Giảng viên, JavaScript, Data, Mock API, AI logic, Review PR | Nhánh rebuild Giảng viên (`feature/ui-teacher` / rebuild) | Theo điều phối nhóm |
| **SV3** | Tạ Phùng Phú Quang | Quản trị viên, Tài liệu, Tích hợp, QA, Phát hành (Release) | `feature/rebuild-ui-admin` | `feature/admin-logic`, `feature/integrate-qa-release` |

## 2. Phân công chi tiết theo trách nhiệm

### SV1 – Nguyễn Thành Long (Nhóm trưởng)
- **Màn hình:** Toàn bộ luồng **Khách** (`index.html`, `pages/guest/`) và **Sinh viên** (`pages/student/`).
- **Trách nhiệm kỹ thuật:**
  - Xây dựng CSS Design System dùng chung (`css/style.css`) và Responsive dùng chung (`css/responsive.css`) đồng bộ Figma.
  - Quản lý điều phối cấu trúc chung, thống nhất baseline nhánh `dev` và quy chuẩn tích hợp.

### SV2 – Lương Hữu Huy
- **Màn hình:** Toàn bộ luồng **Giảng viên** (`pages/teacher/`).
- **Trách nhiệm kỹ thuật:**
  - Xây dựng tầng JavaScript lõi (`js/api.js`, `js/main.js`, `js/modules.js`, `js/modules/`), CSS riêng cho Giảng viên (`css/teacher.css`).
  - Thiết kế dữ liệu mẫu & Mock API (`db.json`, `assets/data/`) và công bố API contract cho Mốc 3.
  - Xây dựng logic AI mini-chat (hỏi đáp mẫu nội bộ, không lưu API Key).
  - Review Pull Request về mặt kỹ thuật cho nhóm.

### SV3 – Tạ Phùng Phú Quang
- **Màn hình:** Toàn bộ luồng **Quản trị viên** (`pages/admin/`) và CSS riêng cho Admin (`css/admin.css`).
- **Trách nhiệm kỹ thuật:**
  - Quản lý tài liệu dự án (`docs/`, `design/figma-link.txt`, `README.md`).
  - Kiểm tra tính nhất quán giao diện, điều hướng 4 vai trò và kiểm thử chất lượng (`qa-moc2.md`, `qa-moc3.md`, `qa-midcheck-08-01.md`, `qa-report.md`, `ai-usage-report.md`).
  - Chuẩn bị quy trình phát hành `dev → main` và kiểm tra GitHub Pages khi cả SV1 và SV2 đồng ý.

## 3. Bảng phân công 15 màn hình chính

| STT | Tên màn hình | Đường dẫn | Chức năng chính | Người phụ trách |
|---:|---|---|---|---|
| 1 | Trang chủ | `index.html` | Giới thiệu khóa học & minh họa vector công khai | SV1 |
| 2 | Trang khóa học | `pages/guest/courses.html` | Xem danh sách 13 bài giảng & đăng ký | SV1 |
| 3 | Gallery Vector | `pages/guest/vector-visual.html` | Duyệt minh họa không gian vector 2D/3D | SV1 |
| 4 | Học bài | `pages/student/lesson-view.html` | Xem bài giảng 7 phần kèm mô phỏng vector & AI Tutor | SV1 |
| 5 | Làm bài tập | `pages/student/matrix-practice.html` | Làm bài tập ma trận & trắc nghiệm có lời giải từng bước | SV1 |
| 6 | Làm đề kiểm tra | `pages/student/exam-taking.html` | Làm đề kiểm tra tự luận (ẩn AI mini-chat) | SV1 |
| 7 | Bảng điểm của tôi | `pages/student/my-progress.html` | Xem điểm, lịch sử và tiến độ học tập | SV1 |
| 8 | Flashcard | `pages/student/flashcards.html` | Ôn tập nhanh khái niệm Đại số tuyến tính | SV1 |
| 9 | Soạn bài giảng | `pages/teacher/lesson-editor.html` | Soạn bài giảng có mô phỏng | SV2 |
| 10 | Quản lý bài tập & đề | `pages/teacher/assignment-manager.html` | Quản lý bài tập PDF và đề kiểm tra | SV2 |
| 11 | Chấm bài | `pages/teacher/grading.html` | Chấm bài tự luận ảnh và gửi nhận xét | SV2 |
| 12 | Thống kê lớp học | `pages/teacher/class-stats.html` | Xem biểu đồ điểm và độ khó câu hỏi | SV2 |
| 13 | Quản lý tài khoản | `pages/admin/admin-users.html` | Duyệt/tạo/sửa tài khoản (có lý do), lớp chuẩn & phân quyền | SV3 |
| 14 | Quản lý khóa học | `pages/admin/admin-courses.html` | Tạo khóa, sắp xếp chương, theo dõi học liệu & 3D | SV3 |
| 15 | Bảng điều khiển Admin | `pages/admin/admin-dashboard.html` | Tổng quan thống kê, biểu đồ, hoạt động, thông báo & cấu hình hệ thống | SV3 |

## 4. Quy tắc phối hợp & sở hữu mã nguồn

- **Không xâm phạm phạm vi:** Mỗi thành viên chỉ chỉnh sửa file trong thư mục được phân công. Khi phát hiện lỗi ở phần việc thành viên khác, ghi nhận lỗi cụ thể và giao đúng người phụ trách.
- **Quy trình Git trung thực:** Không làm việc trực tiếp trên `main`, không tạo lịch sử Git giả, không giả lập timestamp commit, không `push --force`.
- **Yêu cầu bắt buộc của mỗi thành viên:** Đóng góp đầy đủ HTML + CSS + JavaScript + lịch sử Git minh bạch + video OBS giải trình + khả năng tự tái lập ("làm lại được").
