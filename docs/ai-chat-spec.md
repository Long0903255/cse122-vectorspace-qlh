# ĐẶC TẢ AI MINI-CHAT – VECTORSPACE AI TUTOR

> Đặc tả thống nhất giữa SV1 (UI/CSS/Responsive), SV2 (JavaScript/Dữ liệu mẫu/AI logic) và SV3 (Tích hợp/QA), đối chiếu frame `05b · Component — AI Tutor Chat Panel (4 chế độ & RAG)` và `00 · Design System & Components` trên Figma.

## 1. Nguyên tắc bảo mật & phạm vi dữ liệu

- **Không lưu thông tin bí mật:** Tuyệt đối không đặt API Key, access token hoặc thông tin xác thực trong mã nguồn HTML/CSS/JS, `db.json` hay bất kỳ file nào thuộc repository.
- **Cơ chế dữ liệu:** Hoạt động dựa trên bộ dữ liệu hỏi đáp mẫu cục bộ (`assets/data/` hoặc `db.json`) do SV2 xây dựng ở Mốc 3, không phụ thuộc gọi API trả phí khi triển khai trên GitHub Pages.
- **Thống nhất cấu hình:** Mọi tên selector, chế độ và danh sách trang ẩn/hiện phải khớp với cấu hình JavaScript dùng chung của SV2 để tránh xung đột khi tích hợp.

## 2. Quy định hiển thị theo trang (Bật / Ẩn)

### 2.1. Các trang được phép hiển thị
- **Khách:** `index.html`, `pages/guest/courses.html`, `pages/guest/vector-visual.html`.
- **Sinh viên:** `pages/student/lesson-view.html`, `pages/student/matrix-practice.html`, `pages/student/my-progress.html`, `pages/student/flashcards.html`.
- **Giảng viên:** `pages/teacher/lesson-editor.html`, `pages/teacher/assignment-manager.html`, `pages/teacher/grading.html`, `pages/teacher/class-stats.html`.
- **Quản trị viên:** `pages/admin/admin-dashboard.html`, `pages/admin/admin-users.html`, `pages/admin/admin-courses.html`.

### 2.2. Các trang BẮT BUỘC ẨN
- **`pages/student/exam-taking.html` (Làm đề kiểm tra):** Bắt buộc ẩn hoàn toàn để bảo đảm tính nghiêm túc khi làm bài và không che nút nộp bài/tải ảnh.
- **`403.html` (Không có quyền truy cập):** Bắt buộc ẩn.
- **`404.html` (Không tìm thấy trang):** Bắt buộc ẩn.

> **Cảnh báo kiểm thử Figma:** Các frame tĩnh `07 · exam-taking.html`, `26 · 403.html` và `27 · 404.html` trên Figma còn giữ biểu tượng AI nổi theo mẫu footer chung. Khi lập trình và review PR, **bắt buộc không nhúng hoặc phải ẩn hoàn toàn widget AI mini-chat trên 3 trang này**.

## 3. Vị trí, kích thước & Responsive

| Tiêu chí | Desktop (`1280px`, `1440px`) | Tablet (`768px`) & Mobile (`375px`) |
|---|---|---|
| **Vị trí nút nổi (FAB)** | Cố định góc dưới phải (`right: 20px; bottom: 20px; z-index: 90`) | Cố định góc dưới phải (`right: 14px; bottom: 14px; z-index: 90`) |
| **Kích thước nút nổi** | `52px × 52px`, hình tròn gradient `#254CC7 → #1A38A6`, icon robot `#FFFFFF` | `48px × 48px`, đủ vùng chạm cảm ứng |
| **Nhãn gợi ý (Tooltip pill)** | Nền `#101C34`, chữ trắng `AI Tutor · Kéo để di chuyển`, hiện khi hover/focus | **Ẩn hoàn toàn** để tránh che nội dung/nút |
| **Kích thước khung chat (Panel)** | Rộng `390px`, cao tối đa `min(74vh, 560px)`, mở phía trên nút (`bottom: 84px`) | Rộng `calc(100vw - 24px)`, bám hai mép `12px`, cao tối đa `min(72vh, 520px)` |
| **Chống che nút quan trọng** | Liên kết cuối footer dành khoảng trống phải `≥ 72px` so với FAB | Vùng nội dung chính và footer có khoảng đệm dưới `≥ 80px` để cuộn tới đáy không bị FAB che |

