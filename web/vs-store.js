/* VectorSpace Unified Data Store & IndexedDB File Storage (Schema v2) */
(function (global) {
  'use strict';

  const SCHEMA_VERSION = 3;
  const MIN_ACTIVE_SECONDS = 1200; // 20 minutes mandatory minimum active learning time per chapter
  const REQUIRED_LECTURE_PERCENT = 100; // 100% mandatory lecture progress per chapter
  const IDB_NAME = 'VectorSpaceFilesDB';
  const IDB_VERSION = 1;
  const IDB_STORE = 'files';

  // Deterministic non-plaintext password hash for static browser demo (works on file:// & http://)
  function hashPassword(plain, salt = 'vs-linear-algebra-2026') {
    const input = String(salt) + '::' + String(plain ?? '');
    let h1 = 0xdeadbeef ^ input.length;
    let h2 = 0x41c6ce57 ^ input.length;
    for (let i = 0; i < input.length; i++) {
      const ch = input.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 2654435761);
      h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return 'vsh$' + (h2 >>> 0).toString(16).padStart(8, '0') + (h1 >>> 0).toString(16).padStart(8, '0');
  }

  const DEMO_PASSWORD_HASH = hashPassword('VectorSpace123');

  const INITIAL_CLASSES = [
    { id: 'CLS-CNTT-K65A', code: 'CNTT-K65A', name: 'Công nghệ thông tin K65A', description: 'Lớp Đại số tuyến tính ngành Công nghệ thông tin – Nhóm A', createdAt: '2026-09-01T08:00:00.000Z' },
    { id: 'CLS-CNTT-K65B', code: 'CNTT-K65B', name: 'Công nghệ thông tin K65B', description: 'Lớp Đại số tuyến tính ngành Công nghệ thông tin – Nhóm B', createdAt: '2026-09-01T08:00:00.000Z' },
    { id: 'CLS-KHMT-K65', code: 'KHMT-K65', name: 'Khoa học máy tính K65', description: 'Lớp Đại số tuyến tính ngành Khoa học máy tính', createdAt: '2026-09-01T08:00:00.000Z' },
    { id: 'CLS-AI-K65', code: 'AI-K65', name: 'Trí tuệ nhân tạo K65', description: 'Lớp Đại số tuyến tính chuyên sâu cho Trí tuệ nhân tạo', createdAt: '2026-09-01T08:00:00.000Z' }
  ];

  const INITIAL_PROFILES = {
    'minhanh@example.com': { userId: 'minhanh@example.com', studentCode: 'SV24001', classId: 'CLS-CNTT-K65A', completed: true, updatedAt: '2026-09-02T08:30:00.000Z' },
    'giahuy@example.com': { userId: 'giahuy@example.com', studentCode: 'SV24002', classId: 'CLS-CNTT-K65A', completed: true, updatedAt: '2026-09-03T09:15:00.000Z' },
    'hoangnam@example.com': { userId: 'hoangnam@example.com', studentCode: 'SV24003', classId: 'CLS-CNTT-K65B', completed: true, updatedAt: '2026-09-04T10:00:00.000Z' }
  };

  const PERMISSION_DEFS = [
    { key: 'view_home', label: 'Xem trang chủ', pages: ['index'] },
    { key: 'view_public_lessons', label: 'Xem bài giảng công khai', pages: ['courses'] },
    { key: 'view_full_lessons', label: 'Đọc toàn bộ bài giảng', pages: ['lesson-view'] },
    { key: 'do_exercises', label: 'Làm bài tập & kiểm tra', pages: ['matrix-practice', 'exam-taking', 'flashcards', 'my-progress'] },
    { key: 'use_3d_lab', label: 'Thực hành không gian 3D', pages: ['vector-visual'] },
    { key: 'author_lessons', label: 'Soạn & sửa bài giảng', pages: ['lesson-editor'] },
    { key: 'manage_assignments', label: 'Giao bài tập & đề kiểm tra', pages: ['assignment-manager'] },
    { key: 'grade_submissions', label: 'Chấm bài tự luận', pages: ['grading'] },
    { key: 'view_class_stats', label: 'Xem thống kê lớp', pages: ['class-stats'] },
    { key: 'manage_accounts', label: 'Quản lý tài khoản', pages: ['admin-users'] },
    { key: 'manage_classes', label: 'Quản lý lớp học', pages: ['admin-users'] },
    { key: 'edit_permissions', label: 'Sửa bảng phân quyền', pages: ['admin-users'] },
    { key: 'manage_system', label: 'Quản lý nội dung & hệ thống', pages: ['admin-courses', 'admin-dashboard'] }
  ];

  const DEFAULT_PERMISSIONS = {
    guest: {
      view_home: true, view_public_lessons: true, view_full_lessons: false,
      do_exercises: false, use_3d_lab: true, author_lessons: false,
      manage_assignments: false, grade_submissions: false, view_class_stats: false,
      manage_accounts: false, manage_classes: false, edit_permissions: false, manage_system: false
    },
    student: {
      view_home: true, view_public_lessons: true, view_full_lessons: true,
      do_exercises: true, use_3d_lab: true, author_lessons: false,
      manage_assignments: false, grade_submissions: false, view_class_stats: false,
      manage_accounts: false, manage_classes: false, edit_permissions: false, manage_system: false
    },
    teacher: {
      view_home: true, view_public_lessons: true, view_full_lessons: true,
      do_exercises: false, use_3d_lab: true, author_lessons: true,
      manage_assignments: true, grade_submissions: true, view_class_stats: true,
      manage_accounts: false, manage_classes: false, edit_permissions: false, manage_system: false
    },
    admin: {
      view_home: true, view_public_lessons: true, view_full_lessons: true,
      do_exercises: false, use_3d_lab: true, author_lessons: false,
      manage_assignments: false, grade_submissions: false, view_class_stats: false,
      manage_accounts: true, manage_classes: true, edit_permissions: true, manage_system: true
    }
  };

  // Locked safety permissions for admin so admin can never lock themselves out
  const LOCKED_ADMIN_PERMS = new Set(['view_home', 'manage_accounts', 'manage_classes', 'edit_permissions', 'manage_system']);
  // Strictly forbidden teacher/academic permissions for admin (separation of duties)
  const FORBIDDEN_ADMIN_PERMS = new Set(['do_exercises', 'author_lessons', 'manage_assignments', 'grade_submissions', 'view_class_stats']);

  const ADMIN_REASON_CATEGORIES = [
    ['Sai lệch thông tin hồ sơ', 'Sai lệch thông tin hồ sơ (họ tên, email, mã SV, lớp học)'],
    ['Yêu cầu xác minh từ người dùng / Khoa', 'Có yêu cầu chính thức từ sinh viên, giảng viên hoặc khoa'],
    ['Điều chuyển lớp / phân công công tác', 'Điều chuyển lớp học hoặc phân công giảng dạy'],
    ['Vi phạm quy chế / bảo mật', 'Vi phạm quy chế học tập hoặc xử lý sự cố bảo mật tài khoản'],
    ['Tài khoản trùng lặp / hết hiệu lực', 'Tài khoản trùng lặp, thôi học hoặc kết thúc công tác']
  ];

  function validateAdminReason(category, detail) {
    const cat = String(category || '').trim();
    const text = String(detail || '').trim().replace(/\s+/g, ' ');
    const validCats = new Set(ADMIN_REASON_CATEGORIES.map((c) => c[0]));
    if (!cat || !validCats.has(cat)) {
      return { ok: false, error: 'Vui lòng chọn nhóm lý do chính đáng trước khi thực hiện.' };
    }
    if (text.length < 10) {
      return { ok: false, error: 'Lý do chi tiết quá ngắn (cần tối thiểu 10 ký tự mô tả rõ nguyên nhân).' };
    }
    const words = text.split(' ').filter((w) => /[a-zA-ZÀ-ỹ0-9]/.test(w));
    if (words.length < 3) {
      return { ok: false, error: 'Vui lòng nêu rõ lý do chính đáng (ít nhất 3 từ có ý nghĩa, không nhập ký tự tùy tiện).' };
    }
    if (/^(.)\1{5,}$/.test(text.replace(/\s+/g, ''))) {
      return { ok: false, error: 'Lý do không hợp lệ. Vui lòng mô tả nguyên nhân thực tế.' };
    }
    return { ok: true, category: cat, detail: text, formatted: '[' + cat + '] ' + text };
  }

  const INITIAL_HOMEWORK = [
    {
      id: 'hw-sample-1',
      title: 'BTVN Chương 1: Phép toán Vectơ và Ma trận',
      description: 'Sinh viên đọc file PDF đề bài, trình bày lời giải chi tiết trên giấy, chụp ảnh rõ nét các trang bài làm và tải lên hệ thống trước hạn nộp.',
      chapter: 'Vectơ – Ma trận',
      pdfFileId: 'builtin-pdf-hw-1',
      pdfFileName: 'De_BTVN_Chuong1_Vecto_MaTran.pdf',
      targetType: 'classes',
      targetClassIds: ['CLS-CNTT-K65A', 'CLS-CNTT-K65B', 'CLS-KHMT-K65', 'CLS-AI-K65'],
      targetStudentIds: [],
      dueDate: '2026-12-20T23:59',
      maxScore: 10,
      status: 'Đã xuất bản',
      createdBy: 'thaovy@example.com',
      createdAt: '2026-12-01T08:00:00.000Z',
      updatedAt: '2026-12-01T08:00:00.000Z'
    }
  ];

  const INITIAL_EXAMS = [
    {
      id: 'exam-sample-1',
      title: 'Bài kiểm tra tự luận giữa kỳ: Hệ phương trình & Định thức',
      description: 'Bài kiểm tra tự luận 60 phút. Sinh viên tải đề PDF, làm bài trên giấy kẻ ngang, ghi rõ Họ tên – Mã SV – Lớp ở đầu trang và chụp ảnh nộp đầy đủ từng trang.',
      chapter: 'Chương 1 – 3',
      pdfFileId: 'builtin-pdf-exam-1',
      pdfFileName: 'De_KiemTra_GiuaKy_DaiSoTuyenTinh.pdf',
      targetType: 'classes',
      targetClassIds: ['CLS-CNTT-K65A', 'CLS-CNTT-K65B', 'CLS-KHMT-K65', 'CLS-AI-K65'],
      targetStudentIds: [],
      startTime: '2026-12-01T08:00',
      endTime: '2026-12-25T23:59',
      dueDate: '2026-12-25T23:59',
      maxScore: 10,
      status: 'Đã xuất bản',
      createdBy: 'thaovy@example.com',
      createdAt: '2026-12-01T09:00:00.000Z',
      updatedAt: '2026-12-01T09:00:00.000Z'
    }
  ];

  // =========================================================================
  // Minimal valid PDF generator (for built-in sample PDFs & quick teacher templates)
  // =========================================================================
  function stripVietnamese(str) {
    return String(str ?? '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd').replace(/Đ/g, 'D')
      .replace(/[^\x20-\x7E]/g, ' ');
  }

  function escapePdfText(str) {
    return stripVietnamese(str).replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');
  }

  function createSimplePdfBlob(title, lines) {
    const safeLines = [
      'VECTORSPACE - DAI SO TUYEN TINH',
      '------------------------------------------------------------',
      title,
      '',
      ...lines
    ];
    let stream = 'BT\n/F1 14 Tf\n50 770 Td\n';
    safeLines.forEach((line, idx) => {
      if (idx === 0) {
        stream += `(${escapePdfText(line)}) Tj\n/F1 11 Tf\n0 -20 Td\n`;
      } else {
        stream += `(${escapePdfText(line)}) Tj\n0 -18 Td\n`;
      }
    });
    stream += 'ET';

    const objs = [
      '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
      '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
      '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>\nendobj\n',
      `4 0 obj\n<< /Length ${stream.length} >>\nstream\n${stream}\nendstream\nendobj\n`,
      '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n'
    ];
    let pdf = '%PDF-1.4\n';
    const offsets = [0];
    for (const obj of objs) {
      offsets.push(pdf.length);
      pdf += obj;
    }
    const xrefPos = pdf.length;
    pdf += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n`;
    for (let i = 1; i <= objs.length; i++) {
      pdf += String(offsets[i]).padStart(10, '0') + ' 00000 n \n';
    }
    pdf += `trailer\n<< /Size ${objs.length + 1} /Root 1 0 R >>\nstartxref\n${xrefPos}\n%%EOF`;
    return new Blob([pdf], { type: 'application/pdf' });
  }

  const BUILTIN_PDFS = {
    'builtin-pdf-hw-1': () => createSimplePdfBlob('BAI TAP VE NHA CHUONG 1: VECTO VA MA TRAN', [
      'Thang diem: 10 diem. Hinh thuc: Tu luan tren giay va chup anh nop bai.',
      '',
      'Bai 1 (3 diem): Cho u = (2, -1, 3), v = (1, 4, -2), w = (0, 2, 1).',
      '  a) Tinh 2u - 3v + w va do dai cua vecto ket qua.',
      '  b) Tinh tich vo huong u.v va goc giua hai vecto u, v.',
      '',
      'Bai 2 (4 diem): Cho hai ma tran:',
      '  A = [[1, 2, -1], [0, 3, 2]]  va  B = [[2, 0], [1, -1], [3, 4]].',
      '  a) Tinh tich AB va (AB)^T.',
      '  b) Kiem tra dang thuc (AB)^T = B^T * A^T.',
      '',
      'Bai 3 (3 diem): Ung dung hinh hoc.',
      '  Bieu dien cac vecto u = (3, 4) va v = (1, -2) tren he truc Oxy',
      '  co duong chieu net dut len hai truc va ve vecto tong u + v theo quy tac hinh binh hanh.'
    ]),
    'builtin-pdf-exam-1': () => createSimplePdfBlob('BAI KIEM TRA TU LUAN GIUA KY - DAI SO TUYEN TINH', [
      'Thoi gian lam bai: 60 phut. Thang diem: 10 diem.',
      'Yeu cau: Ghi ro Ho ten, Ma sinh vien, Lop o trang 1. Chup anh ro net tung trang nop bai.',
      '',
      'Cau 1 (3.5 diem): Giai he phuong trinh tuyen tinh bang phuong phap khu Gauss:',
      '  x + 2y - z = 3',
      '  2x + 5y + z = 10',
      '  -x + y + 4z = 7',
      '',
      'Cau 2 (3.5 diem): Cho ma tran A = [[1, 2, 0], [0, 1, 1], [2, 3, 2]].',
      '  a) Tinh dinh thuc det(A) va ket luan tinh kha nghich cua A.',
      '  b) Tim ma tran nghich dao A^(-1) bang phep bien doi so cap tren hang.',
      '',
      'Cau 3 (3.0 diem): Cho ba vecto trong R^3: v1=(1,1,0), v2=(0,1,1), v3=(1,2,m).',
      '  Tim tham so m de ba vecto doc lap tuyen tinh va giai thich y nghia hinh hoc.'
    ])
  };

  // =========================================================================
  // IndexedDB File Manager (PDF & Images) with In-Memory Fallback
  // =========================================================================
  let dbPromise = null;
  const memoryFiles = new Map();
  const objectUrlCache = new Map();

  function openFilesDb() {
    if (dbPromise) return dbPromise;
    dbPromise = new Promise((resolve) => {
      if (typeof indexedDB === 'undefined') {
        resolve(null);
        return;
      }
      let settled = false;
      const done = (val) => {
        if (!settled) { settled = true; resolve(val); }
      };
      const timer = setTimeout(() => done(null), 1000);
      try {
        const req = indexedDB.open(IDB_NAME, IDB_VERSION);
        req.onupgradeneeded = (ev) => {
          const db = ev.target.result;
          if (!db.objectStoreNames.contains(IDB_STORE)) {
            db.createObjectStore(IDB_STORE, { keyPath: 'id' });
          }
        };
        req.onsuccess = () => { clearTimeout(timer); done(req.result); };
        req.onerror = () => { clearTimeout(timer); done(null); };
        req.onblocked = () => { clearTimeout(timer); done(null); };
      } catch {
        clearTimeout(timer);
        done(null);
      }
    });
    return dbPromise;
  }

  function newFileId(prefix = 'file') {
    const rand = global.crypto?.randomUUID?.() ?? (Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 9));
    return prefix + '-' + rand;
  }

  const VSFiles = {
    createSimplePdfBlob,
    async saveFile(fileOrBlob, meta = {}) {
      const id = meta.id || newFileId(meta.prefix || 'file');
      const record = {
        id,
        name: meta.name || fileOrBlob.name || (id + '.bin'),
        type: meta.type || fileOrBlob.type || 'application/octet-stream',
        size: fileOrBlob.size || 0,
        createdAt: new Date().toISOString(),
        blob: fileOrBlob
      };
      memoryFiles.set(id, record);
      const db = await openFilesDb();
      if (db) {
        await new Promise((resolve) => {
          try {
            const tx = db.transaction(IDB_STORE, 'readwrite');
            tx.objectStore(IDB_STORE).put(record);
            tx.oncomplete = () => resolve(true);
            tx.onerror = () => resolve(false);
          } catch {
            resolve(false);
          }
        });
      }
      return { id: record.id, name: record.name, type: record.type, size: record.size, createdAt: record.createdAt };
    },

    async getFile(id) {
      if (!id) return null;
      if (memoryFiles.has(id)) return memoryFiles.get(id);
      if (Object.prototype.hasOwnProperty.call(BUILTIN_PDFS, id)) {
        const blob = BUILTIN_PDFS[id]();
        const rec = { id, name: id + '.pdf', type: 'application/pdf', size: blob.size, blob, createdAt: '2026-12-01T00:00:00.000Z' };
        memoryFiles.set(id, rec);
        return rec;
      }
      const db = await openFilesDb();
      if (!db) return null;
      return new Promise((resolve) => {
        try {
          const tx = db.transaction(IDB_STORE, 'readonly');
          const req = tx.objectStore(IDB_STORE).get(id);
          req.onsuccess = () => {
            if (req.result) memoryFiles.set(id, req.result);
            resolve(req.result || null);
          };
          req.onerror = () => resolve(null);
        } catch {
          resolve(null);
        }
      });
    },

    async getObjectUrl(id) {
      if (!id) return null;
      if (objectUrlCache.has(id)) return objectUrlCache.get(id);
      const rec = await this.getFile(id);
      if (!rec?.blob) return null;
      const url = URL.createObjectURL(rec.blob);
      objectUrlCache.set(id, url);
      return url;
    },

    async deleteFile(id) {
      if (!id) return;
      if (objectUrlCache.has(id)) {
        URL.revokeObjectURL(objectUrlCache.get(id));
        objectUrlCache.delete(id);
      }
      memoryFiles.delete(id);
      const db = await openFilesDb();
      if (!db) return;
      await new Promise((resolve) => {
        try {
          const tx = db.transaction(IDB_STORE, 'readwrite');
          tx.objectStore(IDB_STORE).delete(id);
          tx.oncomplete = () => resolve(true);
          tx.onerror = () => resolve(false);
        } catch {
          resolve(false);
        }
      });
    },

    formatSize(bytes) {
      const b = Number(bytes) || 0;
      if (b < 1024) return b + ' B';
      if (b < 1024 * 1024) return (b / 1024).toFixed(1) + ' KB';
      return (b / (1024 * 1024)).toFixed(2) + ' MB';
    }
  };

  // =========================================================================
  // Unified LocalStorage Data Layer (with Preview Isolation & Migration)
  // =========================================================================
  function isPreviewMode() {
    return typeof previewRole !== 'undefined' && previewRole !== null;
  }

  function storageArea(temporary = isPreviewMode()) {
    return temporary ? sessionStorage : localStorage;
  }

  function prefKey(name, temporary = isPreviewMode()) {
    return (temporary ? 'vs-preview-' : 'vs-') + name;
  }

  function readRaw(name, fallback, temporary = isPreviewMode()) {
    try {
      const val = storageArea(temporary).getItem(prefKey(name, temporary));
      return val === null ? fallback : JSON.parse(val);
    } catch {
      return fallback;
    }
  }

  function writeRaw(name, value, temporary = isPreviewMode()) {
    try {
      const area = storageArea(temporary);
      const key = prefKey(name, temporary);
      if (value === undefined) area.removeItem(key);
      else area.setItem(key, JSON.stringify(value));
      return true;
    } catch (err) {
      console.error('[VSStore] write error:', name, err);
      return false;
    }
  }

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function newId(prefix = 'id') {
    const rand = global.crypto?.randomUUID?.() ?? (Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 8));
    return prefix + '-' + rand;
  }

  const VSStore = {
    SCHEMA_VERSION,
    MIN_ACTIVE_SECONDS,
    REQUIRED_LECTURE_PERCENT,
    DEMO_PASSWORD_HASH,
    PERMISSION_DEFS,
    DEFAULT_PERMISSIONS,
    LOCKED_ADMIN_PERMS,
    FORBIDDEN_ADMIN_PERMS,
    ADMIN_REASON_CATEGORIES,
    validateAdminReason,
    INITIAL_CLASSES,
    INITIAL_PROFILES,
    hashPassword,
    newId,

    ensureInitialized(temporary = isPreviewMode()) {
      const ver = readRaw('schema-version', 0, temporary);
      if (ver >= SCHEMA_VERSION) return;

      // Preserve existing data while initializing missing v2 collections
      if (readRaw('classes', null, temporary) === null) {
        writeRaw('classes', deepClone(INITIAL_CLASSES), temporary);
      }
      if (readRaw('student-profiles', null, temporary) === null) {
        writeRaw('student-profiles', deepClone(INITIAL_PROFILES), temporary);
      }
      if (readRaw('permissions', null, temporary) === null) {
        writeRaw('permissions', deepClone(DEFAULT_PERMISSIONS), temporary);
      }
      if (readRaw('lesson-overrides', null, temporary) === null) {
        writeRaw('lesson-overrides', {}, temporary);
      }
      if (readRaw('homeworks', null, temporary) === null) {
        writeRaw('homeworks', deepClone(INITIAL_HOMEWORK), temporary);
      }
      if (readRaw('exams', null, temporary) === null) {
        writeRaw('exams', deepClone(INITIAL_EXAMS), temporary);
      }
      if (readRaw('essay-submissions', null, temporary) === null) {
        writeRaw('essay-submissions', [], temporary);
      }
      if (readRaw('essay-grades', null, temporary) === null) {
        writeRaw('essay-grades', {}, temporary);
      }
      if (readRaw('notifications-feed', null, temporary) === null) {
        writeRaw('notifications-feed', [
          {
            id: 'note-welcome-hw1',
            recipientId: 'all',
            recipientRole: 'student',
            title: 'Bài tập về nhà mới: BTVN Chương 1',
            message: 'Giảng viên Lê Thảo Vy đã xuất bản BTVN Chương 1: Phép toán Vectơ và Ma trận (nộp ảnh chụp bài làm).',
            linkPage: 'matrix-practice',
            linkQuery: 'muc=bai-tap-ve-nha',
            createdAt: '2026-12-01T08:05:00.000Z',
            createdBy: 'thaovy@example.com',
            type: 'homework'
          },
          {
            id: 'note-welcome-exam1',
            recipientId: 'all',
            recipientRole: 'student',
            title: 'Bài kiểm tra tự luận giữa kỳ đã mở',
            message: 'Xem đề PDF và nộp ảnh bài làm trước hạn nộp trong mục Bài kiểm tra.',
            linkPage: 'exam-taking',
            linkQuery: '',
            createdAt: '2026-12-01T09:05:00.000Z',
            createdBy: 'thaovy@example.com',
            type: 'exam'
          }
        ], temporary);
      }
      writeRaw('schema-version', SCHEMA_VERSION, temporary);
    },

    // ---- Classes ----
    getClasses(temporary = isPreviewMode()) {
      this.ensureInitialized(temporary);
      const list = readRaw('classes', INITIAL_CLASSES, temporary);
      return Array.isArray(list) ? list : deepClone(INITIAL_CLASSES);
    },
    saveClasses(list, temporary = isPreviewMode()) {
      return writeRaw('classes', list, temporary);
    },
    getClassById(classId, temporary = isPreviewMode()) {
      if (!classId) return null;
      return this.getClasses(temporary).find((c) => c.id === classId) || null;
    },
    classNameOf(classId, temporary = isPreviewMode()) {
      const cls = this.getClassById(classId, temporary);
      return cls ? `${cls.code} – ${cls.name}` : 'Chưa xếp lớp';
    },
    classCodeOf(classId, temporary = isPreviewMode()) {
      const cls = this.getClassById(classId, temporary);
      return cls ? cls.code : '—';
    },

    // ---- Student Profiles ----
    getAllProfiles(temporary = isPreviewMode()) {
      this.ensureInitialized(temporary);
      const raw = readRaw('student-profiles', INITIAL_PROFILES, temporary);
      return raw && typeof raw === 'object' ? raw : {};
    },
    getStudentProfile(userId, temporary = isPreviewMode()) {
      if (!userId) return null;
      const all = this.getAllProfiles(temporary);
      return all[userId] || null;
    },
    isStudentProfileComplete(userId, temporary = isPreviewMode()) {
      const prof = this.getStudentProfile(userId, temporary);
      if (!prof) return false;
      const code = String(prof.studentCode || '').trim();
      const cls = this.getClassById(prof.classId, temporary);
      return Boolean(code && cls);
    },
    isStudentCodeTaken(code, excludeUserId = null, temporary = isPreviewMode()) {
      const normalized = String(code || '').trim().toUpperCase();
      if (!normalized) return false;
      const all = this.getAllProfiles(temporary);
      return Object.values(all).some(
        (p) => p.userId !== excludeUserId && String(p.studentCode || '').trim().toUpperCase() === normalized
      );
    },
    saveStudentProfile(userId, { studentCode, classId }, temporary = isPreviewMode()) {
      const code = String(studentCode || '').trim().toUpperCase();
      if (!code) return { ok: false, error: 'Mã sinh viên không được để trống.' };
      if (!/^[A-Z0-9_-]{3,20}$/.test(code)) {
        return { ok: false, error: 'Mã sinh viên gồm 3–20 ký tự chữ, số, gạch ngang hoặc gạch dưới.' };
      }
      if (!this.getClassById(classId, temporary)) {
        return { ok: false, error: 'Vui lòng chọn lớp học hợp lệ từ danh sách lớp của hệ thống.' };
      }
      if (this.isStudentCodeTaken(code, userId, temporary)) {
        return { ok: false, error: 'Mã sinh viên "' + code + '" đã tồn tại trong hệ thống.' };
      }
      const all = this.getAllProfiles(temporary);
      all[userId] = {
        userId,
        studentCode: code,
        classId,
        completed: true,
        updatedAt: new Date().toISOString()
      };
      if (!writeRaw('student-profiles', all, temporary)) {
        return { ok: false, error: 'Không thể lưu hồ sơ trên trình duyệt.' };
      }
      return { ok: true, profile: all[userId] };
    },
    deleteStudentProfile(userId, temporary = isPreviewMode()) {
      const all = this.getAllProfiles(temporary);
      if (all[userId]) {
        delete all[userId];
        writeRaw('student-profiles', all, temporary);
      }
    },

    // ---- Permissions ----
    getPermissions(temporary = isPreviewMode()) {
      this.ensureInitialized(temporary);
      const savedPerms = readRaw('permissions', DEFAULT_PERMISSIONS, temporary);
      const merged = {};
      for (const role of ['guest', 'student', 'teacher', 'admin']) {
        merged[role] = { ...DEFAULT_PERMISSIONS[role], ...(savedPerms?.[role] || {}) };
      }
      // Enforce locked & strictly forbidden admin permissions
      for (const k of LOCKED_ADMIN_PERMS) merged.admin[k] = true;
      for (const k of FORBIDDEN_ADMIN_PERMS) merged.admin[k] = false;
      return merged;
    },
    savePermissions(matrix, temporary = isPreviewMode()) {
      const clean = {};
      for (const role of ['guest', 'student', 'teacher', 'admin']) {
        clean[role] = {};
        for (const def of PERMISSION_DEFS) {
          clean[role][def.key] = Boolean(matrix?.[role]?.[def.key]);
        }
      }
      for (const k of LOCKED_ADMIN_PERMS) clean.admin[k] = true;
      for (const k of FORBIDDEN_ADMIN_PERMS) clean.admin[k] = false;
      return writeRaw('permissions', clean, temporary);
    },
    hasPermission(role, permKey, temporary = isPreviewMode()) {
      const matrix = this.getPermissions(temporary);
      return Boolean(matrix?.[role]?.[permKey]);
    },

    // ---- Lesson Overrides (Direct Editing of the 13 Official Chapters) ----
    getLessonOverrides(temporary = isPreviewMode()) {
      this.ensureInitialized(temporary);
      const raw = readRaw('lesson-overrides', {}, temporary);
      return raw && typeof raw === 'object' ? raw : {};
    },
    saveLessonOverride(chapterId, patch, temporary = isPreviewMode()) {
      const all = this.getLessonOverrides(temporary);
      all[chapterId] = { ...(all[chapterId] || {}), ...patch, updatedAt: new Date().toISOString() };
      return writeRaw('lesson-overrides', all, temporary);
    },
    getMergedChapter(chapter, temporary = isPreviewMode()) {
      if (!chapter) return null;
      const ov = this.getLessonOverrides(temporary)[chapter.id];
      if (!ov) return { ...chapter, published: true, displayMode: 'both' };
      return {
        ...chapter,
        title: ov.title ?? chapter.title,
        description: ov.description ?? chapter.description,
        objectives: ov.objectives ?? chapter.objectives,
        foundation: ov.foundation ?? chapter.foundation,
        definitions: ov.definitions ?? chapter.definitions,
        content: Array.isArray(ov.content) && ov.content.length ? ov.content : chapter.content,
        applications: ov.applications ?? chapter.applications,
        summary: ov.summary ?? chapter.summary,
        displayMode: ov.displayMode ?? 'both',
        customModel2d: ov.customModel2d ?? null,
        customModel3d: ov.customModel3d ?? null,
        published: ov.published !== false,
        updatedAt: ov.updatedAt
      };
    },

    // ---- Homework Assignments (Essay PDF -> Photo Upload) ----
    getHomeworks(temporary = isPreviewMode()) {
      this.ensureInitialized(temporary);
      const list = readRaw('homeworks', INITIAL_HOMEWORK, temporary);
      return Array.isArray(list) ? list : [];
    },
    saveHomeworks(list, temporary = isPreviewMode()) {
      return writeRaw('homeworks', list, temporary);
    },

    // ---- Exams (Essay PDF -> Photo Upload with Start/End/Due) ----
    getExams(temporary = isPreviewMode()) {
      this.ensureInitialized(temporary);
      const list = readRaw('exams', INITIAL_EXAMS, temporary);
      return Array.isArray(list) ? list : [];
    },
    saveExams(list, temporary = isPreviewMode()) {
      return writeRaw('exams', list, temporary);
    },

    // Check if homework/exam is assigned to a specific student
    isAssignedToStudent(item, userId, temporary = isPreviewMode()) {
      if (!item || item.status !== 'Đã xuất bản') return false;
      if (item.targetType === 'all') return true;
      const prof = this.getStudentProfile(userId, temporary);
      if (item.targetType === 'classes') {
        return Boolean(prof?.classId && Array.isArray(item.targetClassIds) && item.targetClassIds.includes(prof.classId));
      }
      if (item.targetType === 'students') {
        return Array.isArray(item.targetStudentIds) && item.targetStudentIds.includes(userId);
      }
      return false;
    },

    // ---- Essay Submissions (Homework & Exams) ----
    getSubmissions(temporary = isPreviewMode()) {
      this.ensureInitialized(temporary);
      const list = readRaw('essay-submissions', [], temporary);
      return Array.isArray(list) ? list : [];
    },
    saveSubmissions(list, temporary = isPreviewMode()) {
      return writeRaw('essay-submissions', list, temporary);
    },
    findSubmission(kind, targetId, studentId, temporary = isPreviewMode()) {
      return this.getSubmissions(temporary).find(
        (s) => s.kind === kind && s.targetId === targetId && s.studentId === studentId
      ) || null;
    },
    upsertSubmission(entry, temporary = isPreviewMode()) {
      const list = this.getSubmissions(temporary);
      const idx = list.findIndex((s) => s.id === entry.id);
      if (idx >= 0) list[idx] = entry;
      else list.unshift(entry);
      return this.saveSubmissions(list, temporary);
    },

    // ---- Essay Grades ----
    getGrades(temporary = isPreviewMode()) {
      this.ensureInitialized(temporary);
      const raw = readRaw('essay-grades', {}, temporary);
      return raw && typeof raw === 'object' ? raw : {};
    },
    saveGrade(submissionId, gradeObj, temporary = isPreviewMode()) {
      const all = this.getGrades(temporary);
      const prev = all[submissionId];
      const history = Array.isArray(prev?.history) ? [...prev.history] : [];
      history.unshift({
        score: gradeObj.score,
        comment: gradeObj.comment,
        gradedBy: gradeObj.gradedBy,
        gradedAt: gradeObj.gradedAt
      });
      all[submissionId] = { ...gradeObj, history };
      return writeRaw('essay-grades', all, temporary);
    },

    // ---- Dynamic Notifications ----
    getNotificationsFeed(temporary = isPreviewMode()) {
      this.ensureInitialized(temporary);
      const list = readRaw('notifications-feed', [], temporary);
      return Array.isArray(list) ? list : [];
    },
    pushNotification(note, temporary = isPreviewMode()) {
      const list = this.getNotificationsFeed(temporary);
      const record = {
        id: newId('note'),
        recipientId: note.recipientId || 'all',
        recipientRole: note.recipientRole || '',
        title: note.title || 'Thông báo mới',
        message: note.message || '',
        linkPage: note.linkPage || 'index',
        linkQuery: note.linkQuery || '',
        createdAt: new Date().toISOString(),
        createdBy: note.createdBy || '',
        type: note.type || 'info'
      };
      list.unshift(record);
      return writeRaw('notifications-feed', list.slice(0, 100), temporary);
    },
    getNotificationsForUser(user, role, temporary = isPreviewMode()) {
      const list = this.getNotificationsFeed(temporary);
      return list.filter((n) => {
        if (n.recipientId && n.recipientId !== 'all') return user && n.recipientId === user.id;
        if (n.recipientRole) return n.recipientRole === role;
        return true;
      });
    },

    // ---- Real Student Learning Progress (20 min active + 100% lecture AND rule) ----
    getStudentReading(userId, chapterId, temporary = isPreviewMode()) {
      const learner = 'account:' + encodeURIComponent(userId);
      const raw = readRaw('study-reading:' + learner + ':' + chapterId, null, temporary);
      const ms = Math.max(0, Number(raw?.milliseconds) || 0);
      const activeSeconds = Math.floor(ms / 1000);
      const percent = Math.min(100, Math.max(0, Math.floor(Number(raw?.percent) || 0)));
      const visitedSections = Array.isArray(raw?.visitedSections) ? raw.visitedSections : [];
      const totalSections = Math.max(0, Number(raw?.totalSections) || 0);
      const metTime = activeSeconds >= MIN_ACTIVE_SECONDS;
      const metLecture = percent >= REQUIRED_LECTURE_PERCENT;
      const completed = metTime && metLecture;
      return {
        milliseconds: ms,
        activeSeconds,
        percent,
        visitedSections,
        totalSections,
        metTime,
        metLecture,
        completed,
        completedAt: completed ? (raw?.completedAt || null) : null,
        updatedAt: raw?.updatedAt || null
      };
    },
    saveStudentReading(userId, chapterId, patch, temporary = isPreviewMode()) {
      if (!userId || !chapterId) return null;
      const learner = 'account:' + encodeURIComponent(userId);
      const key = 'study-reading:' + learner + ':' + chapterId;
      const prev = this.getStudentReading(userId, chapterId, temporary);
      const nextMs = Math.max(prev.milliseconds, Math.max(0, Number(patch.milliseconds ?? prev.milliseconds) || 0));
      const mergedVisited = Array.from(new Set([
        ...(prev.visitedSections || []),
        ...(Array.isArray(patch.visitedSections) ? patch.visitedSections : [])
      ])).sort((a, b) => a - b);
      const totalSections = Math.max(prev.totalSections || 0, Number(patch.totalSections) || 0);
      let nextPercent = Math.max(prev.percent, Math.min(100, Math.max(0, Math.floor(Number(patch.percent ?? prev.percent) || 0))));
      if (totalSections > 0 && mergedVisited.length > 0) {
        const secPct = mergedVisited.length >= totalSections ? 100 : Math.min(99, Math.floor((mergedVisited.length * 100) / totalSections));
        nextPercent = Math.max(prev.percent, secPct);
      }
      const activeSeconds = Math.floor(nextMs / 1000);
      const metTime = activeSeconds >= MIN_ACTIVE_SECONDS;
      const metLecture = nextPercent >= REQUIRED_LECTURE_PERCENT;
      const completed = metTime && metLecture;
      const nowIso = new Date().toISOString();
      const record = {
        userId,
        chapterId,
        milliseconds: nextMs,
        activeSeconds,
        percent: nextPercent,
        visitedSections: mergedVisited,
        totalSections,
        completed,
        completedAt: completed ? (prev.completedAt || nowIso) : null,
        updatedAt: nowIso
      };
      writeRaw(key, record, temporary);
      return { ...record, metTime, metLecture };
    },
    isChapterCompleted(userId, chapterId, temporary = isPreviewMode()) {
      if (!userId || !chapterId) return false;
      const rec = this.getStudentReading(userId, chapterId, temporary);
      return Boolean(rec.activeSeconds >= MIN_ACTIVE_SECONDS && rec.percent >= REQUIRED_LECTURE_PERCENT);
    },
    getHighestUnlockedChapterIndex(userId, chapters, temporary = isPreviewMode()) {
      if (!userId || !Array.isArray(chapters) || !chapters.length) return 0;
      for (let i = 0; i < chapters.length; i++) {
        if (!this.isChapterCompleted(userId, chapters[i].id, temporary)) {
          return i;
        }
      }
      return chapters.length - 1;
    },
    isChapterUnlocked(userId, chapterIndex, chapters, temporary = isPreviewMode()) {
      if (chapterIndex <= 0) return true;
      return chapterIndex <= this.getHighestUnlockedChapterIndex(userId, chapters, temporary);
    },
    getStudentQuiz(userId, chapterId, temporary = isPreviewMode()) {
      const learner = 'account:' + encodeURIComponent(userId);
      const raw = readRaw('study-quiz:' + learner + ':' + chapterId, null, temporary);
      return raw || { best: 0, choices: null };
    },
    getStudentDoneChapters(userId, temporary = isPreviewMode()) {
      const raw = readRaw('done:' + encodeURIComponent(userId), [], temporary);
      return new Set(Array.isArray(raw) ? raw : []);
    },
    computeStudentAnalytics(user, chapters, temporary = isPreviewMode()) {
      const prof = this.getStudentProfile(user.id, temporary);
      const cls = this.getClassById(prof?.classId, temporary);
      const totalLessons = chapters.length;

      const chapterDetails = chapters.map((ch) => {
        const reading = this.getStudentReading(user.id, ch.id, temporary);
        const quiz = this.getStudentQuiz(user.id, ch.id, temporary);
        const readDone = reading.completed;
        const quizScore10 = quiz.choices !== null ? Number(((quiz.best / ch.questions.length) * 10).toFixed(2)) : null;
        return {
          chapterId: ch.id,
          title: ch.title,
          percent: reading.percent || 0,
          milliseconds: reading.milliseconds || 0,
          activeSeconds: reading.activeSeconds || 0,
          completedAt: reading.completedAt,
          readDone,
          quizBest: quiz.best || 0,
          quizTotal: ch.questions.length,
          quizAttempted: quiz.choices !== null,
          quizScore10
        };
      });

      const readCount = chapterDetails.filter((d) => d.readDone).length;
      const unreadCount = totalLessons - readCount;
      const avgReadPercent = totalLessons
        ? Math.round(chapterDetails.reduce((s, d) => s + (d.readDone ? 100 : d.percent), 0) / totalLessons)
        : 0;

      const attemptedQuizzes = chapterDetails.filter((d) => d.quizAttempted);
      const chapterQuizAvg = attemptedQuizzes.length
        ? Number((attemptedQuizzes.reduce((s, d) => s + d.quizScore10, 0) / attemptedQuizzes.length).toFixed(2))
        : null;

      // Homework & Exam grades (real submissions only)
      const submissions = this.getSubmissions(temporary).filter((s) => s.studentId === user.id);
      const grades = this.getGrades(temporary);

      const hwSubs = submissions.filter((s) => s.kind === 'homework');
      const hwGraded = hwSubs.map((s) => grades[s.id]).filter(Boolean);
      const homeworkAvg = hwGraded.length
        ? Number((hwGraded.reduce((sum, g) => sum + (Number(g.score) / (Number(g.maxScore) || 10)) * 10, 0) / hwGraded.length).toFixed(2))
        : null;

      const examSubs = submissions.filter((s) => s.kind === 'exam');
      const examGraded = examSubs.map((s) => grades[s.id]).filter(Boolean);
      const examAvg = examGraded.length
        ? Number((examGraded.reduce((sum, g) => sum + (Number(g.score) / (Number(g.maxScore) || 10)) * 10, 0) / examGraded.length).toFixed(2))
        : null;

      // Weighted / available overall average (scale 10)
      const components = [chapterQuizAvg, homeworkAvg, examAvg].filter((v) => v !== null);
      const overallAvg = components.length
        ? Number((components.reduce((a, b) => a + b, 0) / components.length).toFixed(2))
        : null;

      let learningStatus = 'Chưa bắt đầu';
      if (readCount === totalLessons && overallAvg !== null && overallAvg >= 8) learningStatus = 'Hoàn thành tốt';
      else if (readCount > 0 || attemptedQuizzes.length > 0 || submissions.length > 0) {
        if (overallAvg !== null && overallAvg < 5) learningStatus = 'Cần hỗ trợ';
        else learningStatus = 'Đang học';
      }

      return {
        user,
        profile: prof,
        studentCode: prof?.studentCode || 'Chưa cập nhật',
        classId: prof?.classId || '',
        classCode: cls?.code || 'Chưa xếp lớp',
        className: cls?.name || 'Chưa xếp lớp',
        totalLessons,
        readCount,
        unreadCount,
        completionPercent: Math.round((readCount * 100) / Math.max(1, totalLessons)),
        avgReadPercent,
        chapterQuizAvg,
        homeworkAvg,
        examAvg,
        overallAvg,
        learningStatus,
        chapterDetails,
        submissions,
        hwSubs,
        examSubs,
        grades
      };
    }
  };

  global.VSFiles = VSFiles;
  global.VSStore = VSStore;
})(window);
