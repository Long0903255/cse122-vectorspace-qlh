# VectorSpace – Checklist kiểm tra Mốc 2

## Phạm vi cập nhật trong gói này

- Bổ sung `web/responsive.css` cho các điểm gãy 900px, 680px và 420px.
- Các trang HTML nạp `az-loader.css` và `responsive.css` sau `style.css`/`study.css`; `az-loader.js` hiển thị trạng thái tải khi khởi tạo và chuyển trang, sau đó được ẩn khi màn hình đầu tiên render xong.
- Bổ sung kiểu hiển thị dùng chung cho thông báo trạng thái `loading`, `empty`, `success`, `error` và `pending` qua thuộc tính `data-state`.
- Giữ nguyên `web/style.css`, `web/study.css` và các chức năng JavaScript hiện có; script áp dụng sẽ sao lưu `web/style.css` trước khi thay đổi.

## Kiểm tra thủ công trước khi gửi bài

- [ ] Mở `web/index.html` và kiểm tra trang chủ ở màn hình rộng.
- [ ] Kiểm tra trang chủ ở chiều rộng 900px, 680px và 420px.
- [ ] Kiểm tra menu điều hướng, các nút, biểu mẫu và hộp thoại không tràn ngang.
- [ ] Kiểm tra `courses.html` và `vector-visual.html`.
- [ ] Kiểm tra các trang sinh viên: `lesson-view.html`, `matrix-practice.html`, `exam-taking.html`, `my-progress.html`, `flashcards.html`.
- [ ] Kiểm tra các trang giảng viên: `lesson-editor.html`, `assignment-manager.html`, `grading.html`, `class-stats.html`.
- [ ] Kiểm tra các trang quản trị: `admin-users.html`, `admin-courses.html`, `admin-dashboard.html`.
- [ ] Thử luồng dữ liệu rỗng, dữ liệu có kết quả, lỗi xác thực và thao tác đang xử lý trên các chức năng có hỗ trợ.
- [ ] Rà soát toàn bộ HTML/JavaScript sinh giao diện, không để lại thuộc tính `style="..."` hoặc thẻ `<style>` inline.
- [ ] Kiểm tra console trình duyệt, liên kết nội bộ và thao tác bàn phím.
- [ ] Ghi hình OBS và cập nhật bảng công việc của nhóm.

## Lưu ý trung thực khi báo cáo

Gói cập nhật chỉ bổ sung CSS responsive và kiểu trạng thái dùng chung. Các ô checklist phía trên phải được nhóm tự kiểm tra trên trình duyệt trước khi đánh dấu hoàn thành. Không coi việc có class CSS là bằng chứng rằng mọi màn hình đã triển khai đủ mọi trạng thái.
