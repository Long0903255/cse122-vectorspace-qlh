/* VectorSpace Role Subsystems:
   - Student Homework & Essay Exams (PDF prompt + Multi-photo submission via IndexedDB)
   - Teacher Lesson Authoring (2D/3D/Both + Direct Curriculum Editing)
   - Teacher Homework/Exam Manager & Manual Photo Grading + Feedback Images
   - Teacher Real-Data Per-Student Analytics + Detail Modal + CSV Export
   - Admin Account Management, Class Management & Editable 4-Role Permission Matrix */
(function (global) {
  'use strict';

  // Transient UI state for pending photo uploads & viewers
  const ui = {
    pendingUploads: {},       // key: `${kind}:${targetId}` -> Array<{id, name, size, type}>
    pendingFeedbackImgs: {},  // key: submissionId -> Array<{id, name, size, type}>
    gradeDrafts: {},          // key: submissionId -> {score, comment}
    gradePhotoIndex: 0,
    gradePhotoZoom: 1,
    gradeFilterKind: 'all',
    gradeFilterStatus: 'all',
    statsClass: '',
    statsChapter: '',
    statsSearch: '',
    statsSort: 'name',
    editingChapterId: null,
    editingChapterBlocks: null,
    permEditMode: false,
    permDraft: null,
    selectedClassId: null
  };

  const fmtDateTime = (iso) => {
    if (!iso) return 'Chưa đặt';
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return String(iso);
    return d.toLocaleString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  };

  const fmtDateOnly = (iso) => {
    if (!iso) return '—';
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return String(iso);
    return d.toLocaleDateString('vi-VN');
  };

  function getItemStatus(item, submission, grade, isExam = false) {
    const now = Date.now();
    const startMs = isExam && item.startTime ? new Date(item.startTime).getTime() : null;
    const endMs = isExam && item.endTime ? new Date(item.endTime).getTime() : null;
    const dueMs = item.dueDate ? new Date(item.dueDate).getTime() : endMs;

    if (grade) return { text: 'Đã chấm', badge: 'green', canSubmit: false };
    if (submission) {
      const overdue = dueMs && now > dueMs;
      return { text: 'Đã nộp', badge: 'blue', canSubmit: !overdue };
    }
    if (startMs && now < startMs) return { text: 'Chưa đến giờ mở', badge: 'neutral', canSubmit: false };
    if (dueMs && now > dueMs) return { text: 'Quá hạn', badge: 'red', canSubmit: false };
    const key = (isExam ? 'exam' : 'homework') + ':' + item.id;
    if (ui.pendingUploads[key]?.length) return { text: 'Đang làm', badge: 'orange', canSubmit: true };
    return { text: 'Chưa làm', badge: 'orange', canSubmit: true };
  }

  // Hydrate async IndexedDB blobs into rendered <img> and PDF links
  async function hydrateMedia(root = document) {
    const imgs = root.querySelectorAll('img[data-file-id]');
    for (const img of imgs) {
      const fid = img.dataset.fileId;
      if (!fid || img.dataset.hydrated === fid) continue;
      const url = await VSFiles.getObjectUrl(fid);
      if (url) {
        img.src = url;
        img.dataset.hydrated = fid;
      }
    }
    const pdfFrames = root.querySelectorAll('iframe[data-pdf-file-id]');
    for (const frame of pdfFrames) {
      const fid = frame.dataset.pdfFileId;
      if (!fid || frame.dataset.hydrated === fid) continue;
      const url = await VSFiles.getObjectUrl(fid);
      if (url) {
        frame.src = url;
        frame.dataset.hydrated = fid;
      }
    }
  }

  async function openPdfModal(fileId, fileName) {
    const url = await VSFiles.getObjectUrl(fileId);
    if (!url) {
      toast('Không tìm thấy tệp PDF trong bộ nhớ trình duyệt.');
      return;
    }
    openDialog(
      '<h2>Xem đề bài PDF: ' + escapeHtml(fileName || 'Tai_lieu.pdf') + '</h2>' +
      '<div class="pdf-viewer-box"><iframe class="pdf-frame" src="' + url + '" title="Xem đề PDF"></iframe></div>' +
      '<div class="toolbar">' +
      '<a class="btn btn-primary" href="' + url + '" download="' + escapeHtml(fileName || 'de-bai.pdf') + '">Tải file PDF xuống</a>' +
      '<a class="btn btn-secondary" href="' + url + '" target="_blank" rel="noopener">Mở tab mới</a>' +
      button('Đóng', 'type="button" data-close-dialog') +
      '</div>'
    );
  }

  // =========================================================================
  // 1. STUDENT HOMEWORK & ESSAY EXAMS (PDF + MULTI-PHOTO SUBMISSION)
  // =========================================================================
  function renderEssayCard(item, kind, studentId) {
    const isExam = kind === 'exam';
    const submission = VSStore.findSubmission(kind, item.id, studentId);
    const grade = submission ? VSStore.getGrades()[submission.id] : null;
    const status = getItemStatus(item, submission, grade, isExam);
    const pendingKey = kind + ':' + item.id;
    const draftImgs = ui.pendingUploads[pendingKey] ?? (submission ? [...(submission.imageMeta || [])] : []);
    if (!ui.pendingUploads[pendingKey] && submission?.imageMeta?.length) {
      ui.pendingUploads[pendingKey] = [...submission.imageMeta];
    }

    const timeInfo = isExam
      ? `<div class="essay-meta-row">
          <span><b>Bắt đầu:</b> ${escapeHtml(fmtDateTime(item.startTime))}</span>
          <span><b>Kết thúc:</b> ${escapeHtml(fmtDateTime(item.endTime))}</span>
          <span><b>Hạn nộp:</b> ${escapeHtml(fmtDateTime(item.dueDate || item.endTime))}</span>
          <span><b>Thang điểm:</b> ${escapeHtml(item.maxScore ?? 10)}</span>
        </div>`
      : `<div class="essay-meta-row">
          <span><b>Chương:</b> ${escapeHtml(item.chapter || 'Đại số tuyến tính')}</span>
          <span><b>Hạn nộp:</b> ${escapeHtml(fmtDateTime(item.dueDate))}</span>
          <span><b>Thang điểm:</b> ${escapeHtml(item.maxScore ?? 10)}</span>
        </div>`;

    const pdfBar = item.pdfFileId
      ? `<div class="pdf-attach-bar">
          <div>
            <span class="badge">Đề bài PDF</span>
            <strong>${escapeHtml(item.pdfFileName || 'De_bai.pdf')}</strong>
          </div>
          <div class="toolbar inline-toolbar">
            ${button('Mở & đọc PDF', `type="button" data-open-pdf="${escapeHtml(item.pdfFileId)}" data-pdf-name="${escapeHtml(item.pdfFileName || 'de-bai.pdf')}"`, 'btn btn-secondary compact', 'exam')}
            ${button('Tải PDF', `type="button" data-download-file="${escapeHtml(item.pdfFileId)}" data-file-name="${escapeHtml(item.pdfFileName || 'de-bai.pdf')}"`, 'btn btn-secondary compact')}
          </div>
        </div>`
      : '<p class="small">Giảng viên chưa đính kèm file PDF đề bài.</p>';

    const photoThumbs = draftImgs.length
      ? `<div class="photo-grid">${draftImgs.map((img, idx) => `
          <figure class="photo-thumb">
            <img data-file-id="${escapeHtml(img.id)}" alt="Trang bài làm ${idx + 1}" loading="lazy">
            <figcaption>
              <span>Trang ${idx + 1} · ${escapeHtml(img.name || 'anh.jpg')}</span>
              ${status.canSubmit ? `<button type="button" class="text-button danger" data-remove-upload="${escapeHtml(pendingKey)}:${idx}">Xóa</button>` : ''}
            </figcaption>
          </figure>`).join('')}</div>`
      : '<div class="empty upload-empty"><p>Chưa chọn ảnh bài làm. Hãy làm bài trên giấy, chụp rõ từng trang rồi tải ảnh lên.</p></div>';

    const uploadArea = status.canSubmit
      ? `<div class="photo-upload-box">
          <label class="upload-dropzone">
            <input type="file" accept="image/*" multiple data-upload-photos="${escapeHtml(pendingKey)}" hidden>
            <strong>+ Chọn hoặc thêm nhiều ảnh chụp bài làm (JPG, PNG, WEBP)</strong>
            <small>Có thể chọn nhiều trang cùng lúc hoặc bấm thêm ảnh nhiều lần. Ảnh được lưu an toàn trong IndexedDB.</small>
          </label>
          ${photoThumbs}
          <div class="toolbar">
            ${button(submission ? 'Cập nhật bài nộp (' + draftImgs.length + ' ảnh)' : 'Nộp bài (' + draftImgs.length + ' ảnh)',
              `type="button" data-submit-essay="${escapeHtml(kind)}:${escapeHtml(item.id)}" ${draftImgs.length ? '' : 'disabled'}`,
              'btn btn-primary', 'check')}
          </div>
        </div>`
      : photoThumbs;

    const historyHtml = submission?.history?.length
      ? `<details class="solution"><summary>Lịch sử nộp bài (${submission.history.length} lần)</summary>
          <ul>${submission.history.map((h) => `<li>Nộp lúc ${escapeHtml(fmtDateTime(h.submittedAt))} · ${h.imageCount} ảnh</li>`).join('')}</ul>
        </details>`
      : '';

    const gradeHtml = grade
      ? `<div class="grade-result-card">
          <div class="section-head">
            <h3>Kết quả chấm từ Giảng viên</h3>
            ${label('Điểm: ' + grade.score + ' / ' + (grade.maxScore || item.maxScore || 10), 'green')}
          </div>
          <p><b>Nhận xét:</b> ${escapeHtml(grade.comment || 'Không có nhận xét thêm.')}</p>
          <small class="small">Chấm lúc: ${escapeHtml(fmtDateTime(grade.gradedAt))}</small>
          ${grade.feedbackImageIds?.length ? `<div class="feedback-images">
            <p class="small"><b>Ảnh bài đã chấm / nhận xét đính kèm (${grade.feedbackImageIds.length}):</b></p>
            <div class="photo-grid">${grade.feedbackImageIds.map((fid, i) => `
              <figure class="photo-thumb">
                <img data-file-id="${escapeHtml(fid)}" alt="Ảnh nhận xét ${i + 1}" data-zoom-image="${escapeHtml(fid)}">
                <figcaption><span>Ảnh nhận xét ${i + 1}</span></figcaption>
              </figure>`).join('')}</div>
          </div>` : ''}
        </div>`
      : '';

    return `<section class="card panel essay-card">
      <div class="section-head">
        <div>
          <span class="badge neutral">${isExam ? 'Bài kiểm tra tự luận (PDF & Ảnh)' : 'Bài tập về nhà tự luận (PDF & Ảnh)'}</span>
          <h2>${escapeHtml(item.title)}</h2>
        </div>
        ${label(status.text, status.badge)}
      </div>
      ${item.description ? `<p class="essay-desc">${escapeHtml(item.description)}</p>` : ''}
      ${timeInfo}
      ${pdfBar}
      <h3>Bài làm của bạn (Nộp bằng ảnh chụp giấy làm bài)</h3>
      ${uploadArea}
      ${historyHtml}
      ${gradeHtml}
    </section>`;
  }

  function renderStudentHomework() {
    const student = currentAccount();
    const list = VSStore.getHomeworks().filter((hw) => VSStore.isAssignedToStudent(hw, student.id));
    return workspace(
      heading('BÀI TẬP VỀ NHÀ', 'Bài tập tự luận do giảng viên giao', 'Đọc đề bài PDF, trình bày lời giải trên giấy, chụp ảnh từng trang và nộp lên hệ thống.') +
      (list.length
        ? list.map((hw) => renderEssayCard(hw, 'homework', student.id)).join('')
        : '<section class="card panel empty"><p>Hiện chưa có bài tập về nhà nào được giao cho lớp của bạn.</p></section>')
    );
  }

  function renderStudentExams() {
    const student = currentAccount();
    const list = VSStore.getExams().filter((ex) => VSStore.isAssignedToStudent(ex, student.id));
    return workspace(
      heading('BÀI KIỂM TRA TỰ LUẬN', 'Bài kiểm tra của lớp', 'Bài kiểm tra tự luận sử dụng đề PDF và nộp ảnh chụp từng trang. Giảng viên sẽ trực tiếp xem ảnh và chấm điểm.') +
      (list.length
        ? list.map((ex) => renderEssayCard(ex, 'exam', student.id)).join('')
        : '<section class="card panel empty"><p>Hiện chưa có bài kiểm tra nào được giao cho lớp của bạn.</p></section>')
    );
  }

  // =========================================================================
  // 2. TEACHER LESSON EDITOR (2D / 3D / BOTH + DIRECT CURRICULUM EDITING)
  // =========================================================================
  function renderEditorPreview(displayMode, model2d, demo3d) {
    let html = '';
    if (displayMode === '2d' || displayMode === 'both') {
      html += '<div class="preview-block"><h3>Bản xem trước 2D</h3>' +
        (typeof VSViz2D !== 'undefined' ? VSViz2D.markup(model2d || 'vec_add') : plot(demo3d || 'matrix', 'mini', { controls: false, dimension: 2 })) +
        '</div>';
    }
    if (displayMode === '3d' || displayMode === 'both') {
      html += '<div class="preview-block"><h3>Bản xem trước 3D</h3>' +
        plot(demo3d || 'matrix', 'mini', { controls: true, dimension: 3 }) +
        '</div>';
    }
    return html;
  }

  function renderDirectChapterEditor(chapterId) {
    const raw = studyChapters.find((c) => c.id === chapterId);
    if (!raw) return '<p>Không tìm thấy bài giảng.</p>';
    const ch = getMergedChapterById(raw);
    if (ui.editingChapterId !== chapterId || !Array.isArray(ui.editingChapterBlocks)) {
      ui.editingChapterId = chapterId;
      ui.editingChapterBlocks = ch.content.map((b) => ({ ...b }));
    }
    const mode = ch.displayMode || 'both';
    const m2d = ch.customModel2d || ch.models2d?.[0] || 'vec_add';
    const blocks = ui.editingChapterBlocks;

    const blocksHtml = blocks.map((b, idx) => `
      <div class="block-editor-row" data-block-index="${idx}">
        <div class="block-editor-head">
          ${select('blockType_' + idx, [
            ['section', 'Mục lớn (H2)'],
            ['subsection', 'Tiểu mục (H3)'],
            ['paragraph', 'Đoạn văn lý thuyết'],
            ['formula', 'Công thức toán học'],
            ['example', 'Ví dụ minh họa'],
            ['model', 'Vị trí mô hình tương tác']
          ], b.type, `data-block-type="${idx}"`)}
          <div class="row-actions">
            ${button('↑', `type="button" data-block-move="${idx}:-1" ${idx === 0 ? 'disabled' : ''}`, 'btn btn-secondary compact')}
            ${button('↓', `type="button" data-block-move="${idx}:1" ${idx === blocks.length - 1 ? 'disabled' : ''}`, 'btn btn-secondary compact')}
            ${button('Xóa', `type="button" data-block-remove="${idx}"`, 'text-button danger')}
          </div>
        </div>
        ${b.type === 'model'
          ? '<p class="small">Khối nhúng mô hình trực quan tương tác theo chế độ hiển thị đã chọn.</p>'
          : `<textarea rows="${b.type === 'paragraph' || b.type === 'example' ? 3 : 2}" data-block-text="${idx}" placeholder="Nhập nội dung khối...">${escapeHtml(b.text || '')}</textarea>` +
            (b.type === 'example' ? `<input type="text" data-block-geo="${idx}" value="${escapeHtml(b.geometry || '')}" placeholder="Giải thích ý nghĩa hình học (tùy chọn)">` : '')}
      </div>`).join('');

    return `<section class="card panel">
      <div class="section-head">
        <div>
          <p class="eyebrow">CHỈNH SỬA TRỰC TIẾP BÀI GIẢNG GỐC</p>
          <h2>${escapeHtml(ch.title)}</h2>
        </div>
        <div class="toolbar inline-toolbar">
          ${link('lesson-view', 'Xem bài học', 'btn btn-secondary', 'courses', 'bai=' + ch.id)}
          ${button('← Quay lại Lộ trình', 'type="button" data-cancel-chapter-edit', 'btn btn-secondary')}
        </div>
      </div>
      <form id="direct-chapter-form" data-chapter-id="${escapeHtml(ch.id)}">
        <div class="split-layout editor-layout">
          <div>
            ${field('Tiêu đề bài học', input('title', 'Tiêu đề bài học', ch.title, 'text', 'required'))}
            ${field('Mô tả ngắn', input('description', 'Mô tả ngắn', ch.description, 'text', 'required'))}
            ${field('Mục tiêu bài học (mỗi dòng 1 mục tiêu)', textarea('objectives', (ch.objectives || []).join('\n')))}
            ${field('Kiến thức nền tảng', textarea('foundation', ch.foundation || ''))}
            ${field('Định nghĩa trọng tâm (mỗi dòng 1 định nghĩa)', textarea('definitions', (ch.definitions || []).join('\n')))}
            ${field('Ứng dụng thực tế (mỗi dòng 1 ứng dụng)', textarea('applications', (ch.applications || []).join('\n')))}
            ${field('Tổng kết kiến thức (mỗi dòng 1 ý)', textarea('summary', (ch.summary || []).join('\n')))}
          </div>
          <div>
            ${field('Chế độ hiển thị mô hình', select('displayMode', [['2d', '2D'], ['3d', '3D'], ['both', 'Cả hai']], mode, 'data-chapter-display-mode'))}
            ${field('Mô hình trực quan 2D chính', select('customModel2d', VSViz2D.presetOptions(), m2d, 'data-chapter-m2d'))}
            <label class="checkline"><input type="checkbox" name="published" ${ch.published !== false ? 'checked' : ''}> Xuất bản cho sinh viên xem ngay</label>
            <div class="chapter-live-preview" data-chapter-preview>
              ${renderEditorPreview(mode, m2d, 'matrix')}
            </div>
          </div>
        </div>
        <hr class="sep">
        <div class="section-head">
          <h3>Nội dung, Công thức, Ví dụ & Thứ tự khối (${blocks.length} khối)</h3>
          ${button('+ Thêm khối nội dung', 'type="button" data-block-add', 'btn btn-secondary compact', 'plus')}
        </div>
        <div class="block-editor-list">${blocksHtml}</div>
        <div class="toolbar">
          ${button('Lưu thay đổi vào bài giảng gốc', 'type="submit"', 'btn btn-primary', 'check')}
          ${button('Hủy', 'type="button" data-cancel-chapter-edit')}
        </div>
      </form>
    </section>`;
  }

  function renderTeacherEditor() {
    const directId = params().get('sua') || ui.editingChapterId;
    if (directId && studyChapters.some((c) => c.id === directId)) {
      return workspace(
        heading('HỌC LIỆU GIẢNG DẠY', 'Chỉnh sửa bài giảng trong lộ trình', 'Mọi thay đổi sau khi lưu và xuất bản sẽ cập nhật trực tiếp tại khu vực học tập của sinh viên.') +
        renderDirectChapterEditor(directId)
      );
    }

    const savedLessons = saved('editor-lessons', []);
    const draft = savedLessons[state.draft] ?? {
      title: '', chapter: studyChapters[0].title, objectives: '', body: '', formula: '', example: '',
      demo: 'matrix', model2d: 'vec_add', displayMode: 'both', status: 'Bản nháp'
    };
    const displayMode = draft.displayMode || (Number(draft.dimension) === 2 ? '2d' : '3d');
    const tabs = ['Soạn bài mới', 'Bài đã soạn (' + savedLessons.length + ')', 'Lộ trình 13 bài chính thức'].map((text, index) =>
      button(text, 'type="button" data-editor-tab="' + index + '" aria-pressed="' + (state.editorTab === index) + '"', 'tab' + (state.editorTab === index ? ' active' : ''))
    ).join('');

    let content;
    if (state.editorTab === 1) {
      content = '<section class="card panel"><h2>Bài giảng đã soạn</h2>' + (savedLessons.length
        ? table(['Tiêu đề', 'Chương', 'Hiển thị', 'Trạng thái', 'Thao tác'], savedLessons.map((lesson, index) => {
          const dm = lesson.displayMode === 'both' ? 'Cả hai (2D & 3D)' : lesson.displayMode === '2d' ? '2D' : '3D';
          return [
            escapeHtml(lesson.title),
            escapeHtml(lesson.chapter),
            label(dm, 'blue'),
            label(lesson.status, lesson.status === 'Đã xuất bản' ? 'green' : 'neutral'),
            '<div class="row-actions">' +
            button('Chỉnh sửa', 'data-edit-lesson="' + index + '"', 'text-button') +
            button(lesson.status === 'Đã xuất bản' ? 'Gỡ xuất bản' : 'Xuất bản', 'data-toggle-publish-lesson="' + index + '"', 'text-button') +
            button('Xem trước', 'data-preview-lesson="' + index + '"', 'text-button') +
            button('Xóa', 'data-delete="editor-lessons:' + index + '"', 'text-button danger') +
            '</div>'
          ];
        }))
        : '<div class="empty"><p>Chưa có bài giảng bổ sung nào được lưu.</p>' + button('Soạn bài ngay', 'data-editor-tab="0"', 'btn btn-primary') + '</div>') + '</section>';
    } else if (state.editorTab === 2) {
      const overrides = VSStore.getLessonOverrides();
      content = '<section class="card panel"><h2>Lộ trình 13 bài giảng chính thức (Chỉnh sửa trực tiếp)</h2>' +
        '<p class="small lesson-editor-help">Bấm <b>Chỉnh sửa</b> để sửa trực tiếp tiêu đề, nội dung, công thức, ví dụ, mô hình 2D/3D và thứ tự khối. Nội dung đã xuất bản sẽ tự đồng bộ sang khu vực sinh viên.</p>' +
        table(['Bài', 'Tiêu đề bài giảng', 'Chế độ mô hình', 'Trạng thái', 'Thao tác'], studyChapters.map((raw, index) => {
          const ch = getMergedChapterById(raw);
          const ov = overrides[raw.id];
          const dm = ch.displayMode === 'both' ? 'Cả hai' : ch.displayMode === '2d' ? '2D' : '3D';
          return [
            String(index + 1),
            '<b>' + escapeHtml(ch.title) + '</b>' + (ov ? '<br><small class="small">Đã tùy chỉnh lúc ' + escapeHtml(fmtDateTime(ov.updatedAt)) + '</small>' : ''),
            label(dm, 'blue'),
            label(ch.published !== false ? 'Đã xuất bản' : 'Đang ẩn', ch.published !== false ? 'green' : 'neutral'),
            '<div class="row-actions">' +
            link('lesson-view', 'Xem bài học', 'text-button', '', 'bai=' + raw.id) +
            button('Chỉnh sửa', 'type="button" data-direct-edit-chapter="' + raw.id + '"', 'text-button') +
            '</div>'
          ];
        })) + '</section>';
    } else {
      const chapters = studyChapters.map((c) => [c.title, c.title]);
      const model3d = Object.hasOwn(demoNames, draft.demo) ? draft.demo : 'matrix';
      const model2d = draft.model2d || 'vec_add';
      content = '<div class="split-layout editor-layout"><section class="card panel"><form id="editor-form"><h2>Soạn nội dung bài giảng</h2>' +
        field('Tiêu đề bài giảng', input('title', 'Ví dụ: Ứng dụng Tích vô hướng trong AI', state.draft === -2 ? '' : draft.title, 'text', 'required')) +
        field('Thuộc chương', select('chapter', chapters, draft.chapter)) +
        field('Mục tiêu bài học', input('objectives', 'Sinh viên hiểu được...', state.draft === -2 ? '' : (draft.objectives || ''))) +
        field('Nội dung lý thuyết', '<textarea rows="5" name="body" required placeholder="Trình bày kiến thức nền tảng, định nghĩa...">' + escapeHtml(state.draft === -2 ? '' : draft.body) + '</textarea>') +
        field('Công thức toán học trọng tâm', input('formula', 'Ví dụ: u · v = ‖u‖‖v‖ cos θ', state.draft === -2 ? '' : (draft.formula || ''))) +
        field('Ví dụ minh họa & Ý nghĩa hình học', '<textarea rows="3" name="example" placeholder="Cho u = (2,3), v = (4,1)...">' + escapeHtml(state.draft === -2 ? '' : (draft.example || '')) + '</textarea>') +
        field('Chế độ hiển thị (chọn chính xác 1 trong 3)', select('displayMode', [['2d', '2D'], ['3d', '3D'], ['both', 'Cả hai']], displayMode, 'data-editor-display-mode')) +
        field('Mô hình minh họa 2D', select('model2d', VSViz2D.presetOptions(), model2d, 'data-editor-model2d')) +
        field('Mô phỏng 3D đính kèm', select('demo', Object.entries(demoNames), model3d, 'data-editor-demo')) +
        '<div class="toolbar">' +
        button('Lưu bản nháp', 'type="submit" name="submitMode" value="Bản nháp"') +
        button('Xuất bản cho sinh viên', 'type="submit" name="submitMode" value="Đã xuất bản"', 'btn btn-primary', 'check') +
        '</div></form></section>' +
        '<aside class="card panel editor-preview"><h2>Xem trước trực quan theo chế độ hiển thị</h2><div data-editor-preview>' +
        renderEditorPreview(displayMode, model2d, model3d) +
        '</div></aside></div>';
    }

    return workspace(
      heading('GIẢNG DẠY · HỌC LIỆU', 'Soạn & Quản lý bài giảng', 'Soạn bài giảng với 3 chế độ 2D / 3D / Cả hai hoặc chỉnh sửa trực tiếp 13 bài học trong lộ trình.',
        button('Bài giảng mới', 'data-new-lesson', 'btn btn-primary', 'plus')) +
      '<div class="tabs editor-tabs" role="group" aria-label="Chế độ soạn bài">' + tabs + '</div>' + content
    );
  }

  // =========================================================================
  // 3. TEACHER ASSIGNMENT MANAGER (SEPARATE HOMEWORK & EXAMS - PDF ESSAY)
  // =========================================================================
  function countAssignedStudents(item) {
    const allStudents = accounts().filter((u) => u.role === roleNames.student && u.status === 'Hoạt động');
    return allStudents.filter((u) => {
      if (item.targetType === 'all') return true;
      const prof = VSStore.getStudentProfile(u.id);
      if (item.targetType === 'classes') return prof?.classId && (item.targetClassIds || []).includes(prof.classId);
      if (item.targetType === 'students') return (item.targetStudentIds || []).includes(u.id);
      return false;
    }).length;
  }

  function renderTeacherAssignments() {
    const mode = params().get('loai') === 'kiem-tra' ? 'exam' : 'homework';
    const list = mode === 'exam' ? VSStore.getExams() : VSStore.getHomeworks();
    const submissions = VSStore.getSubmissions().filter((s) => s.kind === mode);

    const tabs = '<nav class="local-links" aria-label="Nhóm bài tự luận">' +
      link('assignment-manager', 'A. Bài tập về nhà (PDF & Ảnh)', 'local-link' + (mode === 'homework' ? ' active' : '')) +
      link('assignment-manager', 'B. Bài kiểm tra (PDF & Ảnh)', 'local-link' + (mode === 'exam' ? ' active' : ''), '', 'loai=kiem-tra') +
      '</nav>';

    const rows = list.map((item) => {
      const subCount = submissions.filter((s) => s.targetId === item.id).length;
      const totalTarget = countAssignedStudents(item);
      const targetText = item.targetType === 'all'
        ? 'Tất cả sinh viên'
        : item.targetType === 'classes'
          ? (item.targetClassIds || []).map((cid) => VSStore.classCodeOf(cid)).join(', ') || 'Chưa chọn lớp'
          : (item.targetStudentIds?.length || 0) + ' sinh viên cụ thể';

      return [
        '<b>' + escapeHtml(item.title) + '</b><br><small class="small">' + escapeHtml(item.pdfFileName || 'Chưa có PDF') + '</small>',
        escapeHtml(targetText),
        mode === 'exam'
          ? '<small>Mở: ' + escapeHtml(fmtDateTime(item.startTime)) + '<br>Hạn: ' + escapeHtml(fmtDateTime(item.dueDate || item.endTime)) + '</small>'
          : escapeHtml(fmtDateTime(item.dueDate)),
        label(subCount + ' / ' + totalTarget + ' đã nộp', subCount > 0 ? 'blue' : 'neutral'),
        label(item.status, item.status === 'Đã xuất bản' ? 'green' : item.status === 'Thu hồi' ? 'red' : 'neutral'),
        '<div class="row-actions">' +
        (item.pdfFileId ? button('Xem PDF', `type="button" data-open-pdf="${escapeHtml(item.pdfFileId)}" data-pdf-name="${escapeHtml(item.pdfFileName)}"`, 'text-button') : '') +
        button('Chỉnh sửa', `type="button" data-essay-edit="${mode}:${escapeHtml(item.id)}"`, 'text-button') +
        button(item.status === 'Đã xuất bản' ? 'Thu hồi' : 'Xuất bản', `type="button" data-essay-toggle="${mode}:${escapeHtml(item.id)}"`, 'text-button') +
        button('Xóa', `type="button" data-essay-delete="${mode}:${escapeHtml(item.id)}"`, 'text-button danger') +
        '</div>'
      ];
    });

    return workspace(
      heading(
        'QUẢN LÝ BÀI TỰ LUẬN',
        mode === 'exam' ? 'Quản lý Bài kiểm tra (PDF)' : 'Quản lý Bài tập về nhà (PDF)',
        'Cả Bài tập về nhà và Bài kiểm tra đều là hình thức tự luận: giảng viên tải đề PDF và sinh viên chụp ảnh bài làm nộp lên.',
        button(mode === 'exam' ? '+ Tạo bài kiểm tra mới' : '+ Tạo bài tập về nhà mới', `type="button" data-essay-edit="${mode}:new"`, 'btn btn-primary', 'plus')
      ) + tabs +
      '<section class="card panel"><h2>' + (mode === 'exam' ? 'Danh sách Bài kiểm tra tự luận' : 'Danh sách Bài tập về nhà tự luận') + '</h2>' +
      (rows.length
        ? table(['Tên bài & Đề PDF', 'Đối tượng nhận bài', mode === 'exam' ? 'Thời gian kiểm tra' : 'Hạn nộp', 'Tình trạng nộp', 'Trạng thái', 'Thao tác'], rows)
        : '<div class="empty"><p>Chưa có ' + (mode === 'exam' ? 'bài kiểm tra' : 'bài tập về nhà') + ' nào.</p></div>') +
      '</section>'
    );
  }

  function openEssayEditorDialog(kind, id) {
    const isExam = kind === 'exam';
    const list = isExam ? VSStore.getExams() : VSStore.getHomeworks();
    const item = id === 'new' ? {
      id: '', title: '', description: '', chapter: studyChapters[0].title,
      pdfFileId: '', pdfFileName: '', targetType: 'classes',
      targetClassIds: VSStore.getClasses().map((c) => c.id), targetStudentIds: [],
      startTime: new Date().toISOString().slice(0, 16),
      endTime: new Date(Date.now() + 7 * 86400000).toISOString().slice(0, 16),
      dueDate: new Date(Date.now() + 7 * 86400000).toISOString().slice(0, 16),
      maxScore: 10, status: 'Đã xuất bản'
    } : (list.find((x) => x.id === id) || null);
    if (!item) return;

    const classes = VSStore.getClasses();
    const students = accounts().filter((u) => u.role === roleNames.student);
    const classChecks = classes.map((c) =>
      `<label class="checkline"><input type="checkbox" name="targetClassIds" value="${escapeHtml(c.id)}" ${(item.targetClassIds || []).includes(c.id) ? 'checked' : ''}> ${escapeHtml(c.code)} – ${escapeHtml(c.name)}</label>`
    ).join('');
    const studentChecks = students.map((u) => {
      const p = VSStore.getStudentProfile(u.id);
      return `<label class="checkline"><input type="checkbox" name="targetStudentIds" value="${escapeHtml(u.id)}" ${(item.targetStudentIds || []).includes(u.id) ? 'checked' : ''}> ${escapeHtml(u.name)} (${escapeHtml(p?.studentCode || 'Chưa có mã')})</label>`;
    }).join('');

    openDialog(
      '<h2>' + (id === 'new' ? 'Tạo ' : 'Chỉnh sửa ') + (isExam ? 'Bài kiểm tra tự luận (PDF)' : 'Bài tập về nhà tự luận (PDF)') + '</h2>' +
      `<form id="essay-editor-form" data-kind="${kind}" data-id="${escapeHtml(id)}">` +
      field('Tiêu đề', input('title', isExam ? 'Ví dụ: Kiểm tra giữa kỳ' : 'Ví dụ: BTVN Chương 2', item.title, 'text', 'required')) +
      field('Mô tả & hướng dẫn làm bài', textarea('description', item.description, 'required placeholder="Hướng dẫn sinh viên đọc PDF, làm trên giấy và chụp ảnh..."')) +
      field('Chương / Phạm vi', input('chapter', 'Ví dụ: Chương 2', item.chapter)) +
      `<div class="field"><span>File đề bài PDF ${item.pdfFileName ? '(Hiện tại: ' + escapeHtml(item.pdfFileName) + ')' : '(Bắt buộc chọn file PDF hoặc tạo PDF nhanh)'}</span>
        <input type="file" name="pdfFile" accept="application/pdf">
        <label class="checkline"><input type="checkbox" name="autoPdf" ${!item.pdfFileId ? 'checked' : ''}> Nếu không tải file từ máy, tự động tạo file PDF đề bài từ Tiêu đề & Mô tả ở trên</label>
      </div>` +
      (isExam
        ? field('Thời gian bắt đầu', input('startTime', '', item.startTime || '', 'datetime-local', 'required')) +
          field('Thời gian kết thúc', input('endTime', '', item.endTime || '', 'datetime-local', 'required'))
        : '') +
      field('Hạn nộp bài', input('dueDate', '', item.dueDate || '', 'datetime-local', 'required')) +
      field('Thang điểm', input('maxScore', '10', item.maxScore ?? 10, 'number', 'min="1" max="100" step="0.5" required')) +
      field('Giao cho đối tượng', select('targetType', [['all', 'Tất cả sinh viên'], ['classes', 'Chọn lớp học'], ['students', 'Chọn sinh viên cụ thể']], item.targetType || 'classes', 'data-target-type-select')) +
      `<div class="target-box" data-target-box="classes" ${item.targetType === 'classes' ? '' : 'hidden'}><strong>Chọn các lớp nhận bài:</strong><div class="check-grid">${classChecks}</div></div>` +
      `<div class="target-box" data-target-box="students" ${item.targetType === 'students' ? '' : 'hidden'}><strong>Chọn sinh viên nhận bài:</strong><div class="check-grid">${studentChecks}</div></div>` +
      field('Trạng thái', select('status', [['Bản nháp', 'Bản nháp'], ['Đã xuất bản', 'Đã xuất bản'], ['Thu hồi', 'Thu hồi']], item.status || 'Đã xuất bản')) +
      '<div class="toolbar">' + button('Hủy', 'type="button" data-close-dialog') + button('Lưu & Áp dụng', 'type="submit"', 'btn btn-primary', 'check') + '</div>' +
      '</form>'
    );
  }

  // =========================================================================
  // 4. TEACHER MANUAL PHOTO GRADING + FEEDBACK IMAGES
  // =========================================================================
  function renderTeacherGrading() {
    const allSubs = VSStore.getSubmissions();
    const grades = VSStore.getGrades();
    const usersList = accounts();
    const homeworks = VSStore.getHomeworks();
    const exams = VSStore.getExams();

    const enriched = allSubs.map((sub) => {
      const stu = usersList.find((u) => u.id === sub.studentId);
      const prof = VSStore.getStudentProfile(sub.studentId);
      const item = (sub.kind === 'exam' ? exams : homeworks).find((x) => x.id === sub.targetId);
      const grade = grades[sub.id] || null;
      return {
        sub,
        studentName: stu?.name || sub.studentId,
        studentCode: prof?.studentCode || 'Chưa có mã',
        classCode: VSStore.classCodeOf(prof?.classId),
        itemTitle: item?.title || 'Bài tự luận đã xóa',
        maxScore: item?.maxScore ?? 10,
        pdfFileId: item?.pdfFileId || '',
        pdfFileName: item?.pdfFileName || '',
        grade
      };
    });

    const filtered = enriched.filter((e) => {
      if (ui.gradeFilterKind !== 'all' && e.sub.kind !== ui.gradeFilterKind) return false;
      if (ui.gradeFilterStatus === 'ungraded' && e.grade) return false;
      if (ui.gradeFilterStatus === 'graded' && !e.grade) return false;
      return true;
    });

    const selected = filtered.find((e) => e.sub.id === state.gradeStudent) || filtered[0] || null;
    const gradedCount = enriched.filter((e) => e.grade).length;

    const filterBar = `<div class="table-tools">
      <div class="toolbar inline-toolbar">
        ${select('gradeKind', [['all', 'Tất cả loại bài'], ['homework', 'Bài tập về nhà'], ['exam', 'Bài kiểm tra']], ui.gradeFilterKind, 'data-grade-filter-kind')}
        ${select('gradeStatus', [['all', 'Mọi trạng thái'], ['ungraded', 'Chưa chấm'], ['graded', 'Đã chấm']], ui.gradeFilterStatus, 'data-grade-filter-status')}
      </div>
      ${label(gradedCount + ' / ' + enriched.length + ' bài đã chấm', 'green')}
    </div>`;

    let detailPanel = '<section class="card panel empty"><p>Chưa có bài nộp tự luận nào từ sinh viên phù hợp bộ lọc.</p><p class="small">Khi sinh viên chụp ảnh bài làm và nộp ở mục Bài tập về nhà hoặc Bài kiểm tra, bài nộp sẽ xuất hiện ngay tại đây.</p></section>';

    if (selected) {
      const imgs = selected.sub.imageMeta || [];
      const curIdx = Math.min(Math.max(0, ui.gradePhotoIndex), Math.max(0, imgs.length - 1));
      ui.gradePhotoIndex = curIdx;
      const curImg = imgs[curIdx];
      const fbKey = selected.sub.id;
      const fbImgs = ui.pendingFeedbackImgs[fbKey] ?? (selected.grade?.feedbackImageIds?.map((id, i) => ({ id, name: 'Anh_nhan_xet_' + (i + 1) + '.png' })) || []);
      if (!ui.pendingFeedbackImgs[fbKey] && fbImgs.length) ui.pendingFeedbackImgs[fbKey] = [...fbImgs];

      detailPanel = `<section class="card panel">
        <div class="section-head">
          <div>
            <span class="badge neutral">${selected.sub.kind === 'exam' ? 'Bài kiểm tra tự luận' : 'Bài tập về nhà'}</span>
            <h2>${escapeHtml(selected.studentName)} · ${escapeHtml(selected.studentCode)} (${escapeHtml(selected.classCode)})</h2>
            <p>${escapeHtml(selected.itemTitle)} · Nộp lúc ${escapeHtml(fmtDateTime(selected.sub.submittedAt))} · ${imgs.length} ảnh</p>
          </div>
          ${label(selected.grade ? ('Điểm: ' + selected.grade.score + ' / ' + selected.maxScore) : 'Chưa chấm', selected.grade ? 'green' : 'orange')}
        </div>
        ${selected.pdfFileId ? `<div class="toolbar inline-toolbar toolbar-spaced-bottom">
          ${button('Xem lại đề bài PDF', `type="button" data-open-pdf="${escapeHtml(selected.pdfFileId)}" data-pdf-name="${escapeHtml(selected.pdfFileName)}"`, 'btn btn-secondary compact', 'exam')}
        </div>` : ''}

        <div class="photo-grader-viewer">
          <div class="v2d-head">
            <strong>Trang bài làm ${imgs.length ? (curIdx + 1) + ' / ' + imgs.length : '0 / 0'}</strong>
            <div class="v2d-tools">
              ${button('← Trang trước', `type="button" data-grade-photo-step="-1" ${curIdx <= 0 ? 'disabled' : ''}`, 'btn btn-secondary compact')}
              ${button('Trang sau →', `type="button" data-grade-photo-step="1" ${curIdx >= imgs.length - 1 ? 'disabled' : ''}`, 'btn btn-secondary compact')}
              ${button('Phóng to +', 'type="button" data-grade-zoom="0.25"', 'btn btn-secondary compact')}
              ${button('Thu nhỏ −', 'type="button" data-grade-zoom="-0.25"', 'btn btn-secondary compact')}
              ${curImg ? button('Tải ảnh', `type="button" data-download-file="${escapeHtml(curImg.id)}" data-file-name="${escapeHtml(curImg.name || 'bai-lam.jpg')}"`, 'btn btn-secondary compact') : ''}
            </div>
          </div>
          ${curImg
            ? `<div class="photo-zoom-stage"><img data-file-id="${escapeHtml(curImg.id)}" alt="Ảnh bài làm trang ${curIdx + 1}" class="grade-photo-image" data-zoom="${ui.gradePhotoZoom}"></div>`
            : '<div class="empty"><p>Bài nộp chưa có ảnh đính kèm.</p></div>'}
          ${imgs.length > 1 ? `<div class="photo-strip">${imgs.map((im, i) =>
            `<button type="button" class="photo-strip-btn${i === curIdx ? ' active' : ''}" data-grade-photo-idx="${i}">
              <img data-file-id="${escapeHtml(im.id)}" alt="Trang ${i + 1}"><span>Trang ${i + 1}</span>
            </button>`
          ).join('')}</div>` : ''}
        </div>

        <form id="manual-grade-form" data-submission-id="${escapeHtml(selected.sub.id)}" data-max-score="${selected.maxScore}">
          <h3>Chấm điểm & Nhận xét thủ công</h3>
          ${field('Điểm số (thang ' + selected.maxScore + ')', input('score', 'Nhập điểm', ui.gradeDrafts[fbKey]?.score ?? selected.grade?.score ?? '', 'number', 'min="0" max="' + selected.maxScore + '" step="0.25" required'))}
          ${field('Nhận xét chi tiết cho sinh viên', textarea('comment', ui.gradeDrafts[fbKey]?.comment ?? selected.grade?.comment ?? '', 'required placeholder="Nhận xét từng bước lập luận, lỗi sai cần khắc phục..."'))}
          <div class="field">
            <span>Đính kèm ảnh nhận xét / ảnh bài đã chấm (tùy chọn)</span>
            <label class="btn btn-secondary compact fit-content">
              <input type="file" accept="image/*" multiple data-upload-feedback-imgs="${escapeHtml(fbKey)}" hidden>
              + Thêm ảnh nhận xét
            </label>
            ${fbImgs.length ? `<div class="photo-grid">${fbImgs.map((im, i) => `
              <figure class="photo-thumb">
                <img data-file-id="${escapeHtml(im.id)}" alt="Ảnh nhận xét ${i + 1}">
                <figcaption><span>${escapeHtml(im.name || 'Ảnh ' + (i + 1))}</span>
                <button type="button" class="text-button danger" data-remove-fb-img="${escapeHtml(fbKey)}:${i}">Xóa</button></figcaption>
              </figure>`).join('')}</div>` : ''}
          </div>
          <div class="toolbar">
            ${button('Lưu điểm & Gửi kết quả cho sinh viên', 'type="submit"', 'btn btn-primary', 'check')}
          </div>
        </form>
        ${selected.grade?.history?.length ? `<details class="solution"><summary>Lịch sử chấm điểm (${selected.grade.history.length})</summary>
          <ul>${selected.grade.history.map((h) => `<li><b>${h.score}/${selected.maxScore}</b> lúc ${escapeHtml(fmtDateTime(h.gradedAt))} — ${escapeHtml(h.comment)}</li>`).join('')}</ul>
        </details>` : ''}
      </section>`;
    }

    const listHtml = filtered.length
      ? filtered.map((e) => `
        <button type="button" data-grade-student="${escapeHtml(e.sub.id)}" class="submission${selected && e.sub.id === selected.sub.id ? ' active' : ''}">
          <span class="avatar">${escapeHtml(e.studentName.split(' ').slice(-2).map((w) => w[0] || '').join(''))}</span>
          <span>
            <b>${escapeHtml(e.studentName)} <small>(${escapeHtml(e.studentCode)} · ${escapeHtml(e.classCode)})</small></b>
            <small>${escapeHtml(e.itemTitle)} · ${(e.sub.imageMeta || []).length} ảnh · ${escapeHtml(fmtDateTime(e.sub.submittedAt))}</small>
          </span>
          ${label(e.grade ? (e.grade.score + '/' + e.maxScore) : 'Chưa chấm', e.grade ? 'green' : 'orange')}
        </button>`).join('')
      : '<p class="small">Không có bài nộp nào trong danh sách.</p>';

    return workspace(
      heading('CHẤM BÀI TỰ LUẬN', 'Chấm bài nộp bằng ảnh', 'Xem ảnh bài làm từng trang, phóng to/thu nhỏ, nhập điểm, nhận xét và gửi thông báo trực tiếp cho sinh viên.') +
      filterBar +
      '<div class="split-layout grading-layout"><section class="card panel"><h2>Danh sách bài nộp (' + filtered.length + ')</h2><div class="submissions">' + listHtml + '</div></section>' + detailPanel + '</div>'
    );
  }

  // =========================================================================
  // 5. TEACHER REAL-DATA STATISTICS + PER-STUDENT DETAIL + CSV EXPORT
  // =========================================================================
  function getFilteredStudentAnalytics() {
    const students = accounts().filter((u) => u.role === roleNames.student);
    const analytics = students.map((u) => VSStore.computeStudentAnalytics(u, studyChapters));

    const q = (ui.statsSearch || '').trim().toLocaleLowerCase('vi');
    let filtered = analytics.filter((a) => {
      if (ui.statsClass && a.classId !== ui.statsClass) return false;
      if (q && !(a.user.name.toLocaleLowerCase('vi').includes(q) || a.studentCode.toLocaleLowerCase('vi').includes(q) || a.user.email.toLocaleLowerCase('vi').includes(q))) {
        return false;
      }
      return true;
    });

    if (ui.statsSort === 'avg-desc') filtered.sort((a, b) => (b.overallAvg ?? -1) - (a.overallAvg ?? -1));
    else if (ui.statsSort === 'avg-asc') filtered.sort((a, b) => (a.overallAvg ?? 99) - (b.overallAvg ?? 99));
    else if (ui.statsSort === 'progress-desc') filtered.sort((a, b) => b.completionPercent - a.completionPercent);
    else filtered.sort((a, b) => a.user.name.localeCompare(b.user.name, 'vi'));

    return filtered;
  }

  function renderTeacherStats() {
    const classes = VSStore.getClasses();
    const rowsData = getFilteredStudentAnalytics();
    const totalStudents = rowsData.length;
    const withAvg = rowsData.filter((r) => r.overallAvg !== null);
    const classAvg = withAvg.length
      ? (withAvg.reduce((s, r) => s + r.overallAvg, 0) / withAvg.length).toFixed(2)
      : '—';
    const avgCompletion = totalStudents
      ? Math.round(rowsData.reduce((s, r) => s + r.completionPercent, 0) / totalStudents)
      : 0;
    const totalSubs = rowsData.reduce((s, r) => s + r.submissions.length, 0);

    // Real score distribution histogram (5 bins on 10-point scale)
    const bins = [0, 0, 0, 0, 0];
    withAvg.forEach((r) => {
      const s = r.overallAvg;
      if (s <= 2) bins[0]++;
      else if (s <= 4) bins[1]++;
      else if (s <= 6) bins[2]++;
      else if (s <= 8) bins[3]++;
      else bins[4]++;
    });
    const maxBin = Math.max(1, ...bins);

    const chapterFilterInfo = ui.statsChapter
      ? studyChapters.find((c) => c.id === ui.statsChapter)
      : null;

    const tableRows = rowsData.map((a) => {
      const chDetail = chapterFilterInfo ? a.chapterDetails.find((d) => d.chapterId === chapterFilterInfo.id) : null;
      const statusKind = a.learningStatus === 'Hoàn thành tốt' ? 'green' : a.learningStatus === 'Cần hỗ trợ' ? 'red' : a.learningStatus === 'Đang học' ? 'blue' : 'neutral';
      return [
        '<button type="button" class="text-button" data-view-student-detail="' + escapeHtml(a.user.id) + '">' + escapeHtml(a.user.name) + '</button>',
        '<code>' + escapeHtml(a.studentCode) + '</code>',
        escapeHtml(a.classCode),
        chapterFilterInfo
          ? (chDetail.percent + '% (' + (chDetail.readDone ? 'Đã đọc' : 'Chưa xong') + ')')
          : `<div class="mini-progress"><span>${a.readCount}/${a.totalLessons} (${a.completionPercent}%)</span><progress max="100" value="${a.completionPercent}"></progress></div>`,
        String(a.readCount) + ' / ' + String(a.unreadCount),
        chapterFilterInfo
          ? (chDetail.quizScore10 !== null ? chDetail.quizScore10 + ' / 10' : '—')
          : (a.chapterQuizAvg !== null ? a.chapterQuizAvg : '—'),
        a.homeworkAvg !== null ? a.homeworkAvg : '—',
        a.examAvg !== null ? a.examAvg : '—',
        '<b>' + (a.overallAvg !== null ? a.overallAvg : '—') + '</b>',
        label(a.learningStatus, statusKind),
        button('Chi tiết', 'type="button" data-view-student-detail="' + escapeHtml(a.user.id) + '"', 'text-button')
      ];
    });

    return workspace(
      heading(
        'THỐNG KÊ HỌC TẬP THỰC TẾ',
        'Thống kê chi tiết từng sinh viên',
        'Mọi chỉ số tiến trình đọc bài, điểm trắc nghiệm, bài tập về nhà và kiểm tra được tổng hợp trực tiếp từ dữ liệu học tập thực tế (không dùng dữ liệu giả).',
        button('Xuất bảng CSV', 'type="button" data-export-stats-csv', 'btn btn-secondary', 'bars')
      ) +
      metrics([
        ['Sinh viên đang lọc', totalStudents, ui.statsClass ? 'Lớp ' + VSStore.classCodeOf(ui.statsClass) : 'Toàn hệ thống', 'people'],
        ['Điểm trung bình thật', classAvg, withAvg.length + ' sinh viên đã có điểm', 'bars'],
        ['Hoàn thành bài giảng TB', avgCompletion + '%', 'Trên tổng 13 bài giảng', 'courses'],
        ['Lượt nộp tự luận', totalSubs, 'Tổng BTVN + Bài kiểm tra đã nộp', 'exam']
      ]) +
      `<section class="card panel panel-spaced-bottom">
        <h2>Bộ lọc & Sắp xếp thống kê</h2>
        <div class="stats-filter-bar">
          ${select('statsClass', [['', 'Tất cả lớp học'], ...classes.map((c) => [c.id, c.code + ' – ' + c.name])], ui.statsClass, 'data-stats-class')}
          ${select('statsChapter', [['', 'Toàn bộ 13 chương'], ...studyChapters.map((c, i) => [c.id, 'Chương ' + (i + 1) + ': ' + c.title])], ui.statsChapter, 'data-stats-chapter')}
          ${input('statsSearch', 'Tìm theo tên hoặc mã sinh viên...', ui.statsSearch, 'search', 'data-stats-search')}
          ${select('statsSort', [['name', 'Sắp xếp: Tên A–Z'], ['avg-desc', 'Điểm TB: Cao → Thấp'], ['avg-asc', 'Điểm TB: Thấp → Cao'], ['progress-desc', 'Tiến độ đọc: Cao → Thấp']], ui.statsSort, 'data-stats-sort')}
        </div>
      </section>` +
      `<section class="card panel panel-spaced-bottom">
        <h2>Bảng thống kê chi tiết sinh viên (${rowsData.length})</h2>
        ${rowsData.length
          ? table(['Họ tên', 'Mã SV', 'Lớp', chapterFilterInfo ? 'Tiến độ chương lọc' : 'Tiến trình đọc', 'Đã đọc / Chưa đọc', chapterFilterInfo ? 'Điểm TN chương' : 'Điểm TN cuối chương', 'Điểm BTVN', 'Điểm kiểm tra', 'Điểm TB', 'Trạng thái', 'Chi tiết'], tableRows)
          : '<div class="empty"><p>Không tìm thấy sinh viên phù hợp bộ lọc.</p></div>'}
      </section>` +
      `<section class="card panel chart-card">
        <h2>Phân bố điểm trung bình thực tế (${withAvg.length} sinh viên có điểm)</h2>
        ${withAvg.length
          ? '<div class="bar-chart">' + bins.map((v, i) =>
            '<div class="bar-item"><div class="bar-track"><b>' + v + '</b><svg class="bar-fill" viewBox="0 0 37 116" role="img" aria-label="' + v + ' sinh viên"><rect x="0" y="' + (116 - Math.round((v / maxBin) * 116)) + '" width="37" height="' + Math.round((v / maxBin) * 116) + '" rx="5"></rect></svg></div><small>' + ['0–2', '>2–4', '>4–6', '>6–8', '>8–10'][i] + '</small></div>'
          ).join('') + '</div>'
          : '<p class="small">Chưa có sinh viên nào có điểm bài tập hoặc bài kiểm tra. Biểu đồ sẽ tự cập nhật ngay khi có kết quả thực tế.</p>'}
      </section>`
    );
  }

  function openStudentDetailModal(studentId) {
    const user = accounts().find((u) => u.id === studentId);
    if (!user) return;
    const a = VSStore.computeStudentAnalytics(user, studyChapters);
    const readList = a.chapterDetails.filter((d) => d.readDone);
    const unreadList = a.chapterDetails.filter((d) => !d.readDone);
    const homeworks = VSStore.getHomeworks();
    const exams = VSStore.getExams();

    const subRows = a.submissions.map((s) => {
      const item = (s.kind === 'exam' ? exams : homeworks).find((x) => x.id === s.targetId);
      const g = a.grades[s.id];
      return [
        escapeHtml(item?.title || s.targetId),
        label(s.kind === 'exam' ? 'Kiểm tra' : 'BTVN', 'neutral'),
        escapeHtml(fmtDateTime(s.submittedAt)),
        g ? label(g.score + ' / ' + (g.maxScore || 10), 'green') : label('Chờ chấm', 'orange'),
        escapeHtml(g?.comment || '—')
      ];
    });

    openDialog(
      '<h2>Hồ sơ học tập: ' + escapeHtml(user.name) + '</h2>' +
      `<p><b>Mã SV:</b> ${escapeHtml(a.studentCode)} · <b>Lớp:</b> ${escapeHtml(a.classCode)} – ${escapeHtml(a.className)} · <b>Trạng thái:</b> ${escapeHtml(a.learningStatus)}</p>` +
      `<div class="metrics metrics-spaced-top">
        <div class="card metric"><span>Tiến độ đọc</span><b>${a.completionPercent}%</b><small>${a.readCount}/13 bài đã đọc</small></div>
        <div class="card metric"><span>TB Trắc nghiệm</span><b>${a.chapterQuizAvg ?? '—'}</b><small>Thang 10</small></div>
        <div class="card metric"><span>TB BTVN</span><b>${a.homeworkAvg ?? '—'}</b><small>Tự luận PDF/Ảnh</small></div>
        <div class="card metric"><span>TB Kiểm tra</span><b>${a.examAvg ?? '—'}</b><small>Tự luận PDF/Ảnh</small></div>
      </div>` +
      '<div class="detail-scroll">' +
      '<h3>1. Tiến độ & Điểm trắc nghiệm 13 chương</h3>' +
      table(['Chương', 'Đọc (%)', 'Thời gian', 'Trắc nghiệm', 'Trạng thái'], a.chapterDetails.map((d, i) => [
        (i + 1) + '. ' + escapeHtml(d.title),
        d.percent + '%',
        studyTime(d.milliseconds),
        d.quizAttempted ? (d.quizBest + '/' + d.quizTotal + ' (' + d.quizScore10 + '/10)') : 'Chưa làm',
        label(d.readDone ? 'Đã đọc' : 'Chưa xong', d.readDone ? 'green' : 'neutral')
      ])) +
      '<p class="small small-spaced"><b>Đã đọc (' + readList.length + '):</b> ' + (readList.map((d) => escapeHtml(d.title)).join(', ') || 'Chưa có') + '</p>' +
      '<p class="small small-spaced"><b>Chưa đọc (' + unreadList.length + '):</b> ' + (unreadList.map((d) => escapeHtml(d.title)).join(', ') || 'Không còn') + '</p>' +
      '<h3>2. Lịch sử nộp BTVN, Bài kiểm tra & Nhận xét giảng viên</h3>' +
      (subRows.length ? table(['Bài tập / Kiểm tra', 'Loại', 'Nộp lúc', 'Điểm', 'Nhận xét GV'], subRows) : '<p class="small">Sinh viên chưa nộp BTVN hoặc Bài kiểm tra nào.</p>') +
      '</div>' +
      '<div class="toolbar">' + button('Đóng', 'type="button" data-close-dialog', 'btn btn-primary') + '</div>'
    );
  }

  function exportStatsCsv() {
    const rows = getFilteredStudentAnalytics();
    const header = ['Ho ten', 'Ma SV', 'Email', 'Lop', 'Bai da doc', 'Bai chua doc', 'Hoan thanh (%)', 'Diem TN cuoi chuong', 'Diem BTVN', 'Diem Kiem tra', 'Diem TB', 'Trang thai'];
    const lines = [header.join(',')];
    rows.forEach((a) => {
      const vals = [
        a.user.name, a.studentCode, a.user.email, a.classCode,
        a.readCount, a.unreadCount, a.completionPercent,
        a.chapterQuizAvg ?? '', a.homeworkAvg ?? '', a.examAvg ?? '', a.overallAvg ?? '', a.learningStatus
      ].map((v) => '"' + String(v).replace(/"/g, '""') + '"');
      lines.push(vals.join(','));
    });
    const blob = new Blob(['\uFEFF' + lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const linkEl = document.createElement('a');
    linkEl.href = url;
    linkEl.download = 'VectorSpace_ThongKe_SinhVien.csv';
    linkEl.click();
    setTimeout(() => URL.revokeObjectURL(url), 3000);
    toast('Đã xuất bảng thống kê CSV.');
  }

  // =========================================================================
  // 6. ADMIN: ACCOUNTS (WITH STUDENT CODE & CLASS), CLASSES, & EDITABLE PERMISSIONS
  // =========================================================================
  function renderAdminUsersHub() {
    const muc = params().get('muc') || '';
    const nav = '<nav class="local-links" aria-label="Quản trị hệ thống">' +
      link('admin-users', 'Tài khoản', 'local-link' + (!muc ? ' active' : '')) +
      link('admin-users', 'Quản lý lớp học', 'local-link' + (muc === 'lop-hoc' ? ' active' : ''), '', 'muc=lop-hoc') +
      link('admin-users', 'Phân quyền vai trò', 'local-link' + (muc === 'phan-quyen' ? ' active' : ''), '', 'muc=phan-quyen') +
      '</nav>';

    if (muc === 'lop-hoc') return workspace(renderAdminClasses(nav));
    if (muc === 'phan-quyen') return workspace(renderAdminPermissions(nav));
    return workspace(renderAdminAccounts(nav));
  }

  function renderAdminAccounts(nav) {
    const list = accounts();
    const classes = VSStore.getClasses();
    const statuses = { 'Hoạt động': 'green', 'Chờ duyệt': 'orange', 'Vô hiệu hóa': 'neutral', 'Từ chối': 'red' };
    const rows = list.map((user, index) => {
      const isStudent = user.role === roleNames.student;
      const prof = isStudent ? VSStore.getStudentProfile(user.id) : null;
      const codeCell = isStudent ? (prof?.studentCode ? '<code>' + escapeHtml(prof.studentCode) + '</code>' : label('Chưa cập nhật', 'orange')) : '—';
      const classCell = isStudent ? escapeHtml(VSStore.classCodeOf(prof?.classId)) : '—';
      const actions = user.status === 'Chờ duyệt'
        ? '<div class="row-actions">' +
          button('Duyệt', 'data-approve="' + index + '"', 'text-button') +
          button('Từ chối', 'data-reject="' + index + '"', 'text-button danger') +
          button('Sửa', 'data-edit="users:' + index + '"', 'text-button') + '</div>'
        : '<div class="row-actions">' +
          button('Chỉnh sửa', 'data-edit="users:' + index + '"', 'text-button') +
          button(user.status === 'Vô hiệu hóa' ? 'Mở khóa' : 'Khóa', 'data-toggle-lock-user="' + index + '"', 'text-button') +
          button('Xóa', 'data-delete-user="' + index + '"', 'text-button danger') + '</div>';
      return [
        escapeHtml(user.name),
        escapeHtml(user.email),
        label(user.role, user.role === roleNames.admin ? 'blue' : 'neutral'),
        codeCell,
        classCell,
        label(user.status, statuses[user.status] ?? 'neutral'),
        escapeHtml(fmtDateOnly(user.createdAt)),
        actions
      ];
    });

    return heading('QUẢN TRỊ TÀI KHOẢN', 'Quản lý tài khoản người dùng', 'Quản lý tài khoản, mã sinh viên, lớp học và trạng thái hoạt động. Mọi thao tác chỉnh sửa, khóa hoặc xóa thông tin Sinh viên và Giảng viên bắt buộc phải ghi rõ lý do chính đáng.',
      button('+ Thêm tài khoản', 'data-edit="users:-1"', 'btn btn-primary', 'plus')) + nav +
      '<section class="card panel"><h2>Danh sách tài khoản (' + list.length + ')</h2>' +
      '<div class="table-tools admin-user-tools">' +
      '<label class="search-box">' + icon('search', 19) + input('search', 'Tìm tên, email hoặc mã SV...', '', 'search', 'data-table-search aria-label="Tìm tài khoản"') + '</label>' +
      select('roleFilter', [['', 'Mọi vai trò'], ...accountRoles.map((r) => [r, r])], '', 'data-user-role-filter') +
      select('classFilter', [['', 'Mọi lớp học'], ...classes.map((c) => [c.code, c.code + ' – ' + c.name])], '', 'data-user-class-filter') +
      select('filter', [['', 'Mọi trạng thái'], ...accountStatuses.map((s) => [s, s])], '', 'data-table-filter') +
      '</div>' +
      table(['Họ tên', 'Email', 'Vai trò', 'Mã sinh viên', 'Lớp học', 'Trạng thái', 'Ngày đăng ký', 'Thao tác'], rows) +
      '</section>';
  }

  function renderAdminClasses(nav) {
    const classes = VSStore.getClasses();
    const allStudents = accounts().filter((u) => u.role === roleNames.student);
    const profiles = VSStore.getAllProfiles();
    const selectedId = ui.selectedClassId && classes.some((c) => c.id === ui.selectedClassId)
      ? ui.selectedClassId
      : classes[0]?.id || null;
    const selectedClass = classes.find((c) => c.id === selectedId) || null;

    const classRows = classes.map((c) => {
      const members = allStudents.filter((u) => profiles[u.id]?.classId === c.id);
      return [
        '<code>' + escapeHtml(c.code) + '</code>',
        button(escapeHtml(c.name), 'type="button" data-select-class="' + escapeHtml(c.id) + '"', 'text-button'),
        label(members.length + ' sinh viên', members.length ? 'blue' : 'neutral'),
        '<div class="row-actions">' +
        button('Thành viên', 'type="button" data-select-class="' + escapeHtml(c.id) + '"', 'text-button') +
        button('Sửa', 'type="button" data-edit-class="' + escapeHtml(c.id) + '"', 'text-button') +
        button('Xóa', 'type="button" data-delete-class="' + escapeHtml(c.id) + '"', 'text-button danger') +
        '</div>'
      ];
    });

    let memberPanel = '<section class="card panel"><p>Chọn một lớp học để xem và quản lý danh sách sinh viên.</p></section>';
    if (selectedClass) {
      const members = allStudents.filter((u) => profiles[u.id]?.classId === selectedClass.id);
      const nonMembers = allStudents.filter((u) => profiles[u.id]?.classId !== selectedClass.id);
      const otherClasses = classes.filter((c) => c.id !== selectedClass.id);

      memberPanel = `<section class="card panel">
        <div class="section-head">
          <div>
            <span class="badge">${escapeHtml(selectedClass.code)}</span>
            <h2>${escapeHtml(selectedClass.name)} (${members.length} sinh viên)</h2>
            <p class="small">${escapeHtml(selectedClass.description || '')}</p>
          </div>
        </div>
        ${nonMembers.length ? `<form id="add-student-to-class-form" data-class-id="${escapeHtml(selectedClass.id)}" class="inline-form">
          ${select('studentId', nonMembers.map((u) => [u.id, u.name + ' (' + (profiles[u.id]?.studentCode || 'Chưa có mã') + ' · ' + VSStore.classCodeOf(profiles[u.id]?.classId) + ')']), nonMembers[0].id)}
          ${button('Thêm vào lớp này', 'type="submit"', 'btn btn-secondary compact', 'plus')}
        </form>` : ''}
        ${members.length
          ? table(['Họ tên', 'Mã SV', 'Email', 'Chuyển lớp'], members.map((u) => {
            const prof = profiles[u.id];
            return [
              escapeHtml(u.name),
              '<code>' + escapeHtml(prof?.studentCode || 'Chưa có') + '</code>',
              escapeHtml(u.email),
              otherClasses.length
                ? `<div class="inline-transfer">
                    ${select('transferTo', [['', '— Chuyển sang lớp —'], ...otherClasses.map((oc) => [oc.id, oc.code])], '', `data-transfer-student="${escapeHtml(u.id)}"`)}
                  </div>`
                : '—'
            ];
          }))
          : '<div class="empty"><p>Chưa có sinh viên nào trong lớp này.</p></div>'}
      </section>`;
    }

    return heading('QUẢN TRỊ LỚP HỌC', 'Quản lý danh sách lớp học', 'Tạo lớp chuẩn (mã lớp duy nhất), chỉnh sửa, xem thành viên, thêm hoặc chuyển lớp cho sinh viên.',
      button('+ Tạo lớp mới', 'type="button" data-edit-class="new"', 'btn btn-primary', 'plus')) + nav +
      '<div class="split-layout"><section class="card panel"><h2>Danh sách lớp học (' + classes.length + ')</h2>' +
      table(['Mã lớp', 'Tên lớp', 'Sĩ số', 'Thao tác'], classRows) +
      '</section>' + memberPanel + '</div>';
  }

  function renderAdminPermissions(nav) {
    const current = VSStore.getPermissions();
    const editing = ui.permEditMode;
    const matrix = editing && ui.permDraft ? ui.permDraft : current;
    const roles = ['guest', 'student', 'teacher', 'admin'];

    const rows = VSStore.PERMISSION_DEFS.map((def) => [
      '<b>' + escapeHtml(def.label) + '</b>',
      ...roles.map((r) => {
        const forbidden = r === 'admin' && VSStore.FORBIDDEN_ADMIN_PERMS.has(def.key);
        const checked = forbidden ? false : Boolean(matrix[r]?.[def.key]);
        const locked = r === 'admin' && (VSStore.LOCKED_ADMIN_PERMS.has(def.key) || forbidden);
        if (!editing) {
          if (forbidden) return label(def.key === 'do_exercises' ? 'Không (Quyền SV)' : 'Không (Quyền GV)', 'neutral');
          return checked ? label('Có', 'green') : label('Không', 'neutral');
        }
        const lockLabel = def.key === 'do_exercises' ? 'Khóa (SV)' : 'Khóa (GV)';
        const tip = forbidden ? ' title="Quản trị viên không được phép sử dụng quyền học tập hoặc chuyên môn của Giảng viên"' : '';
        return `<label class="perm-check"${tip}><input type="checkbox" data-perm-cell="${r}:${def.key}" ${checked ? 'checked' : ''} ${locked ? 'disabled' : ''}><span>${forbidden ? lockLabel : (checked ? 'Có' : 'Không')}</span></label>`;
      })
    ]);

    const actions = editing
      ? '<div class="toolbar inline-toolbar">' +
        button('Lưu thay đổi quyền', 'type="button" data-perm-save', 'btn btn-primary', 'check') +
        button('Hủy', 'type="button" data-perm-cancel', 'btn btn-secondary') +
        button('Khôi phục mặc định', 'type="button" data-perm-reset', 'btn btn-secondary') +
        '</div>'
      : button('Sửa quyền trực tiếp', 'type="button" data-perm-edit', 'btn btn-primary', 'edit');

    return heading('PHÂN QUYỀN HỆ THỐNG', 'Bảng phân quyền theo 4 vai trò', 'Thay đổi trực tiếp quyền truy cập của từng vai trò. Quyền mới có hiệu lực ngay với thanh điều hướng và đường dẫn sau khi lưu và tải lại trang.', actions) +
      nav +
      '<div class="alert-banner info"><strong>Nguyên tắc tách biệt vai trò:</strong> Quản trị viên <b>không có quyền</b> chỉnh sửa/xóa bài tập, chấm điểm, soạn bài giảng hay các quyền chuyên môn của Giảng viên (đã khóa cố định <b>Không</b>). Mọi thao tác chỉnh sửa hoặc xóa thông tin Sinh viên và Giảng viên bắt buộc phải ghi rõ lý do chính đáng vào Nhật ký hoạt động.</div>' +
      '<section class="card panel permission-matrix"><h2>Ma trận quyền chức năng' + (editing ? ' (Đang chỉnh sửa)' : '') + '</h2>' +
      table(['Chức năng', 'Khách', 'Sinh viên', 'Giảng viên', 'Quản trị viên'], rows) +
      '</section>';
  }

  function openClassEditorDialog(classId) {
    const classes = VSStore.getClasses();
    const cls = classId === 'new' ? { id: '', code: '', name: '', description: '' } : classes.find((c) => c.id === classId);
    if (!cls) return;
    openDialog(
      '<h2>' + (classId === 'new' ? 'Tạo lớp học mới' : 'Chỉnh sửa lớp học') + '</h2>' +
      `<form id="class-editor-form" data-class-id="${escapeHtml(classId)}">` +
      field('Mã lớp (duy nhất)', input('code', 'Ví dụ: CNTT-K66A', cls.code, 'text', 'required maxlength="24"')) +
      field('Tên lớp học', input('name', 'Ví dụ: Công nghệ thông tin K66A', cls.name, 'text', 'required maxlength="100"')) +
      field('Mô tả', textarea('description', cls.description || '', 'placeholder="Thông tin bổ sung về lớp..."')) +
      '<div class="toolbar">' + button('Hủy', 'type="button" data-close-dialog') + button('Lưu lớp học', 'type="submit"', 'btn btn-primary', 'check') + '</div>' +
      '</form>'
    );
  }

  // =========================================================================
  // EVENT HANDLERS (DELEGATED FROM app.js)
  // =========================================================================
  async function handleClick(control, data) {
    // Open PDF viewer modal
    if (data.openPdf) {
      await openPdfModal(data.openPdf, data.pdfName);
      return true;
    }
    // Download any file from IndexedDB
    if (data.downloadFile) {
      const url = await VSFiles.getObjectUrl(data.downloadFile);
      if (!url) { toast('Không tìm thấy tệp để tải xuống.'); return true; }
      const a = document.createElement('a');
      a.href = url;
      a.download = data.fileName || 'file';
      a.click();
      return true;
    }
    // Zoom image modal
    if (data.zoomImage) {
      const url = await VSFiles.getObjectUrl(data.zoomImage);
      if (url) openDialog('<h2>Xem ảnh phóng lớn</h2><img class="modal-big-img" src="' + url + '" alt="Ảnh phóng lớn"><div class="toolbar">' + button('Đóng', 'type="button" data-close-dialog', 'btn btn-primary') + '</div>');
      return true;
    }
    // Student remove pending uploaded photo
    if (data.removeUpload) {
      const [key, idxStr] = data.removeUpload.split(':');
      const idx = Number(idxStr);
      if (ui.pendingUploads[key]) {
        ui.pendingUploads[key].splice(idx, 1);
        afterRender('Đã xóa ảnh khỏi danh sách nộp.');
      }
      return true;
    }
    // Student submit essay (homework or exam)
    if (data.submitEssay) {
      const [kind, targetId] = data.submitEssay.split(':');
      const key = kind + ':' + targetId;
      const imgs = ui.pendingUploads[key] || [];
      if (!imgs.length) { toast('Vui lòng tải lên ít nhất 1 ảnh chụp bài làm.'); return true; }
      openDialog(
        '<h2>Xác nhận nộp bài tự luận?</h2>' +
        '<p>Bạn đang nộp <b>' + imgs.length + ' ảnh</b> bài làm. Giảng viên sẽ xem trực tiếp các ảnh này để chấm điểm và nhận xét.</p>' +
        '<div class="toolbar">' + button('Kiểm tra lại', 'type="button" data-close-dialog') +
        button('Xác nhận nộp bài', `type="button" data-confirm-submit-essay="${escapeHtml(kind)}:${escapeHtml(targetId)}"`, 'btn btn-primary', 'check') + '</div>'
      );
      return true;
    }
    if (data.confirmSubmitEssay) {
      const [kind, targetId] = data.confirmSubmitEssay.split(':');
      const student = currentAccount();
      const key = kind + ':' + targetId;
      const imgs = ui.pendingUploads[key] || [];
      if (!student || !imgs.length) return true;
      const existing = VSStore.findSubmission(kind, targetId, student.id);
      const nowIso = new Date().toISOString();
      const history = Array.isArray(existing?.history) ? [...existing.history] : [];
      history.unshift({ submittedAt: nowIso, imageCount: imgs.length });
      const entry = {
        id: existing?.id || `${kind}:${targetId}:${student.id}`,
        kind,
        targetId,
        studentId: student.id,
        imageIds: imgs.map((x) => x.id),
        imageMeta: imgs.map((x) => ({ id: x.id, name: x.name, size: x.size, type: x.type })),
        submittedAt: nowIso,
        updatedAt: nowIso,
        status: 'Đã nộp',
        history
      };
      VSStore.upsertSubmission(entry);
      const item = (kind === 'exam' ? VSStore.getExams() : VSStore.getHomeworks()).find((x) => x.id === targetId);
      VSStore.pushNotification({
        recipientId: 'all',
        recipientRole: 'teacher',
        title: 'Sinh viên nộp bài: ' + (item?.title || 'Bài tự luận'),
        message: profileData().name + ' (' + (VSStore.getStudentProfile(student.id)?.studentCode || '') + ') vừa nộp ' + imgs.length + ' ảnh bài làm.',
        linkPage: 'grading',
        linkQuery: '',
        createdBy: student.id,
        type: 'submission'
      });
      activity('Nộp ' + (kind === 'exam' ? 'bài kiểm tra' : 'bài tập về nhà') + ' (' + imgs.length + ' ảnh)');
      document.querySelector('#dialog')?.close();
      afterRender('Nộp bài thành công! Đã gửi ' + imgs.length + ' ảnh cho giảng viên.');
      return true;
    }

    // 3D Lab switching
    if (data.lab3dGroup) {
      state.lab3dGroup = data.lab3dGroup;
      const list = data.lab3dGroup === 'all' ? VSLab3D.SCENARIOS : VSLab3D.SCENARIOS.filter((s) => s.group === data.lab3dGroup);
      if (list.length && !list.some((s) => s.id === state.lab3dScenario)) state.lab3dScenario = list[0].id;
      afterRender();
      return true;
    }
    if (data.lab3dSelect) {
      state.lab3dScenario = data.lab3dSelect;
      afterRender();
      return true;
    }

    // Teacher direct curriculum chapter edit
    if (data.directEditChapter) {
      ui.editingChapterId = data.directEditChapter;
      ui.editingChapterBlocks = null;
      afterRender();
      return true;
    }
    if ('cancelChapterEdit' in data) {
      ui.editingChapterId = null;
      ui.editingChapterBlocks = null;
      if (params().get('sua')) { location.replace(href('lesson-editor')); return true; }
      state.editorTab = 2;
      afterRender();
      return true;
    }
    if ('blockAdd' in data && Array.isArray(ui.editingChapterBlocks)) {
      syncBlockInputs();
      ui.editingChapterBlocks.push({ type: 'paragraph', text: '' });
      afterRender();
      return true;
    }
    if (data.blockRemove !== undefined && Array.isArray(ui.editingChapterBlocks)) {
      syncBlockInputs();
      ui.editingChapterBlocks.splice(Number(data.blockRemove), 1);
      afterRender();
      return true;
    }
    if (data.blockMove && Array.isArray(ui.editingChapterBlocks)) {
      syncBlockInputs();
      const [iStr, dStr] = data.blockMove.split(':');
      const i = Number(iStr), d = Number(dStr);
      if (ui.editingChapterBlocks[i] && ui.editingChapterBlocks[i + d]) {
        [ui.editingChapterBlocks[i], ui.editingChapterBlocks[i + d]] = [ui.editingChapterBlocks[i + d], ui.editingChapterBlocks[i]];
        afterRender();
      }
      return true;
    }
    if (data.togglePublishLesson !== undefined && canManage('editor-lessons')) {
      const list = saved('editor-lessons', []);
      const i = Number(data.togglePublishLesson);
      if (list[i]) {
        list[i].status = list[i].status === 'Đã xuất bản' ? 'Bản nháp' : 'Đã xuất bản';
        store('editor-lessons', list);
        afterRender(list[i].status === 'Đã xuất bản' ? 'Đã xuất bản bài giảng.' : 'Đã gỡ xuất bản về bản nháp.');
      }
      return true;
    }

    // Teacher homework/exam CRUD
    if (data.essayEdit) {
      const [kind, id] = data.essayEdit.split(':');
      openEssayEditorDialog(kind, id);
      return true;
    }
    if (data.essayToggle) {
      const [kind, id] = data.essayToggle.split(':');
      const list = kind === 'exam' ? VSStore.getExams() : VSStore.getHomeworks();
      const item = list.find((x) => x.id === id);
      if (item) {
        item.status = item.status === 'Đã xuất bản' ? 'Thu hồi' : 'Đã xuất bản';
        item.updatedAt = new Date().toISOString();
        if (kind === 'exam') VSStore.saveExams(list); else VSStore.saveHomeworks(list);
        if (item.status === 'Đã xuất bản') {
          VSStore.pushNotification({
            recipientId: 'all', recipientRole: 'student',
            title: (kind === 'exam' ? 'Bài kiểm tra mới: ' : 'Bài tập về nhà mới: ') + item.title,
            message: 'Giảng viên vừa xuất bản đề PDF. Hạn nộp: ' + fmtDateTime(item.dueDate || item.endTime),
            linkPage: kind === 'exam' ? 'exam-taking' : 'matrix-practice',
            linkQuery: kind === 'exam' ? '' : 'muc=bai-tap-ve-nha',
            createdBy: currentAccount()?.id || ''
          });
        }
        activity((item.status === 'Đã xuất bản' ? 'Xuất bản ' : 'Thu hồi ') + item.title);
        afterRender('Đã cập nhật trạng thái: ' + item.status);
      }
      return true;
    }
    if (data.essayDelete) {
      const [kind, id] = data.essayDelete.split(':');
      openDialog(
        '<h2>Xóa bài tự luận?</h2><p>Thao tác này sẽ xóa bài tập khỏi danh sách quản lý.</p><div class="toolbar">' +
        button('Hủy', 'type="button" data-close-dialog') +
        button('Xác nhận xóa', `type="button" data-confirm-essay-delete="${escapeHtml(kind)}:${escapeHtml(id)}"`, 'btn btn-danger') + '</div>'
      );
      return true;
    }
    if (data.confirmEssayDelete) {
      const [kind, id] = data.confirmEssayDelete.split(':');
      const list = (kind === 'exam' ? VSStore.getExams() : VSStore.getHomeworks()).filter((x) => x.id !== id);
      if (kind === 'exam') VSStore.saveExams(list); else VSStore.saveHomeworks(list);
      document.querySelector('#dialog')?.close();
      afterRender('Đã xóa bài khỏi danh sách.');
      return true;
    }

    // Teacher grading photo viewer controls
    if (data.gradePhotoStep) {
      ui.gradePhotoIndex += Number(data.gradePhotoStep);
      ui.gradePhotoZoom = 1;
      afterRender();
      return true;
    }
    if (data.gradePhotoIdx !== undefined) {
      ui.gradePhotoIndex = Number(data.gradePhotoIdx);
      ui.gradePhotoZoom = 1;
      afterRender();
      return true;
    }
    if (data.gradeZoom) {
      ui.gradePhotoZoom = Math.max(0.5, Math.min(2.5, ui.gradePhotoZoom + Number(data.gradeZoom)));
      const img = app.querySelector('.photo-zoom-stage img');
      if (img) img.dataset.zoom = String(ui.gradePhotoZoom);
      return true;
    }
    if (data.removeFbImg) {
      const [key, idxStr] = data.removeFbImg.split(':');
      const gForm = app.querySelector('#manual-grade-form');
      if (gForm && gForm.dataset.submissionId === key) {
        ui.gradeDrafts[key] = { score: gForm.elements.score?.value ?? '', comment: gForm.elements.comment?.value ?? '' };
      }
      if (ui.pendingFeedbackImgs[key]) {
        ui.pendingFeedbackImgs[key].splice(Number(idxStr), 1);
        afterRender();
      }
      return true;
    }

    // Teacher stats student detail & CSV export
    if (data.viewStudentDetail) {
      openStudentDetailModal(data.viewStudentDetail);
      return true;
    }
    if ('exportStatsCsv' in data) {
      exportStatsCsv();
      return true;
    }

    // Admin account lock/unlock, reject & delete (requires justified reason for Students & Teachers)
    function reasonFieldsHtml(placeholderText) {
      return field('Nhóm lý do chính đáng (bắt buộc)', select('reasonCategory', [['', '— Chọn nhóm lý do chính đáng —'], ...VSStore.ADMIN_REASON_CATEGORIES], '')) +
        field('Mô tả chi tiết lý do (tối thiểu 10 ký tự, ít nhất 3 từ)', textarea('reasonDetail', '', 'required minlength="10" placeholder="' + escapeHtml(placeholderText) + '"')) +
        '<p class="small reason-error" data-reason-error role="alert" aria-live="assertive" hidden></p>';
    }

    if (data.reject !== undefined && hasPerm('manage_accounts')) {
      const idx = Number(data.reject);
      const list = accounts();
      const target = list[idx];
      if (!target || target.status !== 'Chờ duyệt') return true;
      if (target.role === roleNames.student || target.role === roleNames.teacher) {
        openDialog(
          '<h2>Từ chối tài khoản ' + escapeHtml(target.name) + ' (' + escapeHtml(target.role) + ')</h2>' +
          '<p>Vui lòng ghi rõ lý do chính đáng khi từ chối tài khoản. Lý do sẽ được lưu vào Nhật ký hoạt động.</p>' +
          '<form id="admin-status-reason-form" data-user-index="' + idx + '" data-next-status="Từ chối" data-request-only="1">' +
          reasonFieldsHtml('Ví dụ: Thông tin đăng ký không khớp danh sách sinh viên/giảng viên của khoa...') +
          '<div class="toolbar">' + button('Hủy', 'type="button" data-close-dialog') +
          button('Xác nhận từ chối', 'type="submit"', 'btn btn-danger') + '</div></form>'
        );
        return true;
      }
      setAccountStatus(idx, 'Từ chối', true);
      return true;
    }

    if (data.toggleLockUser !== undefined && hasPerm('manage_accounts')) {
      const idx = Number(data.toggleLockUser);
      const list = accounts();
      const target = list[idx];
      if (!target) return true;
      if (target.id === currentAccount()?.id) { toast('Không thể tự khóa tài khoản đang đăng nhập.'); return true; }
      const nextStatus = target.status === 'Vô hiệu hóa' ? 'Hoạt động' : 'Vô hiệu hóa';
      if (target.role === roleNames.student || target.role === roleNames.teacher) {
        const actionLabel = nextStatus === 'Vô hiệu hóa' ? 'Khóa tài khoản' : 'Mở khóa tài khoản';
        openDialog(
          '<h2>' + actionLabel + ': ' + escapeHtml(target.name) + ' (' + escapeHtml(target.role) + ')</h2>' +
          '<p>Mọi thao tác thay đổi trạng thái tài khoản ' + escapeHtml(target.role) + ' bắt buộc phải có lý do chính đáng và sẽ được ghi nhận vào Nhật ký hoạt động.</p>' +
          '<form id="admin-status-reason-form" data-user-index="' + idx + '" data-next-status="' + escapeHtml(nextStatus) + '" data-request-only="0">' +
          reasonFieldsHtml(nextStatus === 'Vô hiệu hóa'
            ? 'Ví dụ: Tài khoản vi phạm quy chế học tập hoặc cần tạm khóa theo yêu cầu xác minh...'
            : 'Ví dụ: Đã hoàn tất xác minh danh tính theo yêu cầu của sinh viên/giảng viên...') +
          '<div class="toolbar">' + button('Hủy', 'type="button" data-close-dialog') +
          button('Xác nhận ' + actionLabel.toLowerCase(), 'type="submit"', nextStatus === 'Vô hiệu hóa' ? 'btn btn-danger' : 'btn btn-primary') + '</div></form>'
        );
        return true;
      }
      setAccountStatus(idx, nextStatus);
      return true;
    }
    if (data.deleteUser !== undefined && hasPerm('manage_accounts')) {
      const idx = Number(data.deleteUser);
      const list = accounts();
      const target = list[idx];
      if (!target) return true;
      if (target.id === currentAccount()?.id) { toast('Không thể tự xóa tài khoản đang đăng nhập.'); return true; }
      const needsReason = target.role === roleNames.student || target.role === roleNames.teacher;
      if (needsReason) {
        openDialog(
          '<h2>Xóa tài khoản ' + escapeHtml(target.name) + ' (' + escapeHtml(target.role) + ')?</h2>' +
          '<div class="alert-banner warning"><strong>Yêu cầu bắt buộc:</strong> Xóa tài khoản ' + escapeHtml(target.role) + ' không thể hoàn tác. Quản trị viên bắt buộc phải nêu rõ lý do chính đáng để lưu vĩnh viễn vào Nhật ký hoạt động.</div>' +
          '<form id="admin-delete-user-form" data-user-index="' + idx + '">' +
          reasonFieldsHtml('Ví dụ: Tài khoản đăng ký trùng lặp đã được sinh viên/giảng viên xác nhận hủy bỏ...') +
          '<div class="toolbar">' + button('Hủy', 'type="button" data-close-dialog') +
          button('Xác nhận xóa tài khoản', 'type="submit"', 'btn btn-danger') + '</div></form>'
        );
        return true;
      }
      openDialog(
        '<h2>Xóa tài khoản ' + escapeHtml(target.name) + '?</h2>' +
        '<p>Hành động không thể hoàn tác.</p>' +
        '<div class="toolbar">' + button('Hủy', 'type="button" data-close-dialog') +
        button('Xác nhận xóa', 'type="button" data-confirm-delete-user="' + idx + '"', 'btn btn-danger') + '</div>'
      );
      return true;
    }
    if (data.confirmDeleteUser !== undefined && hasPerm('manage_accounts')) {
      const idx = Number(data.confirmDeleteUser);
      const list = accounts();
      const target = list[idx];
      if (target) {
        if (target.role === roleNames.student || target.role === roleNames.teacher) {
          toast('Xóa tài khoản Sinh viên/Giảng viên bắt buộc phải nhập lý do chính đáng.');
          return true;
        }
        list.splice(idx, 1);
        if (!list.some((u) => u.role === roleNames.admin && u.status === 'Hoạt động')) {
          toast('Phải giữ ít nhất một quản trị viên hoạt động.');
          return true;
        }
        VSStore.deleteStudentProfile(target.id);
        document.querySelector('#dialog')?.close();
        commitAccounts(list, 'Đã xóa tài khoản ' + target.email);
      }
      return true;
    }

    // Admin classes CRUD
    if (data.selectClass) {
      ui.selectedClassId = data.selectClass;
      afterRender();
      return true;
    }
    if (data.editClass) {
      openClassEditorDialog(data.editClass);
      return true;
    }
    if (data.deleteClass && hasPerm('manage_classes')) {
      const cid = data.deleteClass;
      const profiles = VSStore.getAllProfiles();
      const hasMembers = Object.values(profiles).some((p) => p.classId === cid);
      const hasHw = VSStore.getHomeworks().some((h) => (h.targetClassIds || []).includes(cid));
      const hasEx = VSStore.getExams().some((e) => (e.targetClassIds || []).includes(cid));
      if (hasMembers || hasHw || hasEx) {
        toast('Không thể xóa lớp vì vẫn còn sinh viên hoặc bài tập/kiểm tra phụ thuộc.');
        return true;
      }
      openDialog(
        '<h2>Xóa lớp học này?</h2><p>Lớp không còn dữ liệu phụ thuộc và có thể xóa an toàn.</p><div class="toolbar">' +
        button('Hủy', 'type="button" data-close-dialog') +
        button('Xác nhận xóa', 'type="button" data-confirm-delete-class="' + escapeHtml(cid) + '"', 'btn btn-danger') + '</div>'
      );
      return true;
    }
    if (data.confirmDeleteClass && hasPerm('manage_classes')) {
      const cid = data.confirmDeleteClass;
      const next = VSStore.getClasses().filter((c) => c.id !== cid);
      VSStore.saveClasses(next);
      if (ui.selectedClassId === cid) ui.selectedClassId = next[0]?.id || null;
      activity('Xóa lớp học');
      document.querySelector('#dialog')?.close();
      afterRender('Đã xóa lớp học.');
      return true;
    }

    // Admin permissions editing
    if ('permEdit' in data && hasPerm('edit_permissions')) {
      ui.permEditMode = true;
      ui.permDraft = JSON.parse(JSON.stringify(VSStore.getPermissions()));
      afterRender();
      return true;
    }
    if ('permCancel' in data) {
      ui.permEditMode = false;
      ui.permDraft = null;
      afterRender('Đã hủy thay đổi phân quyền.');
      return true;
    }
    if ('permReset' in data && hasPerm('edit_permissions')) {
      ui.permDraft = JSON.parse(JSON.stringify(VSStore.DEFAULT_PERMISSIONS));
      afterRender('Đã khôi phục quyền mặc định (nhấn Lưu để áp dụng).');
      return true;
    }
    if ('permSave' in data && hasPerm('edit_permissions')) {
      openDialog(
        '<h2>Xác nhận cập nhật bảng phân quyền?</h2>' +
        '<p>Quyền mới sẽ lập tức áp dụng cho thanh điều hướng và khả năng truy cập chức năng của các vai trò.</p>' +
        '<div class="toolbar">' + button('Hủy', 'type="button" data-close-dialog') +
        button('Lưu bảng quyền', 'type="button" data-confirm-perm-save', 'btn btn-primary', 'check') + '</div>'
      );
      return true;
    }
    if ('confirmPermSave' in data && hasPerm('edit_permissions')) {
      if (ui.permDraft) VSStore.savePermissions(ui.permDraft);
      ui.permEditMode = false;
      ui.permDraft = null;
      activity('Cập nhật bảng phân quyền theo vai trò');
      document.querySelector('#dialog')?.close();
      afterRender('Đã lưu bảng phân quyền thành công.');
      return true;
    }

    return false;
  }

  function syncBlockInputs() {
    if (!Array.isArray(ui.editingChapterBlocks)) return;
    app.querySelectorAll('[data-block-type]').forEach((el) => {
      const idx = Number(el.dataset.blockType);
      if (ui.editingChapterBlocks[idx]) ui.editingChapterBlocks[idx].type = el.value;
    });
    app.querySelectorAll('[data-block-text]').forEach((el) => {
      const idx = Number(el.dataset.blockText);
      if (ui.editingChapterBlocks[idx]) ui.editingChapterBlocks[idx].text = el.value;
    });
    app.querySelectorAll('[data-block-geo]').forEach((el) => {
      const idx = Number(el.dataset.blockGeo);
      if (ui.editingChapterBlocks[idx]) ui.editingChapterBlocks[idx].geometry = el.value;
    });
  }

  async function handleChange(el) {
    // Student multi-photo upload
    if (el.hasAttribute('data-upload-photos') && el.files?.length) {
      const key = el.dataset.uploadPhotos;
      if (!ui.pendingUploads[key]) ui.pendingUploads[key] = [];
      let added = 0;
      for (const file of Array.from(el.files)) {
        if (!file.type.startsWith('image/')) continue;
        const meta = await VSFiles.saveFile(file, { prefix: 'subimg', name: file.name, type: file.type });
        ui.pendingUploads[key].push(meta);
        added++;
      }
      if (added) afterRender('Đã thêm ' + added + ' ảnh bài làm.');
      else toast('Chỉ chấp nhận tệp hình ảnh (JPG, PNG, WEBP).');
      return true;
    }

    // Teacher feedback image upload
    if (el.hasAttribute('data-upload-feedback-imgs') && el.files?.length) {
      const key = el.dataset.uploadFeedbackImgs;
      const gForm = el.closest('form');
      if (gForm) {
        ui.gradeDrafts[key] = { score: gForm.elements.score?.value ?? '', comment: gForm.elements.comment?.value ?? '' };
      }
      if (!ui.pendingFeedbackImgs[key]) ui.pendingFeedbackImgs[key] = [];
      for (const file of Array.from(el.files)) {
        if (!file.type.startsWith('image/')) continue;
        const meta = await VSFiles.saveFile(file, { prefix: 'fbimg', name: file.name, type: file.type });
        ui.pendingFeedbackImgs[key].push(meta);
      }
      afterRender('Đã đính kèm ảnh nhận xét.');
      return true;
    }

    // Teacher editor live preview for 2D / 3D / Both
    if (el.hasAttribute('data-editor-display-mode') || el.hasAttribute('data-editor-model2d') || el.hasAttribute('data-editor-demo')) {
      const form = el.form;
      const preview = app.querySelector('[data-editor-preview]');
      if (form && preview) {
        preview.innerHTML = renderEditorPreview(form.elements.displayMode.value, form.elements.model2d.value, form.elements.demo.value);
        VSViz2D.mountAll(preview);
        bindDiagrams();
      }
      return true;
    }

    // Direct chapter editor preview
    if (el.hasAttribute('data-chapter-display-mode') || el.hasAttribute('data-chapter-m2d')) {
      const form = el.form;
      const preview = app.querySelector('[data-chapter-preview]');
      if (form && preview) {
        preview.innerHTML = renderEditorPreview(form.elements.displayMode.value, form.elements.customModel2d.value, 'matrix');
        VSViz2D.mountAll(preview);
        bindDiagrams();
      }
      return true;
    }
    if (el.hasAttribute('data-block-type')) {
      syncBlockInputs();
      afterRender();
      return true;
    }

    // Essay assignment targetType toggle in dialog
    if (el.hasAttribute('data-target-type-select')) {
      const dialog = el.closest('form');
      dialog.querySelector('[data-target-box="classes"]').hidden = el.value !== 'classes';
      dialog.querySelector('[data-target-box="students"]').hidden = el.value !== 'students';
      return true;
    }

    // Grading filters
    if (el.hasAttribute('data-grade-filter-kind')) { ui.gradeFilterKind = el.value; ui.gradePhotoIndex = 0; afterRender(); return true; }
    if (el.hasAttribute('data-grade-filter-status')) { ui.gradeFilterStatus = el.value; ui.gradePhotoIndex = 0; afterRender(); return true; }

    // Stats filters
    if (el.hasAttribute('data-stats-class')) { ui.statsClass = el.value; afterRender(); return true; }
    if (el.hasAttribute('data-stats-chapter')) { ui.statsChapter = el.value; afterRender(); return true; }
    if (el.hasAttribute('data-stats-sort')) { ui.statsSort = el.value; afterRender(); return true; }

    // Admin user role/class filter
    if (el.hasAttribute('data-user-role-filter') || el.hasAttribute('data-user-class-filter')) {
      applyAdminUserFilters();
      return true;
    }

    // Admin class student transfer (requires justified reason)
    if (el.hasAttribute('data-transfer-student') && el.value && hasPerm('manage_classes')) {
      const stuId = el.dataset.transferStudent;
      const newClassId = el.value;
      const stu = accounts().find((u) => u.id === stuId);
      el.value = '';
      openDialog(
        '<h2>Chuyển lớp cho sinh viên ' + escapeHtml(stu?.name || stuId) + '</h2>' +
        '<p>Chuyển sang lớp: <b>' + escapeHtml(VSStore.classCodeOf(newClassId)) + '</b>. Thay đổi thông tin lớp của sinh viên bắt buộc phải ghi rõ lý do chính đáng.</p>' +
        '<form id="admin-transfer-reason-form" data-student-id="' + escapeHtml(stuId) + '" data-class-id="' + escapeHtml(newClassId) + '">' +
        field('Nhóm lý do chính đáng (bắt buộc)', select('reasonCategory', [['', '— Chọn nhóm lý do chính đáng —'], ...VSStore.ADMIN_REASON_CATEGORIES], 'Điều chuyển lớp / phân công công tác')) +
        field('Mô tả chi tiết lý do (tối thiểu 10 ký tự, ít nhất 3 từ)', textarea('reasonDetail', '', 'required minlength="10" placeholder="Ví dụ: Điều chuyển theo đơn xin đổi lớp đã được khoa phê duyệt..."')) +
        '<p class="small reason-error" data-reason-error role="alert" aria-live="assertive" hidden></p>' +
        '<div class="toolbar">' + button('Hủy', 'type="button" data-close-dialog') +
        button('Xác nhận chuyển lớp', 'type="submit"', 'btn btn-primary', 'check') + '</div></form>'
      );
      return true;
    }

    // Admin permission matrix checkbox
    if (el.hasAttribute('data-perm-cell') && ui.permDraft) {
      const [role, permKey] = el.dataset.permCell.split(':');
      if (role === 'admin' && VSStore.FORBIDDEN_ADMIN_PERMS.has(permKey)) {
        el.checked = false;
        toast('Quản trị viên không được phép cấp các quyền chuyên môn của Giảng viên.');
        return true;
      }
      ui.permDraft[role][permKey] = el.checked;
      const span = el.closest('label')?.querySelector('span');
      if (span) span.textContent = el.checked ? 'Có' : 'Không';
      return true;
    }

    return false;
  }

  function handleInput(el) {
    if (el.hasAttribute('data-stats-search')) {
      ui.statsSearch = el.value;
      // Preserve focus position cleanly by re-rendering only when needed or applying live filter
      const pos = el.selectionStart;
      render();
      const inp = app.querySelector('[data-stats-search]');
      if (inp) { inp.focus(); inp.setSelectionRange(pos, pos); }
      return true;
    }
    return false;
  }

  function applyAdminUserFilters() {
    const panel = app.querySelector('.admin-user-tools')?.closest('section');
    if (!panel) return;
    const search = (panel.querySelector('[data-table-search]')?.value || '').trim().toLocaleLowerCase('vi');
    const status = panel.querySelector('[data-table-filter]')?.value || '';
    const role = panel.querySelector('[data-user-role-filter]')?.value || '';
    const cls = panel.querySelector('[data-user-class-filter]')?.value || '';
    let shown = 0;
    for (const row of panel.querySelectorAll('.data-table tbody tr')) {
      const cells = row.querySelectorAll('th, td');
      const text = row.textContent.toLocaleLowerCase('vi');
      const roleCell = cells[2]?.textContent.trim() || '';
      const classCell = cells[4]?.textContent.trim() || '';
      const statusCell = cells[5]?.textContent.trim() || '';
      const match = text.includes(search) && (!role || roleCell === role) && (!cls || classCell === cls) && (!status || statusCell === status);
      row.hidden = !match;
      if (match) shown++;
    }
    let empty = panel.querySelector('.filtered-empty');
    if (!shown && !empty) {
      empty = document.createElement('p');
      empty.className = 'filtered-empty';
      empty.textContent = 'Không tìm thấy tài khoản phù hợp.';
      panel.querySelector('.table-scroll').after(empty);
    }
    if (empty) empty.hidden = Boolean(shown);
  }

  async function handleSubmit(form, data, submitter) {
    // 1. Direct curriculum chapter edit submit
    if (form.id === 'direct-chapter-form' && hasPerm('author_lessons')) {
      syncBlockInputs();
      const chapterId = form.dataset.chapterId;
      const splitLines = (txt) => String(txt || '').split('\n').map((s) => s.trim()).filter(Boolean);
      const patch = {
        title: String(data.title || '').trim(),
        description: String(data.description || '').trim(),
        objectives: splitLines(data.objectives),
        foundation: String(data.foundation || '').trim(),
        definitions: splitLines(data.definitions),
        applications: splitLines(data.applications),
        summary: splitLines(data.summary),
        displayMode: ['2d', '3d', 'both'].includes(data.displayMode) ? data.displayMode : 'both',
        customModel2d: data.customModel2d || 'vec_add',
        published: form.elements.published?.checked !== false,
        content: (ui.editingChapterBlocks || []).filter((b) => b.type === 'model' || String(b.text || '').trim()),
        updatedBy: currentAccount()?.id || ''
      };
      if (!patch.title || !patch.content.length) {
        toast('Tiêu đề và nội dung bài học không được để trống.');
        return true;
      }
      VSStore.saveLessonOverride(chapterId, patch);
      activity('Chỉnh sửa trực tiếp bài giảng: ' + patch.title);
      ui.editingChapterId = null;
      ui.editingChapterBlocks = null;
      if (params().get('sua')) {
        location.replace(href('lesson-view', 'bai=' + chapterId));
        return true;
      }
      state.editorTab = 2;
      afterRender('Đã lưu thay đổi bài giảng và đồng bộ sang khu vực sinh viên!');
      return true;
    }

    // 2. Teacher supplemental lesson editor (2D / 3D / Both)
    if (form.id === 'editor-form' && hasPerm('author_lessons')) {
      const title = String(data.title || '').trim();
      const body = String(data.body || '').trim();
      if (!title || !body) { toast('Nhập đầy đủ tiêu đề và nội dung bài giảng.'); return true; }
      const list = saved('editor-lessons', []);
      const chMatch = studyChapters.find((c) => c.title === data.chapter);
      const lesson = {
        id: (state.draft >= 0 && list[state.draft]?.id) || VSStore.newId('les'),
        title,
        chapter: data.chapter,
        chapterId: chMatch?.id || '',
        objectives: String(data.objectives || '').trim(),
        body,
        formula: String(data.formula || '').trim(),
        example: String(data.example || '').trim(),
        demo: data.demo || 'matrix',
        model2d: data.model2d || 'vec_add',
        displayMode: ['2d', '3d', 'both'].includes(data.displayMode) ? data.displayMode : 'both',
        status: submitter?.value === 'Đã xuất bản' ? 'Đã xuất bản' : 'Bản nháp',
        updatedAt: new Date().toISOString()
      };
      if (state.draft >= 0 && list[state.draft]) list[state.draft] = lesson;
      else { list.push(lesson); state.draft = list.length - 1; }
      store('editor-lessons', list);
      activity('Lưu bài giảng: ' + title);
      state.editorTab = 1;
      afterRender(lesson.status === 'Đã xuất bản' ? 'Đã xuất bản bài giảng!' : 'Đã lưu bản nháp bài giảng.');
      return true;
    }

    // 3. Teacher Homework / Exam PDF editor submit
    if (form.id === 'essay-editor-form' && hasPerm('manage_assignments')) {
      const kind = form.dataset.kind;
      const id = form.dataset.id;
      const isExam = kind === 'exam';
      const list = isExam ? VSStore.getExams() : VSStore.getHomeworks();
      const existing = id !== 'new' ? list.find((x) => x.id === id) : null;

      const title = String(data.title || '').trim();
      const description = String(data.description || '').trim();
      if (!title || !description) { toast('Vui lòng nhập tiêu đề và mô tả bài.'); return true; }

      let pdfFileId = existing?.pdfFileId || '';
      let pdfFileName = existing?.pdfFileName || '';
      const fileInput = form.elements.pdfFile;
      if (fileInput?.files?.length) {
        const pdf = fileInput.files[0];
        if (pdf.type !== 'application/pdf' && !pdf.name.toLowerCase().endsWith('.pdf')) {
          toast('Vui lòng chọn tệp định dạng PDF (.pdf).');
          return true;
        }
        const savedMeta = await VSFiles.saveFile(pdf, { prefix: 'pdf', name: pdf.name, type: 'application/pdf' });
        pdfFileId = savedMeta.id;
        pdfFileName = savedMeta.name;
      } else if (!pdfFileId && form.elements.autoPdf?.checked) {
        const blob = VSFiles.createSimplePdfBlob(title, [
          'Chuong / Pham vi: ' + (data.chapter || 'Dai so tuyen tinh'),
          'Thang diem: ' + (data.maxScore || 10),
          'Han nop: ' + (data.dueDate || ''),
          '',
          'NOI DUNG DE BAI:',
          ...description.split('\n')
        ]);
        const safeName = title.replace(/[^a-zA-Z0-9_-]+/g, '_').slice(0, 32) + '.pdf';
        const savedMeta = await VSFiles.saveFile(blob, { prefix: 'pdf', name: safeName, type: 'application/pdf' });
        pdfFileId = savedMeta.id;
        pdfFileName = savedMeta.name;
      }

      if (!pdfFileId) { toast('Vui lòng tải file PDF đề bài.'); return true; }

      const fd = new FormData(form);
      const targetClassIds = fd.getAll('targetClassIds');
      const targetStudentIds = fd.getAll('targetStudentIds');
      if (data.targetType === 'classes' && !targetClassIds.length) { toast('Chọn ít nhất một lớp nhận bài.'); return true; }
      if (data.targetType === 'students' && !targetStudentIds.length) { toast('Chọn ít nhất một sinh viên nhận bài.'); return true; }

      const record = {
        id: existing?.id || VSStore.newId(isExam ? 'exam' : 'hw'),
        title,
        description,
        chapter: String(data.chapter || '').trim(),
        pdfFileId,
        pdfFileName,
        targetType: data.targetType || 'classes',
        targetClassIds,
        targetStudentIds,
        startTime: isExam ? data.startTime : undefined,
        endTime: isExam ? data.endTime : undefined,
        dueDate: data.dueDate,
        maxScore: Number(data.maxScore) || 10,
        status: data.status || 'Đã xuất bản',
        createdBy: existing?.createdBy || currentAccount()?.id || '',
        createdAt: existing?.createdAt || new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };

      if (existing) {
        const idx = list.findIndex((x) => x.id === existing.id);
        list[idx] = record;
      } else {
        list.unshift(record);
      }
      if (isExam) VSStore.saveExams(list); else VSStore.saveHomeworks(list);

      if (record.status === 'Đã xuất bản') {
        VSStore.pushNotification({
          recipientId: 'all',
          recipientRole: 'student',
          title: (isExam ? 'Bài kiểm tra mới: ' : 'Bài tập về nhà mới: ') + record.title,
          message: 'Đã có đề bài PDF mới. Hạn nộp: ' + fmtDateTime(record.dueDate),
          linkPage: isExam ? 'exam-taking' : 'matrix-practice',
          linkQuery: isExam ? '' : 'muc=bai-tap-ve-nha',
          createdBy: currentAccount()?.id || ''
        });
      }
      activity((existing ? 'Cập nhật ' : 'Tạo ') + (isExam ? 'bài kiểm tra: ' : 'BTVN: ') + record.title);
      document.querySelector('#dialog')?.close();
      afterRender('Đã lưu ' + (isExam ? 'bài kiểm tra' : 'bài tập về nhà') + ' thành công!');
      return true;
    }

    // 4. Teacher manual grade submit
    if (form.id === 'manual-grade-form' && hasPerm('grade_submissions')) {
      const subId = form.dataset.submissionId;
      const maxScore = Number(form.dataset.maxScore) || 10;
      const score = Number(data.score);
      const comment = String(data.comment || '').trim();
      if (!Number.isFinite(score) || score < 0 || score > maxScore) {
        toast('Điểm phải nằm trong khoảng 0 đến ' + maxScore + '.');
        return true;
      }
      const subs = VSStore.getSubmissions();
      const sub = subs.find((s) => s.id === subId);
      if (!sub) return true;

      const fbImgs = ui.pendingFeedbackImgs[subId] || [];
      delete ui.gradeDrafts[subId];
      VSStore.saveGrade(subId, {
        submissionId: subId,
        studentId: sub.studentId,
        kind: sub.kind,
        targetId: sub.targetId,
        score,
        maxScore,
        comment,
        feedbackImageIds: fbImgs.map((x) => x.id),
        gradedBy: currentAccount()?.id || '',
        gradedAt: new Date().toISOString()
      });
      sub.status = 'Đã chấm';
      VSStore.saveSubmissions(subs);

      const item = (sub.kind === 'exam' ? VSStore.getExams() : VSStore.getHomeworks()).find((x) => x.id === sub.targetId);
      VSStore.pushNotification({
        recipientId: sub.studentId,
        recipientRole: '',
        title: 'Đã có điểm: ' + (item?.title || 'Bài tự luận'),
        message: 'Giảng viên chấm ' + score + '/' + maxScore + ' điểm. Nhận xét: ' + comment.slice(0, 120),
        linkPage: sub.kind === 'exam' ? 'exam-taking' : 'matrix-practice',
        linkQuery: sub.kind === 'exam' ? '' : 'muc=bai-tap-ve-nha',
        createdBy: currentAccount()?.id || '',
        type: 'grade'
      });
      activity('Chấm bài ' + (item?.title || subId) + ' (' + score + '/' + maxScore + ')');
      afterRender('Đã chấm điểm và gửi kết quả + thông báo cho sinh viên!');
      return true;
    }

    // 5. Admin Class editor submit
    if (form.id === 'class-editor-form' && hasPerm('manage_classes')) {
      const classId = form.dataset.classId;
      const code = String(data.code || '').trim().toUpperCase();
      const name = String(data.name || '').trim();
      const description = String(data.description || '').trim();
      if (!code || !name) { toast('Nhập đầy đủ mã lớp và tên lớp.'); return true; }
      const classes = VSStore.getClasses();
      if (classes.some((c) => c.id !== classId && c.code.toUpperCase() === code)) {
        toast('Mã lớp "' + code + '" đã tồn tại! Không cho phép trùng mã lớp.');
        return true;
      }
      if (classId === 'new') {
        const created = { id: 'CLS-' + code.replace(/[^A-Z0-9_-]/g, ''), code, name, description, createdAt: new Date().toISOString() };
        classes.push(created);
        ui.selectedClassId = created.id;
      } else {
        const idx = classes.findIndex((c) => c.id === classId);
        if (idx >= 0) classes[idx] = { ...classes[idx], code, name, description };
      }
      VSStore.saveClasses(classes);
      activity((classId === 'new' ? 'Tạo lớp ' : 'Sửa lớp ') + code);
      document.querySelector('#dialog')?.close();
      afterRender('Đã lưu thông tin lớp học ' + code + '.');
      return true;
    }

    // 6. Admin add student into class (requires justified reason)
    if (form.id === 'add-student-to-class-form' && hasPerm('manage_classes')) {
      const classId = form.dataset.classId;
      const stuId = data.studentId;
      const stu = accounts().find((u) => u.id === stuId);
      openDialog(
        '<h2>Xếp lớp cho sinh viên ' + escapeHtml(stu?.name || stuId) + '</h2>' +
        '<p>Chuyển vào lớp: <b>' + escapeHtml(VSStore.classCodeOf(classId)) + '</b>. Thay đổi lớp học của sinh viên bắt buộc phải có lý do chính đáng.</p>' +
        '<form id="admin-transfer-reason-form" data-student-id="' + escapeHtml(stuId) + '" data-class-id="' + escapeHtml(classId) + '">' +
        field('Nhóm lý do chính đáng (bắt buộc)', select('reasonCategory', [['', '— Chọn nhóm lý do chính đáng —'], ...VSStore.ADMIN_REASON_CATEGORIES], 'Điều chuyển lớp / phân công công tác')) +
        field('Mô tả chi tiết lý do (tối thiểu 10 ký tự, ít nhất 3 từ)', textarea('reasonDetail', '', 'required minlength="10" placeholder="Ví dụ: Xếp lớp theo danh sách phân bổ sinh viên đầu học kỳ..."')) +
        '<p class="small reason-error" data-reason-error role="alert" aria-live="assertive" hidden></p>' +
        '<div class="toolbar">' + button('Hủy', 'type="button" data-close-dialog') +
        button('Xác nhận xếp lớp', 'type="submit"', 'btn btn-primary', 'check') + '</div></form>'
      );
      return true;
    }

    // 7. Admin confirmed delete student/teacher with mandatory valid reason
    if (form.id === 'admin-delete-user-form' && hasPerm('manage_accounts')) {
      const idx = Number(form.dataset.userIndex);
      const check = VSStore.validateAdminReason(data.reasonCategory, data.reasonDetail);
      const errEl = form.querySelector('[data-reason-error]');
      if (!check.ok) {
        if (errEl) { errEl.textContent = check.error; errEl.hidden = false; }
        toast(check.error);
        return true;
      }
      const list = accounts();
      const target = list[idx];
      if (!target) return true;
      if (target.id === currentAccount()?.id) { toast('Không thể tự xóa tài khoản đang đăng nhập.'); return true; }
      list.splice(idx, 1);
      if (!list.some((u) => u.role === roleNames.admin && u.status === 'Hoạt động')) {
        toast('Phải giữ ít nhất một quản trị viên hoạt động.');
        return true;
      }
      VSStore.deleteStudentProfile(target.id);
      document.querySelector('#dialog')?.close();
      commitAccounts(list, 'Xóa tài khoản ' + target.role + ' ' + target.email + ' — Lý do: ' + check.formatted);
      return true;
    }

    // 8. Admin confirmed lock/unlock/reject student/teacher with mandatory valid reason
    if (form.id === 'admin-status-reason-form' && hasPerm('manage_accounts')) {
      const idx = Number(form.dataset.userIndex);
      const nextStatus = form.dataset.nextStatus;
      const requestOnly = form.dataset.requestOnly === '1';
      const check = VSStore.validateAdminReason(data.reasonCategory, data.reasonDetail);
      const errEl = form.querySelector('[data-reason-error]');
      if (!check.ok) {
        if (errEl) { errEl.textContent = check.error; errEl.hidden = false; }
        toast(check.error);
        return true;
      }
      const target = accounts()[idx];
      if (target) {
        VSStore.pushNotification({
          recipientId: target.id,
          recipientRole: '',
          title: 'Trạng thái tài khoản đã được cập nhật: ' + nextStatus,
          message: 'Lý do: ' + check.formatted,
          page: 'profile',
          query: ''
        });
      }
      document.querySelector('#dialog')?.close();
      setAccountStatus(idx, nextStatus, requestOnly, check.formatted);
      return true;
    }

    // 9. Admin confirmed class transfer with mandatory valid reason
    if (form.id === 'admin-transfer-reason-form' && hasPerm('manage_classes')) {
      const stuId = form.dataset.studentId;
      const newClassId = form.dataset.classId;
      const check = VSStore.validateAdminReason(data.reasonCategory, data.reasonDetail);
      const errEl = form.querySelector('[data-reason-error]');
      if (!check.ok) {
        if (errEl) { errEl.textContent = check.error; errEl.hidden = false; }
        toast(check.error);
        return true;
      }
      const stu = accounts().find((u) => u.id === stuId);
      const prof = VSStore.getStudentProfile(stuId);
      const code = prof?.studentCode || ('SV' + Math.floor(10000 + Math.random() * 89999));
      const res = VSStore.saveStudentProfile(stuId, { studentCode: code, classId: newClassId });
      if (res.ok) {
        const clsCode = VSStore.classCodeOf(newClassId);
        VSStore.pushNotification({
          recipientId: stuId,
          recipientRole: '',
          title: 'Quản trị viên đã điều chuyển lớp học của bạn sang ' + clsCode,
          message: 'Lý do: ' + check.formatted,
          page: 'profile',
          query: ''
        });
        activity('Chuyển sinh viên ' + (stu?.email || stuId) + ' sang lớp ' + clsCode + ' — Lý do: ' + check.formatted);
        document.querySelector('#dialog')?.close();
        afterRender('Đã chuyển sinh viên sang lớp ' + clsCode + '.');
      } else {
        toast(res.error);
      }
      return true;
    }

    return false;
  }

  global.VSFeatures = {
    ui,
    hydrateMedia,
    renderStudentHomework,
    renderStudentExams,
    renderTeacherEditor,
    renderTeacherAssignments,
    renderTeacherGrading,
    renderTeacherStats,
    renderAdminUsersHub,
    applyAdminUserFilters,
    handleClick,
    handleChange,
    handleInput,
    handleSubmit
  };
})(window);