## 4. Thành phần giao diện & cách hoạt động

Đối chiếu frame `05b` trên Figma:
1. **Header:** Icon robot, tiêu đề `VectorSpace AI Tutor`, dòng trạng thái nguồn dữ liệu mẫu, nút đóng (`✕`) và làm mới (`↺`).
2. **Thanh ngữ cảnh:** Hiển thị trang hoặc chương đang xem (ví dụ: `Ngữ cảnh: Chương 01 · Véc tơ và Ma trận · Phần C`).
3. **4 chế độ trả lời:**
   - `Gợi mở tư duy`: Gợi ý định hướng từng bước, không đưa đáp án cuối ngay.
   - `Hỏi đáp`: Trả lời ngắn gọn khái niệm, định lý, công thức.
   - `Dễ hiểu`: Giải thích trực quan hình học 2D/3D kèm ví dụ dễ hình dung.
   - `Luyện tập`: Gợi ý bài tự luyện ngắn tương ứng chủ đề.
4. **Khối nguồn tham chiếu (RAG citation):** Hiển thị tên chương/mục giáo trình liên quan ngay dưới câu trả lời.
5. **Gợi ý câu hỏi nhanh & Ô nhập liệu:** Cho phép chọn câu hỏi gợi ý sẵn hoặc nhập câu hỏi và nhấn `Enter` / `Gửi`. Hỗ trợ đóng panel bằng phím `Esc`.

## 5. Cách đọc dữ liệu hỏi đáp mẫu (Mock Data)

- Nguồn dữ liệu nằm tại tệp JSON do SV2 quản lý (`db.json` hoặc `assets/data/ai-qa.json`).
- Cấu trúc mỗi mục gợi ý:
  - `id`: Mã định danh mục hỏi đáp.
  - `context`: Phạm vi chương/vai trò (`chapter-01`, `admin`, `general`...).
  - `keywords`: Danh sách từ khóa tiếng Việt (ưu tiên chuẩn hóa chữ thường/không dấu khi đối khớp).
  - `answers`: Phản hồi tương ứng 4 chế độ (`socratic`, `qa`, `simple`, `practice`).
  - `sources`: Mảng nguồn trích dẫn hiển thị trong khối `Nguồn tham chiếu`.
- **Cơ chế dự phòng (Fallback):** Nếu câu hỏi chưa khớp từ khóa có sẵn, hệ thống trả lời gợi ý các chủ đề gần nhất trong chương hiện tại kèm hướng dẫn mở trang Bài giảng hoặc Phòng Lab 3D.

## 6. Bốn trạng thái giao diện bắt buộc

- **Loading (`data-state="loading"`):** Khi người dùng gửi câu hỏi, tạm khóa nút `Gửi`, hiển thị trạng thái đang tra cứu học liệu (`aria-busy="true"`).
- **Empty (`data-state="empty"`):** Khi mới mở khung chat hoặc sau khi làm mới, hiển thị lời chào theo ngữ cảnh và các nút câu hỏi gợi ý nhanh.
- **Success (`data-state="success"`):** Hiển thị câu trả lời định dạng rõ ràng kèm nhãn chế độ và khối `Nguồn tham chiếu`, tự cuộn xuống cuối khung chat.
- **Error (`data-state="error"`):** Khi không tải được tệp JSON mẫu hoặc câu hỏi rỗng, hiển thị thông báo lỗi nền `#FFF0F2` chữ `#A92F45` kèm nút `Thử lại`, tuyệt đối không làm vỡ giao diện hay phát sinh lỗi đỏ Console.

## 7. Giới hạn của hệ thống AI Mock

- Không thực hiện suy luận tự do ngoài kho dữ liệu hỏi đáp mẫu đã biên soạn trong dự án.
- Không lưu lịch sử hội thoại lên máy chủ bên ngoài (chỉ lưu tạm trong phiên trình duyệt nếu cần).
- Ở **Mốc 2 (UI tĩnh)**, widget chỉ phục vụ kiểm thử bố cục, vị trí, responsive và xem trước tương tác đóng/mở; logic tra cứu dữ liệu thực tế từ JSON sẽ được kết nối đồng bộ với module của SV2 ở **Mốc 3**.
