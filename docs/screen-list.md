# BẢNG KIỂM KÊ MÀN HÌNH – VECTORSPACE

> Đối chiếu trực tiếp thiết kế Figma `VectorSpace – Website UI Design (All Pages)` (xem [design/figma-link.txt](../design/figma-link.txt)) và danh sách 15 màn hình phân công chính thức của nhóm `qlh`.

## 1. Danh mục 15 màn hình chính theo phân công nhóm

| STT | Vai trò | Mục tiêu | Nhiệm vụ chính | Tên màn hình | Đường dẫn tệp HTML | CRUD | Người phụ trách |
|---:|---|---|---|---|---|---|---|
| 1 | Khách | Giới thiệu khóa học | Xem tổng quan môn học, bài giảng nổi bật và minh họa vector | Trang chủ | `index.html` | R | SV1 |
| 2 | Khách | Thông tin khóa học | Xem danh sách 13 bài giảng Đại số tuyến tính và đăng ký | Trang khóa học | `pages/guest/courses.html` | R/C | SV1 |
| 3 | Khách | Xem học liệu mẫu | Duyệt và tương tác minh họa không gian vector 2D/3D | Gallery Vector (Phòng Lab 3D) | `pages/guest/vector-visual.html` | R | SV1 |
| 4 | Sinh viên | Học trực quan | Xem bài giảng tư duy 7 phần (A–G), mô phỏng và AI Tutor | Học bài | `pages/student/lesson-view.html` | R | SV1 |
| 5 | Sinh viên | Luyện tập ma trận | Làm bài tập trắc nghiệm 130 câu & BTVN có lời giải từng bước | Làm bài tập | `pages/student/matrix-practice.html` | R/C/U | SV1 |
| 6 | Sinh viên | Kiểm tra kiến thức | Làm đề kiểm tra tự luận (tải đề PDF & nộp ảnh bài làm; ẩn AI chat) | Làm đề kiểm tra | `pages/student/exam-taking.html` | R/C | SV1 |
| 7 | Sinh viên | Theo dõi tiến độ | Xem điểm số, lịch sử, tiến độ học tập và chi tiết điểm từng bài | Bảng điểm của tôi | `pages/student/my-progress.html` | R | SV1 |
| 8 | Sinh viên | Ôn tập nhanh | Ôn tập khái niệm Đại số tuyến tính bằng thẻ ghi nhớ | Flashcard | `pages/student/flashcards.html` | R | SV1 |
| 9 | Giảng viên | Dựng học liệu | Soạn và chỉnh sửa 13 chương bài giảng kèm mô phỏng | Soạn bài giảng | `pages/teacher/lesson-editor.html` | C/R/U/D | SV2 |
| 10 | Giảng viên | Giao bài và đề | Tạo, sửa, xóa bài tập về nhà và đề kiểm tra PDF | Quản lý bài tập và đề | `pages/teacher/assignment-manager.html` | C/R/U/D | SV2 |
| 11 | Giảng viên | Chấm và phản hồi | Xem ảnh bài làm tự luận, nhập điểm và gửi nhận xét | Chấm bài | `pages/teacher/grading.html` | R/U | SV2 |
| 12 | Giảng viên | Thống kê lớp | Xem biểu đồ điểm, tiến độ sinh viên và độ khó câu hỏi | Thống kê lớp học | `pages/teacher/class-stats.html` | R | SV2 |
| 13 | Quản trị viên | Quản lý tài khoản | Tạo, duyệt, gán lớp, sửa/khóa tài khoản (bắt buộc ghi lý do), quản lý lớp chuẩn (`?muc=lop-hoc`) và ma trận phân quyền (`?muc=phan-quyen`) | Quản lý tài khoản | `pages/admin/admin-users.html` | C/R/U/D | SV3 |
| 14 | Quản trị viên | Quản lý khóa học | Quản trị cấu trúc bộ học liệu, sắp xếp chương, theo dõi mô hình 3D (chỉ đọc bài tập/điểm của Giảng viên) | Quản lý khóa học | `pages/admin/admin-courses.html` | C/R/U/D | SV3 |
| 15 | Quản trị viên | Cấu hình và báo cáo | Xem chỉ số tổng quan, biểu đồ thống kê, nhật ký hoạt động, thông báo và cấu hình hệ thống (`?muc=he-thong`) | Bảng điều khiển Admin | `pages/admin/admin-dashboard.html` | R/U | SV3 |

## 2. Đối chiếu bổ sung trên Figma (chưa mở rộng danh sách chính khi chưa thống nhất nhóm)

Khi đối chiếu trực tiếp file Figma (`3 trang, 32 frame`), có thêm các frame hỗ trợ sau:

- **Biến thể trên cùng tệp HTML (đã tích hợp vào 15 màn hình chính):**
  - `03b · lesson-view.html?mau=1` (bài giảng mẫu công khai của SV1).
  - `08b · Modal chi tiết điểm` (nằm trong `my-progress.html` của SV1).
  - `17 · admin-users.html?muc=lop-hoc` (Quản lý lớp học chuẩn – nằm trong `admin-users.html` của SV3).
  - `18 · admin-users.html?muc=phan-quyen` (Ma trận phân quyền 4 vai trò – nằm trong `admin-users.html` của SV3).
  - `19b · admin-dashboard.html?muc=he-thong` (Cấu hình hệ thống – nằm trong `admin-dashboard.html` của SV3).
- **Thành phần dùng chung:**
  - `00 · Design System & Components` (`css/style.css`, `css/responsive.css` – SV1).
  - `05b · Component — AI Tutor Chat Panel (4 chế độ & RAG)` (đặc tả tại [ai-chat-spec.md](ai-chat-spec.md)).
- **Màn hình xác thực, cá nhân & lỗi có trên Figma Page 01 (cần nhóm thống nhất lộ trình bổ sung ở Mốc 2–3):**
  - `20 · login.html`, `21 · register.html`, `22 · forgot-password.html`, `23 · profile.html`, `24 · settings.html`, `25 · notifications.html`, `26 · 403.html`, `27 · 404.html` (trong đó `403.html` và `404.html` bắt buộc ẩn AI mini-chat).

## 3. Các trạng thái giao diện bắt buộc

- **Đang tải (`loading`)**
- **Rỗng (`empty`)**
- **Thành công (`success`)**
- **Lỗi (`error`)**
- **Vô hiệu hóa (`disabled`)**
- **Đang chờ (`pending`)**
- **Bị từ chối (`rejected`)**
- **Hoàn thành (`completed`)**

## 4. Quy ước CRUD

- **C (Create):** Tạo mới dữ liệu.
- **R (Read):** Xem, tìm kiếm, lọc và thống kê dữ liệu.
- **U (Update):** Cập nhật thông tin, trạng thái, cấu hình.
- **D (Delete):** Xóa hoặc vô hiệu hóa dữ liệu.
