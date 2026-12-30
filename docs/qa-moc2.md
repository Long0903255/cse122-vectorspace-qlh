# BÁO CÁO KIỂM THỬ MỐC 2 – VECTORSPACE (CHU KỲ LÀM LẠI)

- **Người thực hiện QA:** SV3 – Tạ Phùng Phú Quang
- **Thời điểm kiểm thử:** `2026-12-31 03:13:49 +07:00` → `2026-12-31 03:21:21 +07:00`
- **Nhánh & phiên bản kiểm thử:**
  - **SV3 (`feature/rebuild-ui-admin`):** `ea0e755`, `9b6cc57`, `0487719`, `0b1c011`, `e105a20`, `876e655`, `ddb9652` (khởi tạo từ baseline `dev` `c9523a3`; bản sao lưu lịch sử cũ tại `backup/sv3-before-rebuild-20261231` @ `3f49aab`)
  - **SV1 (`origin/feature/rebuild-ui-guest-student`):** `4fb89b5` (đã có `css/style.css`, `css/responsive.css`, `assets/icons/brand-mark.svg`; chưa có các trang HTML trên nhánh làm lại)
  - **SV1 (nhánh cũ `origin/feature/ui-guest-student`):** `5b3cbad` (tham khảo đối chiếu lỗi tránh lặp lại khi rebuild)
  - **SV2 (`origin/feature/ui-teacher`):** `c9523a3` (chưa có nhánh làm lại hoặc commit mới tính đến `03:21 +07:00`)
  - **`origin/dev`:** `c9523a3`

---

## 1. Phạm vi & các bước kiểm thử thực tế (Khu vực Quản trị viên – SV3)

Mỗi trang Admin được phục vụ trực tiếp trên máy chủ cục bộ `http://127.0.0.1:5514/` và kiểm thử trên trình duyệt theo từng trang riêng biệt trước khi commit và chuyển sang trang kế tiếp:

1. Kiểm tra HTTP status (`200`), Console (`0` lỗi đỏ), và tài nguyên mạng (`0` lỗi `404`/`>=400`).
2. Kiểm tra Responsive tại 4 kích thước chuẩn: `1440×900`, `1280×800`, `768×1024`, `375×812` (đo tràn ngang toàn trang và khả năng cuộn ngang độc lập của `.admin-table-scroll`).
3. Kiểm tra độ tương phản nút chính/icon AI FAB, chế độ Sáng/Tối (`html[data-theme]`), menu di động (`375×812`), tìm kiếm/lọc, modal ràng buộc nhập liệu và 4 trạng thái dữ liệu (`loading`, `empty`, `success`, `error`).
4. Đối chiếu trực tiếp từng màn hình với 6 frame Admin trên Figma (`15`, `16`, `17`, `18`, `19a`, `19b`).

---

## 2. Kết quả kiểm thử từng trang Admin (`feature/rebuild-ui-admin`)

