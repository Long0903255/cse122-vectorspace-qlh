# BÁO CÁO SỬ DỤNG AI – DỰ ÁN VECTORSPACE (NHÓM QLH)

> Ghi nhận trung thực việc sử dụng công cụ AI trong chu kỳ khôi phục và làm lại dự án từ ngày 31/12/2026. Phân biệt rõ phần hỗ trợ tạo mã/tài liệu với quá trình kiểm thử thực tế trên trình duyệt và chỉnh sửa bởi sinh viên.

## 1. Nguyên tắc sử dụng AI

1. **Trung thực lịch sử Git:** Không tạo lịch sử Git giả, không giả lập timestamp commit, không dùng lệnh chờ (`Start-Sleep`) để giãn thời gian commit, không gộp commit vô nghĩa.
2. **Kiểm chứng thực tế:** Mọi trang giao diện phải được kiểm thử thực tế trên trình duyệt ở `375px`, `768px`, `1280px`, `1440px` trước khi đánh dấu đạt và chuyển sang trang tiếp theo.
3. **An toàn thông tin:** Không đưa API Key, mật khẩu hoặc bí mật vào mã nguồn hay repository.

## 2. Nhật ký sử dụng AI – Mốc 2 (Chu kỳ làm lại, 31/12/2026)

| Thành viên | Khung giờ thực tế (`+07:00`) | Hạng mục hỗ trợ bởi AI | Kiểm chứng & chỉnh sửa thực tế | Commit |
|---|---|---|---|---|
| **SV3 – Tạ Phùng Phú Quang** | `03:08:53` → `03:11:25` | Khôi phục an toàn (`backup/sv3-before-rebuild-20261231`), đối chiếu lại 32 frame Figma và chuẩn hóa `screen-list.md`, `team-assignment.md`, `ai-chat-spec.md`, `README.md` | Mở kiểm tra trực tiếp file Figma và lịch sử Git nhánh `dev`, `feature/rebuild-ui-guest-student`, `feature/ui-teacher`; giữ nguyên phân công 15 màn hình chính và ghi chú rõ giới hạn chưa triển khai GitHub Pages. | `ea0e755`, `9b6cc57`, `0487719`, `0b1c011` |
| **SV3 – Tạ Phùng Phú Quang** | `03:13:49` → `03:17:14` | Dựng `pages/admin/admin-dashboard.html` (kèm biểu đồ hoạt động 7 ngày, khu vực thông báo, `?muc=he-thong`), `css/admin.css` kế thừa token SV1 và `pages/admin/admin-ui.js` | Chạy kiểm thử thực tế trên máy chủ cục bộ `127.0.0.1:5514` ở 4 độ rộng; phát hiện lỗi tràn ngang ở `375×812` do `grid-template-columns: 1fr` thiếu `minmax(0, 1fr)` và `min-width: 0` trên `.admin-card`; tự sửa CSS và chạy kiểm thử lại xác nhận `0px` tràn ngang trước khi commit. | `e105a20` |
| **SV3 – Tạ Phùng Phú Quang** | `03:17:14` → `03:19:54` | Dựng `pages/admin/admin-users.html` (3 góc nhìn `Tài khoản`, `?muc=lop-hoc`, `?muc=phan-quyen`, modal bắt buộc lý do) | Kiểm thử thực tế tìm kiếm, lọc vai trò/trạng thái, kiểm tra chặn lưu khi thiếu lý do `<8` ký tự, thêm tài khoản/lớp mới, menu di động 6 mục và cuộn bảng độc lập ở `375px` trước khi commit. | `876e655` |
| **SV3 – Tạ Phùng Phú Quang** | `03:19:54` → `03:21:19` | Dựng `pages/admin/admin-courses.html` (đối chiếu Frame 19a, bổ sung cột & bộ lọc `Người phụ trách`, modal tạo/sửa khóa học) | Kiểm thử thực tế lọc theo người phụ trách/trạng thái, tạo mới `VS-LA05`, chỉnh sửa tại chỗ và kiểm tra `0px` tràn ngang trên cả 4 kích thước trước khi commit. | `ddb9652` |
| **SV3 – Tạ Phùng Phú Quang** | `03:21:21` → `03:22:05` | Lập báo cáo QA Mốc 2 (`docs/qa-moc2.md`) và cập nhật checklist (`docs/moc2-checklist.md`) | Rà soát thực tế commit mới nhất của SV1 (`4fb89b5` trên `origin/feature/rebuild-ui-guest-student`) và SV2 (`c9523a3`), ghi nhận trung thực hạng mục đã đạt và các điểm đang chờ phối hợp. | `991be5c` |

## 3. Ghi chú cập nhật tiếp theo

- Các giai đoạn Mốc 3 (`01/01–02/01/2027`), QA tích hợp giữa kỳ (`03/01–08/01/2027`) và Phát hành (`13/01/2027`) sẽ được bổ sung sau khi thực sự triển khai và kiểm thử.
