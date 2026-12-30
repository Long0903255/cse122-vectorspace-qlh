# VectorSpace – Hệ thống hỗ trợ giảng dạy và học tập Đại số tuyến tính

## 1. Giới thiệu dự án

**VectorSpace** là dự án đồ án môn học **CSE122** (nhóm `qlh`) xây dựng nền tảng web frontend đa vai trò hỗ trợ giảng dạy và học tập môn **Đại số tuyến tính** trực quan trong không gian 2D/3D. Dự án giúp sinh viên tiếp cận các khái niệm trừu tượng (vectơ, ma trận, khử Gauss, không gian con, ánh xạ tuyến tính) một cách sinh động, đồng thời cung cấp công cụ soạn học liệu/chấm bài cho giảng viên và bảng điều khiển quản trị cho quản trị viên.

## 2. Mục tiêu

- Thiết kế và triển khai đầy đủ giao diện cho **4 vai trò** theo bản vẽ Figma thống nhất: Khách, Sinh viên, Giảng viên và Quản trị viên.
- Bảo đảm khả năng hiển thị responsive ở các kích thước `375px`, `768px`, `1280px`, `1440px` và hỗ trợ đủ các trạng thái giao diện (`loading`, `empty`, `success`, `error`, `disabled`, `pending`, `rejected`, `completed`).
- Tích hợp dữ liệu mẫu qua Mock API (`db.json`) ở Mốc 3 và trợ lý **AI mini-chat** dựa trên dữ liệu hỏi đáp cục bộ (không lưu API Key trong repository).

## 3. Đối tượng sử dụng

- **Khách:** Xem giới thiệu khóa học, lộ trình 13 bài giảng và trải nghiệm phòng Lab 3D công khai.
- **Sinh viên:** Học bài giảng 7 phần, luyện tập ma trận, làm đề kiểm tra tự luận, xem tiến độ và ôn Flashcard.
- **Giảng viên:** Soạn bài giảng, quản lý bài tập & đề kiểm tra PDF, chấm bài tự luận ảnh và xem thống kê lớp học.
- **Quản trị viên:** Theo dõi tổng quan hệ thống, quản lý tài khoản (bắt buộc ghi lý do khi sửa/khóa), lớp học chuẩn, phân quyền 4 vai trò, cấu trúc khóa học và cấu hình hệ thống.

## 4. Công nghệ sử dụng

- **Frontend:** HTML5, CSS3 (Custom Properties, Flexbox, CSS Grid, Media Queries), JavaScript (ES6+).
- **Dữ liệu & Mock API (Mốc 3):** JSON (`db.json`, `assets/data/`).
- **Thiết kế & Quy trình:** Figma, Git / GitHub (`feature/rebuild-*` → `dev` → `main`), Live Server.

## 5. Thành viên & Phân công (Nhóm `qlh`)

| Thành viên | Họ và tên | Phạm vi phụ trách | Nhánh làm lại Mốc 2 |
|---|---|---|---|
| **SV1** | Nguyễn Thành Long (Nhóm trưởng) | Khách, Sinh viên, CSS chung (`css/style.css`), Responsive (`css/responsive.css`), Điều phối | `feature/rebuild-ui-guest-student` |
| **SV2** | Lương Hữu Huy | Giảng viên (`pages/teacher/`, `css/teacher.css`), JavaScript (`js/`), Dữ liệu & Mock API (`db.json`), AI logic, Review PR | Nhánh Giảng viên (`feature/ui-teacher` / rebuild) |
| **SV3** | Tạ Phùng Phú Quang | Quản trị viên (`pages/admin/`, `css/admin.css`), Tài liệu (`docs/`, `README.md`), Tích hợp, QA, Phát hành | `feature/rebuild-ui-admin` |

Chi tiết phân công tại [docs/team-assignment.md](docs/team-assignment.md).

## 6. Cấu trúc thư mục