| Trang / Góc nhìn | Commit | Console / Network | Responsive (`375`/`768`/`1280`/`1440`) | Chức năng & Trạng thái đã kiểm thử | Kết quả |
|---|---|---|---|---|---|
| `pages/admin/admin-dashboard.html` (`Tổng quan` – Frame 15) | `e105a20` | `0` lỗi / `HTTP 200` | **ĐẠT** (`0px` tràn ngang cả 4 mức; bảng `640px` cuộn độc lập trong khung `302.86px` ở `375px`; `#notificationsArea` gọn `336.38px`) | 4 thẻ KPI (người dùng, lớp chuẩn, khóa học, hoạt động 7 ngày), thống kê vai trò, biểu đồ cột 7 ngày, khu vực thông báo, lọc/tìm kiếm nhật ký, 4 chip trạng thái QA, đổi Sáng/Tối, mở/đóng AI Tutor | **PASS** *(sau khi sửa lỗi tràn ngang 375px)* |
| `pages/admin/admin-dashboard.html?muc=he-thong` (`Hệ thống` – Frame 19b) | `e105a20` | `0` lỗi / `HTTP 200` | **ĐẠT** (`0px` tràn ngang cả 4 mức) | Bỏ trống tên nền tảng hiện trạng thái `error`; nhập tên hợp lệ lưu thành công (`success`) | **PASS** |
| `pages/admin/admin-users.html` (`Tài khoản` – Frame 16) | `876e655` | `0` lỗi / `HTTP 200` | **ĐẠT** (`0px` tràn ngang cả 4 mức; bảng `774.10px` cuộn độc lập trong `302.86px` ở `375px`; kính lúp căn giữa ô `40px`; menu hamburger 6 mục 2×3) | Tìm kiếm (`Bảo` → 1, không khớp → `empty`), lọc vai trò (`Giảng viên` → 2), lọc trạng thái (`Chờ duyệt` → 1), modal `Duyệt · Sửa (Có lý do)` chặn lưu khi thiếu lý do `<8` ký tự và lưu thành công khi đủ lý do, modal `+ Tạo tài khoản` tạo dòng mới `5 → 6` | **PASS** |
| `pages/admin/admin-users.html?muc=lop-hoc` (`Lớp học` – Frame 17) | `876e655` | `0` lỗi / `HTTP 200` | **ĐẠT** (`0px` tràn ngang cả 4 mức; bảng `640px` cuộn độc lập ở `375px`) | Tab `Lớp học` active, hiển thị 3 lớp chuẩn (`K66-AI1`, `K66-CNTT2`, `K66-KHDL1`), modal `+ Thêm lớp học chuẩn` tạo `K66-AI2` (`3 → 4`) | **PASS** |
| `pages/admin/admin-users.html?muc=phan-quyen` (`Phân quyền` – Frame 18) | `876e655` | `0` lỗi / `HTTP 200` | **ĐẠT** (`0px` tràn ngang cả 4 mức; bảng `640px` cuộn độc lập ở `375px`) | Tab `Phân quyền` active, ma trận 5 hàng × 4 vai trò đúng Figma, modal chính sách tách quyền đóng/mở ổn định | **PASS** |
| `pages/admin/admin-courses.html` (`Nội dung` – Frame 19a) | `ddb9652` | `0` lỗi / `HTTP 200` | **ĐẠT** (`0px` tràn ngang cả 4 mức; bảng `798.81px` cuộn độc lập trong `302.86px` ở `375px`) | Đủ 6 cột gồm `Người phụ trách`, tìm kiếm (`Gauss` → 1, không khớp → `empty`), lọc người phụ trách (`ThS. Nguyễn Lan Hương` → 2), lọc trạng thái (`Bản nháp` → 1), modal `+ Tạo khóa học` báo lỗi khi thiếu trường và thêm mới `VS-LA05`, nút `Chỉnh sửa` nạp đúng dữ liệu và cập nhật tại chỗ, 4 trạng thái QA | **PASS** |

---

## 3. Lỗi phát hiện trong quá trình kiểm thử & trạng thái xử lý

### 3.1. Lỗi thuộc phần SV3 (Đã phát hiện và khắc phục trước khi commit)
- **Lỗi:** Tràn ngang toàn trang trên `admin-dashboard.html` ở `375×812` (`main` cuộn ngang tới `-313.33px`, `.admin-table-scroll` bị kéo giãn lên `640px`, `#notificationsArea` giãn lên `673.52px`).
  - **Nguyên nhân:** `.admin-dashboard-bottom` dùng `grid-template-columns: 1fr` (tương đương `minmax(auto, 1fr)`) và `.admin-card` thiếu `min-width: 0`.
  - **Khắc phục:** Bổ sung `min-width: 0; max-width: 100%;` cho `.admin-card`, chuyển các breakpoint về `minmax(0, 1fr)` trong `css/admin.css` và kiểm thử lại ở `375×812` đạt `pageHorizontalOverflow: false`, `.admin-table-scroll` cuộn độc lập `249.90px`.
  - **Trạng thái:** **Đã sửa & xác minh lại (commit `e105a20`)**.