```text
cse122-vectorspace-qlh/
├── index.html                    # Trang chủ (SV1)
├── db.json                       # Dữ liệu mẫu Mock API (SV2 - Mốc 3)
├── README.md                     # Tài liệu tổng quan dự án (SV3)
├── assets/
│   ├── data/                     # Dữ liệu mẫu học liệu & AI Q&A
│   ├── icons/                    # Biểu tượng tĩnh
│   └── images/                   # Hình ảnh minh họa
├── css/
│   ├── style.css                 # Design System dùng chung (SV1)
│   ├── responsive.css            # Responsive dùng chung (SV1)
│   └── admin.css                 # CSS riêng khu vực Quản trị viên (SV3)
├── design/
│   └── figma-link.txt            # Liên kết file thiết kế Figma
├── docs/
│   ├── project-proposal.md       # Đề xuất dự án
│   ├── screen-list.md            # Bảng kiểm kê màn hình
│   ├── team-assignment.md        # Bảng phân công thành viên
│   ├── ai-chat-spec.md           # Đặc tả AI mini-chat
│   ├── moc2-checklist.md         # Checklist kiểm tra Mốc 2
│   ├── qa-moc2.md                # Báo cáo QA Mốc 2
│   └── ai-usage-report.md        # Báo cáo sử dụng AI trung thực
├── js/
│   ├── api.js                    # Tầng gọi Mock API (SV2)
│   ├── main.js                   # Khởi tạo dùng chung (SV2)
│   ├── modules.js                # Điều phối module (SV2)
│   └── modules/                  # Các module nghiệp vụ (SV2)
└── pages/
    ├── guest/                    # Trang Khách (SV1)
    ├── student/                  # Trang Sinh viên (SV1)
    ├── teacher/                  # Trang Giảng viên (SV2)
    └── admin/                    # Trang Quản trị viên (SV3)
```

## 7. Hướng dẫn cài đặt & chạy bằng Live Server

1. Clone repository về máy:
   ```bash
   git clone https://github.com/Long0903255/cse122-vectorspace-qlh.git
   cd cse122-vectorspace-qlh
   ```
2. Chuyển sang nhánh cần kiểm tra (ví dụ nhánh làm lại của SV3):
   ```bash
   git checkout feature/rebuild-ui-admin
   ```
3. Mở thư mục dự án bằng **Visual Studio Code**, cài tiện ích **Live Server**.
4. Nhấp chuột phải vào tệp HTML cần mở (ví dụ `pages/admin/admin-dashboard.html`) → chọn **Open with Live Server**.
5. Không cần bước cài đặt gói `npm` hay biên dịch để xem giao diện Mốc 2.

## 8. Hướng dẫn kiểm tra (QA)

- Kiểm tra giao diện trên trình duyệt ở 4 kích thước màn hình: `375px`, `768px`, `1280px`, `1440px`.
- Xác nhận không có thanh cuộn ngang toàn trang; các bảng dữ liệu cuộn độc lập trong khung bảng.
- Mở DevTools → tab **Console** và **Network**, xác nhận không phát sinh lỗi đỏ hay lỗi tải CSS/JS (`404`).
- Kiểm tra tìm kiếm, lọc, modal nhập liệu, chuyển đổi chế độ Sáng/Tối và các trạng thái dữ liệu (`loading`, `empty`, `success`, `error`).

## 9. Thông tin AI mini-chat & Giới hạn hệ thống

- Đặc tả đầy đủ của **VectorSpace AI Tutor** nằm tại [docs/ai-chat-spec.md](docs/ai-chat-spec.md).
- AI mini-chat **bắt buộc bị ẩn** tại `exam-taking.html`, `403.html` và `404.html`.
- **Giới hạn hiện tại (Mốc 2 – Chu kỳ làm lại):**
  - Nhánh `feature/rebuild-ui-admin` tập trung hoàn thiện giao diện tĩnh, tài liệu và kiểm thử Mốc 2 cho khu vực Admin.
  - Dữ liệu thực tế từ `db.json` và API contract của SV2 chưa được tích hợp (sẽ triển khai ở Mốc 3 trên nhánh `feature/admin-logic`).
  - Website **chưa phát hành lên nhánh `main` và chưa triển khai GitHub Pages** (dự kiến phát hành ngày 13/01/2027 sau khi hoàn thành QA tích hợp và có sự đồng ý của cả 3 thành viên).

## 10. Liên kết dự án

- **GitHub Repository:** https://github.com/Long0903255/cse122-vectorspace-qlh
- **Thiết kế Figma:** [design/figma-link.txt](design/figma-link.txt)
- **Liên kết Demo (GitHub Pages):** *(Chưa triển khai)*
- **Tài liệu dự án:**
  - [Đề xuất dự án](docs/project-proposal.md)
  - [Bảng kiểm kê màn hình](docs/screen-list.md)
  - [Phân công thành viên](docs/team-assignment.md)
  - [Đặc tả AI mini-chat](docs/ai-chat-spec.md)
  - [Báo cáo QA Mốc 2](docs/qa-moc2.md)
  - [Báo cáo sử dụng AI](docs/ai-usage-report.md)