### 3.2. Vấn đề & lưu ý bàn giao cho SV1 (Nguyễn Thành Long)
- **Nhánh `origin/feature/rebuild-ui-guest-student` (`4fb89b5`):**
  - Đã dựng sạch `css/style.css` (1.160 dòng), `css/responsive.css` (225 dòng), `assets/icons/brand-mark.svg` với tiến độ commit trung thực, tách bạch từng nhóm công việc.
  - **Lưu ý 1 (Ưu tiên Cao – Baseline `dev`):** Nhánh `dev` hiện vẫn ở `c9523a3` (chưa có `css/style.css` và `css/responsive.css`). Đề xuất SV1 mở PR merge nền CSS chung vào `dev` sau khi hoàn thiện bước CSS/layout để SV2 và SV3 đồng bộ baseline chung.
  - **Lưu ý 2 (Ưu tiên Cao – Tránh lặp lỗi cũ ở nhánh `5b3cbad`):** Khi dựng lại `pages/student/exam-taking.html` (và `403.html`, `404.html`) trên nhánh `feature/rebuild-ui-guest-student`, bắt buộc **không nhúng** `css/ai-chat.css` và widget AI mini-chat theo đúng [docs/ai-chat-spec.md](ai-chat-spec.md).
  - **Lưu ý 3 (Ưu tiên Cao – Quyền push GitHub của SV3):** Tài khoản GitHub `tppq66771508-dev` (SV3) gặp lỗi HTTP `403 Permission denied` khi đẩy nhánh lên `Long0903255/cse122-vectorspace-qlh.git`. Đề xuất SV1 kiểm tra và cấp quyền Collaborator (Write) cho `tppq66771508-dev` để SV3 push nhánh `feature/rebuild-ui-admin` và mở PR vào `dev`.
  - **Trạng thái:** **Đang chờ SV1 xử lý**.

### 3.3. Vấn đề & lưu ý bàn giao cho SV2 (Lương Hữu Huy)
- **Nhánh `origin/feature/ui-teacher` (`c9523a3`):**
  - Chưa có nhánh làm lại (`feature/rebuild-ui-teacher`) hoặc commit giao diện Mốc 2 cho 4 trang Giảng viên (`pages/teacher/*.html`) tính đến `2026-12-31 03:21 +07:00`.
  - Chưa công bố API contract & cấu trúc dữ liệu `db.json` để chuẩn bị Mốc 3 (`01/01–02/01/2027`).
  - **Người phụ trách:** SV2 (Lương Hữu Huy).
  - **Mức độ ưu tiên:** Cao.
  - **Trạng thái:** **Đang chờ SV2 cập nhật**.

---

## 4. Kết luận trung thực Mốc 2

- **Phần SV3 (`feature/rebuild-ui-admin`):** **ĐẠT MỐC 2** trên máy cục bộ — đã hoàn thiện và kiểm thử thực tế trên trình duyệt cả 3 trang Admin (6 góc nhìn Figma), `0` lỗi Console, `0px` tràn ngang tại `375px`/`768px`/`1280px`/`1440px`, chuẩn hóa đủ bộ tài liệu (`screen-list.md`, `team-assignment.md`, `ai-chat-spec.md`, `README.md`, `qa-moc2.md`).
- **Tích hợp 4 vai trò trên `dev`:** **CHƯA KIỂM THỬ (CHƯA ĐẠT)** — chưa gộp CSS/HTML rebuild của SV1 và chưa có giao diện Giảng viên của SV2 trên `dev`. Sẽ chạy vòng kiểm thử tích hợp chéo ngay khi 3 nhánh được đẩy và merge vào `dev`.
