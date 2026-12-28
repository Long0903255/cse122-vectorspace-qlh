/* VectorSpace Interactive 3D Linear Algebra Practice Engine (24 Academic Scenarios across 4 Groups) */
(function (global) {
  'use strict';

  const fmt = (n) => (typeof VSLabelEngine !== 'undefined' ? VSLabelEngine.fmt(n, 2) : String(Math.abs(n) < 1e-6 ? 0 : Math.round(n * 100) / 100).replace('-', '−'));
  const coord = (v) => (typeof VSLabelEngine !== 'undefined' ? VSLabelEngine.coord(v, 2) : `(${v.map(fmt).join(', ')})`);
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const cross = (a, b) => [
    a[1] * b[2] - a[2] * b[1],
    a[2] * b[0] - a[0] * b[2],
    a[0] * b[1] - a[1] * b[0]
  ];
  const norm = (a) => Math.hypot(a[0], a[1], a[2]);
  const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  const scale = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
  const det3 = (u, v, w) => dot(u, cross(v, w));
  const mulMat = (M, v) => [
    M[0][0] * v[0] + M[0][1] * v[1] + M[0][2] * v[2],
    M[1][0] * v[0] + M[1][1] * v[1] + M[1][2] * v[2],
    M[2][0] * v[0] + M[2][1] * v[1] + M[2][2] * v[2]
  ];
  const mulMatMat = (A, B) => [0, 1, 2].map((i) => [0, 1, 2].map((j) =>
    A[i][0] * B[0][j] + A[i][1] * B[1][j] + A[i][2] * B[2][j]
  ));

  const CUBE_V = [
    [-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1],
    [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]
  ];
  const CUBE_E = [
    [0, 1], [1, 2], [2, 3], [3, 0],
    [4, 5], [5, 6], [6, 7], [7, 4],
    [0, 4], [1, 5], [2, 6], [3, 7]
  ];
  const CUBE_F = [
    [0, 1, 2, 3], [4, 5, 6, 7], [0, 1, 5, 4],
    [2, 3, 7, 6], [1, 2, 6, 5], [0, 3, 7, 4]
  ];

  function cubeScene(M, t, showBase = true) {
    const I = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
    const Mt = I.map((row, i) => row.map((v, j) => v + t * (M[i][j] - v)));
    const transformed = CUBE_V.map((v) => mulMat(Mt, v));
    const lines = [];
    if (showBase) {
      CUBE_E.forEach(([i, j]) => lines.push({ a: CUBE_V[i], b: CUBE_V[j], color: '#8ea3c5', dash: true, width: 1.1, alpha: 0.55 }));
    }
    CUBE_E.forEach(([i, j]) => lines.push({ a: transformed[i], b: transformed[j], color: '#5cb8ff', width: 1.8 }));
    const faces = CUBE_F.map((ids) => ({ pts: ids.map((id) => transformed[id]), color: '#5cb8ff', alpha: 0.14 }));
    const e1 = mulMat(Mt, [1, 0, 0]);
    const e2 = mulMat(Mt, [0, 1, 0]);
    const e3 = mulMat(Mt, [0, 0, 1]);
    const u = [1, 1, 1], Au = mulMat(Mt, u);
    const d = det3(e1, e2, e3);
    return {
      faces,
      lines,
      vectors: [
        { to: e1, color: '#5cb8ff', label: 'Ae₁', project: false },
        { to: e2, color: '#45e0ba', label: 'Ae₂', project: false },
        { to: e3, color: '#c084fc', label: 'Ae₃', project: false },
        { to: Au, color: '#ffae52', label: `Au${coord(Au)}`, project: true }
      ],
      det: d,
      Mt
    };
  }

  const GROUPS = [
    { id: 'all', label: 'Tất cả (24)' },
    { id: 'vector', label: 'Vectơ không gian' },
    { id: 'geometry', label: 'Hình học không gian' },
    { id: 'transform', label: 'Ma trận & Biến đổi' },
    { id: 'advanced', label: 'Các trường hợp khó' }
  ];

  const SCENARIOS = [
    // ===== NHÓM 1: VECTOR TRONG KHÔNG GIAN =====
    {
      id: 'single_vec',
      group: 'vector',
      title: 'Vectơ đơn trong không gian Oxyz',
      short: 'Biểu diễn tọa độ (x, y, z) với đường chiếu nét đứt xuống mặt phẳng Oxy và 3 trục.',
      animParam: 'z',
      controls: [
        ['x', 'Hoành độ x', -3, 3, 0.5, 2],
        ['y', 'Tung độ y', -3, 3, 0.5, 2.5],
        ['z', 'Cao độ z', -3, 3, 0.5, 2]
      ],
      build(p) {
        const u = [p.x, p.y, p.z];
        return {
          vectors: [{ to: u, color: '#5cb8ff', label: `u${coord(u)}`, project: true }],
          math: `u = ${coord(u)} · Độ dài ‖u‖ = √(${fmt(p.x)}² + ${fmt(p.y)}² + ${fmt(p.z)}²) = ${fmt(norm(u))}`,
          explain: `Điểm cuối của u chiếu vuông góc theo đường nét đứt xuống hình chiếu (${fmt(p.x)}, ${fmt(p.y)}, 0) trên mặt Oxy rồi chiếu sang trục Ox và Oy.`
        };
      }
    },
    {
      id: 'two_vecs',
      group: 'vector',
      title: 'Hai vectơ trong không gian',
      short: 'So sánh hai vectơ u, v, tích vô hướng u·v và góc tạo bởi chúng.',
      animParam: 'vy',
      controls: [
        ['ux', 'uₓ', -3, 3, 0.5, 2.5],
        ['uy', 'uᵧ', -3, 3, 0.5, 1],
        ['uz', 'u𝓏', -3, 3, 0.5, 1],
        ['vx', 'vₓ', -3, 3, 0.5, 0.5],
        ['vy', 'vᵧ', -3, 3, 0.5, 2.5],
        ['vz', 'v𝓏', -3, 3, 0.5, 1.5]
      ],
      build(p) {
        const u = [p.ux, p.uy, p.uz], v = [p.vx, p.vy, p.vz];
        const dp = dot(u, v);
        const den = norm(u) * norm(v) || 1;
        const deg = (Math.acos(Math.max(-1, Math.min(1, dp / den))) * 180) / Math.PI;
        return {
          vectors: [
            { to: u, color: '#5cb8ff', label: `u${coord(u)}`, project: true },
            { to: v, color: '#45e0ba', label: `v${coord(v)}`, project: true }
          ],
          math: `u · v = ${fmt(dp)} · ‖u‖ = ${fmt(norm(u))}, ‖v‖ = ${fmt(norm(v))} · Góc θ = ${fmt(deg)}°`,
          explain: Math.abs(dp) < 0.08
            ? 'Tích vô hướng xấp xỉ 0 → hai vectơ vuông góc nhau trong không gian ℝ³.'
            : `Hai vectơ lập góc ${fmt(deg)}° (${dp > 0 ? 'góc nhọn' : 'góc tù'}). Thay đổi tọa độ để quan sát sự thay đổi phương và góc.`
        };
      }
    },
    {
      id: 'three_vecs',
      group: 'vector',
      title: 'Ba vectơ & Thể tích hình hộp',
      short: 'Quan sát 3 vectơ u, v, w và thể tích hình hộp V = |det([u, v, w])|.',
      animParam: 'wz',
      controls: [
        ['wx', 'wₓ', -2, 2, 0.5, 0.5],
        ['wy', 'wᵧ', -2, 2, 0.5, 0.5],
        ['wz', 'w𝓏', -2.5, 2.5, 0.25, 2]
      ],
      build(p) {
        const u = [2, 0.5, 0], v = [0.5, 2, 0], w = [p.wx, p.wy, p.wz];
        const uv = add(u, v), uw = add(u, w), vw = add(v, w), uvw = add(uv, w);
        const vol = Math.abs(det3(u, v, w));
        return {
          faces: [
            { pts: [[0, 0, 0], u, uv, v], color: '#5cb8ff', alpha: 0.16 },
            { pts: [w, uw, uvw, vw], color: '#ffae52', alpha: 0.16 }
          ],
          lines: [
            { a: u, b: uv, color: '#5cb8ff', dash: true }, { a: v, b: uv, color: '#45e0ba', dash: true },
            { a: u, b: uw, color: '#ffae52', dash: true }, { a: v, b: vw, color: '#ffae52', dash: true },
            { a: uv, b: uvw, color: '#ffae52', dash: true }, { a: w, b: uw, color: '#5cb8ff', dash: true },
            { a: w, b: vw, color: '#45e0ba', dash: true }, { a: uw, b: uvw, color: '#45e0ba', dash: true },
            { a: vw, b: uvw, color: '#5cb8ff', dash: true }
          ],
          vectors: [
            { to: u, color: '#5cb8ff', label: 'u(2, 0.5, 0)', project: false },
            { to: v, color: '#45e0ba', label: 'v(0.5, 2, 0)', project: false },
            { to: w, color: '#ffae52', label: `w${coord(w)}`, project: true }
          ],
          math: `det([u, v, w]) = ${fmt(det3(u, v, w))} · Thể tích hình hộp V = ${fmt(vol)}`,
          explain: vol < 0.05
            ? 'Thể tích V = 0 → Ba vectơ nằm trong cùng một mặt phẳng (đồng phẳng, phụ thuộc tuyến tính).'
            : 'Ba vectơ tạo thành khối hộp 3D có thể tích khác 0 → hệ 3 vectơ độc lập tuyến tính, lập thành cơ sở của ℝ³.'
        };
      }
    },
    {
      id: 'vec_add_3d',
      group: 'vector',
      title: 'Phép cộng vectơ trong ℝ³',
      short: 'Quy tắc hình bình hành 3D cho tổng u + v.',
      animParam: 'k',
      controls: [
        ['k', 'Hệ số k của v', -1.5, 1.5, 0.1, 1],
        ['uz', 'Cao độ u𝓏', -2, 2.5, 0.5, 1.5]
      ],
      build(p) {
        const u = [2, 0.8, p.uz], v = scale([-0.6, 1.8, 1.2], p.k), s = add(u, v);
        return {
          faces: [{ pts: [[0, 0, 0], u, s, v], color: '#5cb8ff', alpha: 0.16 }],
          lines: [
            { a: u, b: s, color: '#45e0ba', dash: true, width: 1.5 },
            { a: v, b: s, color: '#5cb8ff', dash: true, width: 1.5 }
          ],
          vectors: [
            { to: u, color: '#5cb8ff', label: `u${coord(u)}`, project: true },
            { to: v, color: '#45e0ba', label: `kv${coord(v)}`, project: false },
            { to: s, color: '#ffae52', label: `u+kv${coord(s)}`, project: true }
          ],
          math: `u + kv = ${coord(s)} · ‖u + kv‖ = ${fmt(norm(s))}`,
          explain: 'Đường chéo xuất phát từ gốc O của hình bình hành dựng trên u và kv biểu diễn chính xác vectơ tổng u + kv.'
        };
      }
    },
    {
      id: 'vec_sub_3d',
      group: 'vector',
      title: 'Phép trừ vectơ trong ℝ³',
      short: 'Quan sát vectơ hiệu u − v nối từ đầu v đến đầu u.',
      animParam: 'vx',
      controls: [
        ['vx', 'vₓ', -2.5, 2.5, 0.5, 0.5],
        ['vy', 'vᵧ', -2.5, 2.5, 0.5, 2],
        ['vz', 'v𝓏', -2.5, 2.5, 0.5, 1]
      ],
      build(p) {
        const u = [2.5, 1, 2], v = [p.vx, p.vy, p.vz], d = sub(u, v);
        return {
          lines: [{ a: v, b: u, color: '#ffae52', dash: true, width: 2 }],
          vectors: [
            { to: u, color: '#5cb8ff', label: `u${coord(u)}`, project: true },
            { to: v, color: '#45e0ba', label: `v${coord(v)}`, project: true },
            { to: d, color: '#ffae52', label: `u−v${coord(d)}`, project: true }
          ],
          math: `u − v = ${coord(d)} · Khoảng cách ‖u − v‖ = ${fmt(norm(d))}`,
          explain: 'Vectơ hiệu u − v tại gốc O song song và bằng đoạn nối từ điểm cuối v sang điểm cuối u.'
        };
      }
    },
    {
      id: 'vec_scale_3d',
      group: 'vector',
      title: 'Nhân vectơ với số thực k (Cùng phương)',
      short: 'Thay đổi k từ 1 lên 2 (ví dụ (1, 2, 1) → (2, 4, 2)) hoặc k âm để thấy sự co giãn và đổi chiều.',
      animParam: 'k',
      controls: [
        ['k', 'Hệ số vô hướng k', -2, 2.5, 0.1, 2]
      ],
      build(p) {
        const u = [1, 2, 1], ku = scale(u, p.k);
        return {
          lines: [{ a: scale(u, -2.2), b: scale(u, 2.6), color: '#8ea3c5', dash: true, width: 1.2 }],
          vectors: [
            { to: ku, color: '#ffae52', label: `ku${coord(ku)}`, project: true },
            { to: u, color: '#5cb8ff', label: `u(1, 2, 1)`, project: true }
          ],
          math: `u = (1, 2, 1) → ${fmt(p.k)}u = ${coord(ku)} · ‖ku‖ = |${fmt(p.k)}| · ‖u‖ = ${fmt(norm(ku))}`,
          explain: p.k > 0
            ? `Khi k = ${fmt(p.k)} > 0, vectơ ku cùng hướng với u và độ dài thay đổi ${fmt(p.k)} lần — hai vectơ luôn cùng phương trên một đường thẳng qua gốc O.`
            : p.k < 0
              ? `Khi k = ${fmt(p.k)} < 0, vectơ ku đổi chiều ngược lại nhưng vẫn nằm trên cùng đường thẳng qua gốc O (cùng phương).`
              : 'Khi k = 0, mọi vectơ đều co về đúng gốc tọa độ O(0, 0, 0).'
        };
      }
    },
    {
      id: 'vec_combo_3d',
      group: 'vector',
      title: 'Tổ hợp tuyến tính trong ℝ³',
      short: 'Tạo vectơ w = a·u + b·v + c·k từ 3 vectơ sinh.',
      animParam: 'c',
      controls: [
        ['a', 'Hệ số a', -2, 2, 0.25, 1.25],
        ['b', 'Hệ số b', -2, 2, 0.25, 1],
        ['c', 'Hệ số c', -2, 2, 0.25, 1]
      ],
      build(p) {
        const u = [1.5, 0.3, 0], v = [0.2, 1.5, 0.2], k = [0, 0.2, 1.5];
        const w = add(add(scale(u, p.a), scale(v, p.b)), scale(k, p.c));
        return {
          vectors: [
            { to: u, color: '#5cb8ff', label: 'u', project: false },
            { to: v, color: '#45e0ba', label: 'v', project: false },
            { to: k, color: '#c084fc', label: 'e', project: false },
            { to: w, color: '#ffae52', label: `w${coord(w)}`, project: true }
          ],
          math: `w = ${fmt(p.a)}u + ${fmt(p.b)}v + ${fmt(p.c)}e = ${coord(w)}`,
          explain: 'Mọi điểm trong không gian ℝ³ đều biểu diễn được duy nhất dưới dạng tổ hợp tuyến tính của 3 vectơ độc lập tuyến tính.'
        };
      }
    },

    // ===== NHÓM 2: HÌNH HỌC KHÔNG GIAN =====
    {
      id: 'line_3d',
      group: 'geometry',
      title: 'Đường thẳng trong không gian ℝ³',
      short: 'Phương trình tham số P(t) = P₀ + t·d chạy dọc theo vectơ chỉ phương d.',
      animParam: 't',
      controls: [
        ['t', 'Tham số t', -2, 2, 0.1, 1],
        ['dz', 'd𝓏 (độ dốc)', -1.5, 1.5, 0.25, 0.75]
      ],
      build(p) {
        const p0 = [-1, -0.5, 0.5], d = [1.4, 1, p.dz];
        const pt = add(p0, scale(d, p.t));
        return {
          lines: [{ a: add(p0, scale(d, -2.5)), b: add(p0, scale(d, 2.5)), color: '#5cb8ff', width: 2.3 }],
          vectors: [{ from: p0, to: add(p0, d), color: '#45e0ba', label: `d${coord(d)}`, project: false }],
          points: [
            { pt: p0, color: '#a5b4fc', label: `P₀${coord(p0)}`, project: false },
            { pt, color: '#ffae52', label: `P(t)${coord(pt)}`, project: true }
          ],
          math: `P(t) = ${coord(p0)} + (${fmt(p.t)})·${coord(d)} = ${coord(pt)}`,
          explain: 'Khi tham số t thay đổi liên tục trên ℝ, điểm P(t) quét toàn bộ đường thẳng đi qua P₀ theo hướng vectơ chỉ phương d.'
        };
      }
    },
    {
      id: 'plane_3d',
      group: 'geometry',
      title: 'Mặt phẳng và Vectơ pháp tuyến',
      short: 'Phương trình n·(X − P₀) = 0: mọi vectơ nằm trên mặt phẳng đều vuông góc với pháp tuyến n.',
      animParam: 'nx',
      controls: [
        ['nx', 'Pháp tuyến nₓ', -2, 2, 0.25, 0.5],
        ['ny', 'Pháp tuyến nᵧ', -2, 2, 0.25, 0.5],
        ['d', 'Hằng số dịch d', -1.5, 1.5, 0.25, 0]
      ],
      build(p) {
        const n = [p.nx, p.ny, 2];
        const zAt = (x, y) => (p.d - n[0] * x - n[1] * y) / n[2];
        const quad = [[-2.4, -2.4, zAt(-2.4, -2.4)], [2.4, -2.4, zAt(2.4, -2.4)], [2.4, 2.4, zAt(2.4, 2.4)], [-2.4, 2.4, zAt(-2.4, 2.4)]];
        const center = [0, 0, zAt(0, 0)];
        return {
          faces: [{ pts: quad, color: '#5cb8ff', alpha: 0.24 }],
          vectors: [{ from: center, to: add(center, n), color: '#ffae52', label: `n${coord(n)}`, project: false }],
          points: [{ pt: center, color: '#45e0ba', label: `P₀${coord(center)}`, project: true }],
          math: `${fmt(n[0])}x + ${fmt(n[1])}y + 2z = ${fmt(p.d)} · Pháp tuyến n = ${coord(n)}`,
          explain: 'Xoay góc nhìn để thấy vectơ pháp tuyến n luôn vuông góc tuyệt đối với bề mặt mặt phẳng; thay đổi d làm mặt phẳng tịnh tiến song song.'
        };
      }
    },
    {
      id: 'plane_intersect',
      group: 'geometry',
      title: 'Giao tuyến của hai mặt phẳng',
      short: 'Hai mặt phẳng cắt nhau tạo thành đường thẳng giao tuyến có vectơ chỉ phương d = n₁ × n₂.',
      animParam: 'ang',
      controls: [
        ['ang', 'Góc nghiêng mặt phẳng 2 (°)', 15, 165, 5, 55]
      ],
      build(p) {
        const rad = (p.ang * Math.PI) / 180;
        const p1 = [[-2.4, -2.4, 0], [2.4, -2.4, 0], [2.4, 2.4, 0], [-2.4, 2.4, 0]];
        const cy = Math.cos(rad) * 2.4, cz = Math.sin(rad) * 2.4;
        const p2 = [[-2.4, -cy, -cz], [2.4, -cy, -cz], [2.4, cy, cz], [-2.4, cy, cz]];
        return {
          faces: [
            { pts: p1, color: '#5cb8ff', alpha: 0.22 },
            { pts: p2, color: '#45e0ba', alpha: 0.22 }
          ],
          lines: [{ a: [-2.8, 0, 0], b: [2.8, 0, 0], color: '#ffae52', width: 3.2 }],
          vectors: [
            { to: [0, 0, 1.8], color: '#5cb8ff', label: 'n₁', project: false },
            { to: [0, -Math.sin(rad) * 1.8, Math.cos(rad) * 1.8], color: '#45e0ba', label: 'n₂', project: false },
            { to: [2, 0, 0], color: '#ffae52', label: 'd = n₁×n₂', project: false }
          ],
          math: `Giao tuyến là trục Ox: (t, 0, 0) · Góc nhị diện giữa hai mặt phẳng = ${fmt(Math.min(p.ang, 180 - p.ang))}°`,
          explain: 'Mọi điểm trên đường giao tuyến (màu cam) là nghiệm chung của cả hai phương trình mặt phẳng.'
        };
      }
    },
    {
      id: 'line_plane_hit',
      group: 'geometry',
      title: 'Giao điểm của đường thẳng và mặt phẳng',
      short: 'Tìm điểm xuyên M nơi đường thẳng cắt mặt phẳng z = h.',
      animParam: 'h',
      controls: [
        ['h', 'Độ cao mặt phẳng z = h', -1.5, 2, 0.25, 0.5],
        ['dx', 'Hướng đường thẳng dₓ', -2, 2, 0.25, 1]
      ],
      build(p) {
        const p0 = [-1.2, -1, -1.5], d = [p.dx, 1, 1.5];
        const t = (p.h - p0[2]) / d[2];
        const hit = add(p0, scale(d, t));
        return {
          faces: [{ pts: [[-2.6, -2.6, p.h], [2.6, -2.6, p.h], [2.6, 2.6, p.h], [-2.6, 2.6, p.h]], color: '#5cb8ff', alpha: 0.22 }],
          lines: [{ a: add(p0, scale(d, -0.5)), b: add(p0, scale(d, 3)), color: '#45e0ba', width: 2.3 }],
          points: [{ pt: hit, color: '#ffae52', label: `M${coord(hit)}`, project: true }],
          math: `Mặt phẳng z = ${fmt(p.h)} cắt đường thẳng tại t = ${fmt(t)} ⇒ Giao điểm M = ${coord(hit)}`,
          explain: 'Thay phương trình tham số của đường thẳng vào phương trình mặt phẳng tìm được tham số t duy nhất cho giao điểm M.'
        };
      }
    },
    {
      id: 'angle_two_vecs',
      group: 'geometry',
      title: 'Góc giữa hai vectơ trong không gian',
      short: 'Công thức cos θ = (u · v) / (‖u‖ · ‖v‖) trong ℝ³.',
      animParam: 'ang',
      controls: [
        ['ang', 'Góc xoay quanh Oz (°)', 0, 180, 5, 60],
        ['tilt', 'Nâng cao v𝓏', -2, 2.5, 0.25, 1]
      ],
      build(p) {
        const u = [2.4, 0, 0.6];
        const rad = (p.ang * Math.PI) / 180;
        const v = [Math.cos(rad) * 2.4, Math.sin(rad) * 2.4, p.tilt];
        const dp = dot(u, v);
        const deg = (Math.acos(Math.max(-1, Math.min(1, dp / (norm(u) * norm(v))))) * 180) / Math.PI;
        return {
          faces: [{ pts: [[0, 0, 0], u, v], color: '#ffae52', alpha: 0.14 }],
          vectors: [
            { to: u, color: '#5cb8ff', label: `u${coord(u)}`, project: true },
            { to: v, color: '#45e0ba', label: `v${coord(v)}`, project: true }
          ],
          math: `cos θ = ${fmt(dp / (norm(u) * norm(v)))} ⇒ θ = ${fmt(deg)}°`,
          explain: 'Tam giác tạo bởi O, đầu u và đầu v xác định mặt phẳng chứa góc θ giữa hai vectơ trong không gian 3D.'
        };
      }
    },
    {
      id: 'angle_line_plane',
      group: 'geometry',
      title: 'Góc giữa đường thẳng và mặt phẳng',
      short: 'Tính sin φ = |d · n| / (‖d‖ ‖n‖) giữa đường thẳng và hình chiếu của nó lên mặt phẳng.',
      animParam: 'dz',
      controls: [
        ['dz', 'Thành phần đứng d𝓏', 0, 3, 0.2, 1.6]
      ],
      build(p) {
        const d = [2.2, 1, p.dz], proj = [2.2, 1, 0], n = [0, 0, 2.2];
        const sinPhi = Math.abs(dot(d, n)) / (norm(d) * norm(n));
        const phi = (Math.asin(Math.min(1, sinPhi)) * 180) / Math.PI;
        return {
          faces: [{ pts: [[-2.6, -2.4, 0], [2.6, -2.4, 0], [2.6, 2.4, 0], [-2.6, 2.4, 0]], color: '#5cb8ff', alpha: 0.18 }],
          lines: [{ a: d, b: proj, color: '#ffae52', dash: true, width: 1.8 }],
          vectors: [
            { to: d, color: '#45e0ba', label: `d${coord(d)}`, project: false },
            { to: proj, color: '#ffae52', label: `proj(d)`, project: false },
            { to: n, color: '#5cb8ff', label: 'n(0,0,1)', project: false }
          ],
          math: `sin φ = ${fmt(sinPhi)} ⇒ Góc giữa đường thẳng và mặt Oxy: φ = ${fmt(phi)}°`,
          explain: 'Góc φ giữa đường thẳng và mặt phẳng chính là góc giữa vectơ chỉ phương d với hình chiếu vuông góc của nó lên mặt phẳng (và phụ với góc giữa d và pháp tuyến n).'
        };
      }
    },
    {
      id: 'normal_cross',
      group: 'geometry',
      title: 'Tích có hướng u × v & Vectơ pháp tuyến',
      short: 'Quy tắc bàn tay phải: u × v vuông góc với cả u và v; độ dài ‖u × v‖ bằng diện tích hình bình hành.',
      animParam: 'ang',
      controls: [
        ['ang', 'Góc giữa u và v (°)', 0, 180, 5, 75],
        ['len', 'Độ dài v', 0.5, 2.5, 0.25, 1.8]
      ],
      build(p) {
        const u = [2, 0, 0];
        const rad = (p.ang * Math.PI) / 180;
        const v = [Math.cos(rad) * p.len, Math.sin(rad) * p.len, 0];
        const c = cross(u, v);
        return {
          faces: [{ pts: [[0, 0, 0], u, add(u, v), v], color: '#45e0ba', alpha: 0.22 }],
          vectors: [
            { to: u, color: '#5cb8ff', label: `u${coord(u)}`, project: false },
            { to: v, color: '#45e0ba', label: `v${coord(v)}`, project: false },
            { to: c, color: '#ffae52', label: `u×v${coord(c)}`, project: true }
          ],
          math: `u × v = ${coord(c)} · Diện tích hình bình hành S = ‖u × v‖ = ${fmt(norm(c))}`,
          explain: 'Khi góc bằng 0° hoặc 180° (u, v cùng phương), tích có hướng triệt tiêu về 0; đạt cực đại khi u vuông góc v (90°).'
        };
      }
    },

    // ===== NHÓM 3: MA TRẬN & BIẾN ĐỔI TUYẾN TÍNH =====
    {
      id: 'tf_scale',
      group: 'transform',
      title: 'Biến đổi Co giãn 3D (Scaling)',
      short: 'Ma trận đường chéo diag(sₓ, sᵧ, s𝓏) co giãn khối lập phương dọc theo 3 trục tọa độ.',
      animParam: 't',
      controls: [
        ['t', 'Tiến độ biến đổi t', 0, 1, 0.05, 1],
        ['sx', 'Hệ số sₓ', -2, 2.5, 0.25, 1.75],
        ['sy', 'Hệ số sᵧ', -2, 2.5, 0.25, 1.25],
        ['sz', 'Hệ số s𝓏', -2, 2.5, 0.25, 0.75]
      ],
      build(p, opts) {
        const M = [[p.sx, 0, 0], [0, p.sy, 0], [0, 0, p.sz]];
        const cs = cubeScene(M, p.t, opts.showBase);
        return {
          ...cs,
          math: `det(A) = ${fmt(cs.det)} · Thể tích khối sau biến đổi V = 8 × |det| = ${fmt(8 * Math.abs(cs.det))}`,
          explain: 'Mỗi phần tử trên đường chéo chính phóng đại hoặc nén không gian đúng theo trục tương ứng; giá trị âm lật ngược hướng trục.'
        };
      }
    },
    {
      id: 'tf_rotate',
      group: 'transform',
      title: 'Biến đổi Quay 3D (Rotation)',
      short: 'Ma trận quay trực giao quanh trục Oz bảo toàn độ dài, góc và thể tích (det = 1).',
      animParam: 'ang',
      controls: [
        ['ang', 'Góc quay θ quanh Oz (°)', -180, 180, 5, 55]
      ],
      build(p, opts) {
        const rad = (p.ang * Math.PI) / 180;
        const c = Math.cos(rad), s = Math.sin(rad);
        const M = [[c, -s, 0], [s, c, 0], [0, 0, 1]];
        const cs = cubeScene(M, 1, opts.showBase);
        return {
          ...cs,
          math: `R_z(${fmt(p.ang)}°) · det(R) = ${fmt(cs.det)} · Mọi độ dài và góc được bảo toàn tuyệt đối.`,
          explain: 'Trục Oz là trục quay bất biến (vectơ riêng ứng với trị riêng λ = 1); toàn bộ mặt phẳng ngang quay một góc θ.'
        };
      }
    },
    {
      id: 'tf_reflect',
      group: 'transform',
      title: 'Biến đổi Đối xứng 3D (Reflection)',
      short: 'Phản xạ qua mặt phẳng Oxy đảo chiều trục Oz nên định thức luôn bằng −1.',
      animParam: 't',
      controls: [
        ['t', 'Tiến độ phản xạ t', 0, 1, 0.05, 1]
      ],
      build(p, opts) {
        const M = [[1, 0, 0], [0, 1, 0], [0, 0, -1]];
        const cs = cubeScene(M, p.t, opts.showBase);
        return {
          ...cs,
          faces: [...cs.faces, { pts: [[-2.4, -2.4, 0], [2.4, -2.4, 0], [2.4, 2.4, 0], [-2.4, 2.4, 0]], color: '#45e0ba', alpha: 0.14 }],
          math: `A = diag(1, 1, −1) tại t = ${fmt(p.t)} · det(A(t)) = ${fmt(cs.det)}`,
          explain: 'Khi t = 0.5, khối đi qua trạng thái phẳng (det = 0); khi t = 1, khối lật hoàn toàn sang phía bên kia mặt gương Oxy với det = −1.'
        };
      }
    },
    {
      id: 'tf_shear',
      group: 'transform',
      title: 'Biến đổi Biến dạng trượt 3D (Shear)',
      short: 'Làm nghiêng khối lập phương theo phương ngang nhưng giữ nguyên hoàn toàn thể tích (det = 1).',
      animParam: 'sh',
      controls: [
        ['sh', 'Hệ số trượt k', -1.5, 1.5, 0.1, 0.8]
      ],
      build(p, opts) {
        const M = [[1, 0, p.sh], [0, 1, 0], [0, 0, 1]];
        const cs = cubeScene(M, 1, opts.showBase);
        return {
          ...cs,
          math: `A = [[1, 0, ${fmt(p.sh)}], [0, 1, 0], [0, 0, 1]] · det(A) = ${fmt(cs.det)} (Thể tích không đổi!)`,
          explain: 'Phép trượt đẩy các lớp ngang theo độ cao z tỉ lệ với k; góc bị biến dạng nhưng diện tích đáy và chiều cao không đổi nên thể tích bảo toàn.'
        };
      }
    },
    {
      id: 'tf_project',
      group: 'transform',
      title: 'Biến đổi Phép chiếu 3D xuống mặt Oxy',
      short: 'Ma trận chiếu P = diag(1, 1, 0) ép toàn bộ khối 3D thành hình vuông phẳng trên Oxy (rank = 2, det = 0).',
      animParam: 't',
      controls: [
        ['t', 'Tiến độ chiếu t', 0, 1, 0.05, 1]
      ],
      build(p, opts) {
        const M = [[1, 0, 0], [0, 1, 0], [0, 0, 0]];
        const cs = cubeScene(M, p.t, opts.showBase);
        return {
          ...cs,
          math: `P(t) = diag(1, 1, ${fmt(1 - p.t)}) · det = ${fmt(cs.det)} · ${p.t >= 0.99 ? 'Suy biến (rank = 2, dim ker = 1)' : 'Chưa suy biến'}`,
          explain: 'Khi t → 1, mọi điểm cùng tọa độ (x, y) rơi về cùng một hình chiếu (x, y, 0); ma trận chiếu không khả nghịch vì mất hoàn toàn thông tin trục z.'
        };
      }
    },
    {
      id: 'tf_compose',
      group: 'transform',
      title: 'Biến đổi kết hợp nhiều ma trận (B · A)',
      short: 'Áp dụng liên tiếp Quay A(θ) rồi Co giãn & Trượt B, minh họa bản chất phép nhân ma trận BA.',
      animParam: 't',
      controls: [
        ['t', 'Tiến độ hợp thành t', 0, 1, 0.05, 1],
        ['ang', 'Góc quay A (°)', -90, 90, 5, 45],
        ['sh', 'Trượt B (k)', -1, 1, 0.1, 0.6]
      ],
      build(p, opts) {
        const rad = (p.ang * Math.PI) / 180;
        const A = [[Math.cos(rad), -Math.sin(rad), 0], [Math.sin(rad), Math.cos(rad), 0], [0, 0, 1]];
        const B = [[1.3, p.sh, 0], [0, 0.85, 0], [0, 0, 1.15]];
        const BA = mulMatMat(B, A);
        const cs = cubeScene(BA, p.t, opts.showBase);
        return {
          ...cs,
          math: `det(B·A) = det(B)·det(A) = ${fmt(cs.det)} · Áp dụng A trước, B sau tương đương nhân ma trận C = BA.`,
          explain: 'Phép nhân hai ma trận không giao hoán: quay rồi trượt cho hình dạng khác với trượt rồi quay.'
        };
      }
    },

    // ===== NHÓM 4: CÁC TRƯỜNG HỢP KHÓ =====
    {
      id: 'coplanar_3',
      group: 'advanced',
      title: 'Ba vectơ đồng phẳng vs Không đồng phẳng',
      short: 'Điều chỉnh thành phần lệch h của vectơ thứ ba w. Khi h = 0, w nằm gọn trong mặt phẳng span(u, v).',
      animParam: 'h',
      controls: [
        ['h', 'Độ lệch ra khỏi mặt phẳng h', -2, 2, 0.2, 0]
      ],
      build(p) {
        const u = [2, 0.4, 0.5], v = [0.3, 2, 0.4];
        const w = [1.2, 1.4, 0.48 + p.h];
        const d = det3(u, v, w);
        const coplanar = Math.abs(p.h) < 0.05;
        const corner = (a, b) => add(scale(u, a), scale(v, b));
        return {
          faces: [{ pts: [corner(-1.2, -1.2), corner(1.4, -1.2), corner(1.4, 1.4), corner(-1.2, 1.4)], color: '#5cb8ff', alpha: 0.22 }],
          vectors: [
            { to: u, color: '#5cb8ff', label: 'u', project: false },
            { to: v, color: '#45e0ba', label: 'v', project: false },
            { to: w, color: coplanar ? '#45e0ba' : '#ffae52', label: `w${coord(w)}`, project: true }
          ],
          math: `det([u, v, w]) = ${fmt(d)} → ${coplanar ? 'ĐỒNG PHẲNG (Phụ thuộc tuyến tính, rank = 2)' : 'KHÔNG ĐỒNG PHẲNG (Độc lập tuyến tính, rank = 3)'}`,
          explain: coplanar
            ? 'h = 0: w biểu diễn được thành tổ hợp tuyến tính của u và v nên cả 3 vectơ cùng nằm trên một mặt phẳng.'
            : 'h ≠ 0: w vươn ra khỏi mặt phẳng sinh bởi u, v nên cả 3 vectơ sinh toàn không gian ℝ³.'
        };
      }
    },
    {
      id: 'lin_dep_3d',
      group: 'advanced',
      title: 'Độc lập tuyến tính vs Phụ thuộc tuyến tính',
      short: 'Chuyển đổi mức độ phụ thuộc để quan sát số chiều không gian sinh giảm từ 3 → 2 → 1.',
      animParam: 'mode',
      controls: [
        ['mode', 'Trạng thái (1: dim=1, 2: dim=2, 3: dim=3)', 1, 3, 1, 2]
      ],
      build(p) {
        const m = Math.round(p.mode);
        const u = [1.8, 0.8, 0.5];
        const v = m === 1 ? scale(u, -0.7) : [0.2, 1.9, 0.6];
        const w = m === 1 ? scale(u, 1.35) : m === 2 ? add(scale(u, 0.7), scale(v, 0.8)) : [-0.4, 0.2, 2.2];
        const faces = m === 2 ? [{ pts: [scale(add(u, v), -0.9), sub(u, v), scale(add(u, v), 1.1), sub(v, u)], color: '#5cb8ff', alpha: 0.22 }] : [];
        const lines = m === 1 ? [{ a: scale(u, -2), b: scale(u, 2), color: '#ffae52', dash: true, width: 2 }] : [];
        return {
          faces,
          lines,
          vectors: [
            { to: u, color: '#5cb8ff', label: 'u', project: false },
            { to: v, color: '#45e0ba', label: 'v', project: false },
            { to: w, color: '#ffae52', label: 'w', project: true }
          ],
          math: `Hạng hệ vectơ = ${m} · dim span{u, v, w} = ${m} (${m === 3 ? 'Độc lập tuyến tính' : 'Phụ thuộc tuyến tính'})`,
          explain: m === 1
            ? 'Cả 3 vectơ cùng nằm trên 1 đường thẳng (dim = 1) — phụ thuộc tuyến tính mạnh.'
            : m === 2
              ? 'w là tổ hợp tuyến tính của u và v nên cả 3 cùng nằm trên 1 mặt phẳng (dim = 2) — phụ thuộc tuyến tính.'
              : 'Không vectơ nào là tổ hợp của hai vectơ còn lại (dim = 3) — độc lập tuyến tính.'
        };
      }
    },
    {
      id: 'planes_cases',
      group: 'advanced',
      title: 'Hai mặt phẳng: Song song / Cắt nhau / Trùng nhau',
      short: 'Điều chỉnh độ nghiêng α và độ dịch h để khảo sát đủ 3 vị trí tương đối của hai mặt phẳng.',
      animParam: 'h',
      controls: [
        ['tilt', 'Độ nghiêng α của mặt phẳng 2', 0, 1.5, 0.25, 0],
        ['h', 'Độ dịch chuyển h', -1.8, 1.8, 0.3, 1.2]
      ],
      build(p) {
        const p1 = [[-2.4, -2.4, 0], [2.4, -2.4, 0], [2.4, 2.4, 0], [-2.4, 2.4, 0]];
        const z2 = (x) => p.tilt * x + p.h;
        const p2 = [[-2.4, -2.4, z2(-2.4)], [2.4, -2.4, z2(2.4)], [2.4, 2.4, z2(2.4)], [-2.4, 2.4, z2(-2.4)]];
        const parallel = Math.abs(p.tilt) < 1e-6;
        const coincident = parallel && Math.abs(p.h) < 1e-6;
        const lines = !parallel ? [{ a: [-p.h / p.tilt, -2.4, 0], b: [-p.h / p.tilt, 2.4, 0], color: '#ffae52', width: 3 }] : [];
        return {
          faces: [
            { pts: p1, color: '#5cb8ff', alpha: 0.22 },
            { pts: p2, color: coincident ? '#ffae52' : '#45e0ba', alpha: 0.24 }
          ],
          lines,
          math: coincident
            ? 'Trạng thái: HAI MẶT PHẲNG TRÙNG NHAU (Vô số nghiệm trên toàn mặt phẳng, rank A = rank [A|b] = 1).'
            : parallel
              ? `Trạng thái: HAI MẶT PHẲNG SONG SONG cách nhau ${fmt(Math.abs(p.h))} (Hệ VÔ NGHIỆM, rank A = 1 < rank [A|b] = 2).`
              : `Trạng thái: HAI MẶT PHẲNG CẮT NHAU theo giao tuyến x = ${fmt(-p.h / p.tilt)}, z = 0 (rank = 2).`,
          explain: 'Đặt α = 0 và kéo h qua 0 để so sánh trực tiếp mặt phẳng song song (vô nghiệm) với mặt phẳng trùng nhau (vô số nghiệm); tăng α > 0 để thấy giao tuyến cắt nhau.'
        };
      }
    },
    {
      id: 'line_plane_cases',
      group: 'advanced',
      title: 'Đường thẳng & Mặt phẳng: Cắt / Song song / Nằm trong',
      short: 'Khảo sát d·n = 0 (song song hoặc nằm trong) so với d·n ≠ 0 (cắt tại 1 điểm).',
      animParam: 'dz',
      controls: [
        ['dz', 'Thành phần đứng d𝓏 của đường thẳng', -1, 1.5, 0.25, 0],
        ['h', 'Cao độ điểm gốc P₀ (z₀)', -1.5, 1.5, 0.5, 1]
      ],
      build(p) {
        const p0 = [-1.5, -1, p.h], d = [1.8, 1.2, p.dz];
        const parallel = Math.abs(p.dz) < 1e-6;
        const inside = parallel && Math.abs(p.h) < 1e-6;
        const points = [];
        if (!parallel) {
          const t = -p.h / p.dz;
          points.push({ pt: add(p0, scale(d, t)), color: '#ffae52', label: 'Giao điểm M', project: true });
        }
        return {
          faces: [{ pts: [[-2.6, -2.6, 0], [2.6, -2.6, 0], [2.6, 2.6, 0], [-2.6, 2.6, 0]], color: '#5cb8ff', alpha: 0.22 }],
          lines: [{ a: add(p0, scale(d, -1)), b: add(p0, scale(d, 2.2)), color: inside ? '#ffae52' : '#45e0ba', width: 2.8 }],
          points,
          math: inside
            ? 'd·n = 0 và P₀ ∈ (P) ⇒ ĐƯỜNG THẲNG NẰM TRONG MẶT PHẲNG (vô số điểm chung).'
            : parallel
              ? `d·n = 0 và P₀ ∉ (P) ⇒ ĐƯỜNG THẲNG SONG SONG MẶT PHẲNG (khoảng cách = ${fmt(Math.abs(p.h))}, không có điểm chung).`
              : `d·n = ${fmt(p.dz)} ≠ 0 ⇒ ĐƯỜNG THẲNG CẮT MẶT PHẲNG TẠI DUY NHẤT 1 ĐIỂM.`,
          explain: 'Đặt d𝓏 = 0 và kéo z₀ về 0 để chuyển đường thẳng từ song song sang nằm trọn trong mặt phẳng Oxy.'
        };
      }
    }
  ];

  function getScenario(id) {
    return SCENARIOS.find((s) => s.id === id) || SCENARIOS[0];
  }

  function renderWorkspace(activeId, activeGroup = 'all') {
    const scenario = getScenario(activeId);
    const filtered = activeGroup === 'all' ? SCENARIOS : SCENARIOS.filter((s) => s.group === activeGroup);
    const groupTabs = GROUPS.map((g) =>
      `<button type="button" class="tab${activeGroup === g.id ? ' active' : ''}" data-lab3d-group="${g.id}" aria-pressed="${activeGroup === g.id}">${g.label}</button>`
    ).join('');
    const listHtml = filtered.map((s) =>
      `<button type="button" class="lab3d-item${s.id === scenario.id ? ' active' : ''}" data-lab3d-select="${s.id}">
        <span class="badge neutral">${GROUPS.find((g) => g.id === s.group)?.label || ''}</span>
        <strong>${s.title}</strong>
        <small>${s.short}</small>
      </button>`
    ).join('');
    const sliders = scenario.controls.map(([id, label, min, max, step, val]) =>
      `<label class="v2d-slider"><span>${label}</span><output data-l3d-out="${id}">${fmt(val)}</output><input type="range" data-l3d-param="${id}" min="${min}" max="${max}" step="${step}" value="${val}"></label>`
    ).join('');

    return `
      <div class="lab3d-shell" data-lab3d-root="${scenario.id}" data-lab3d-active-group="${activeGroup}">
        <div class="tabs lab3d-groups" role="group" aria-label="Nhóm mô hình 3D">${groupTabs}</div>
        <div class="lab3d-grid">
          <aside class="card panel lab3d-sidebar" aria-label="Danh sách mô hình 3D">
            <h2>Mô hình thực hành (${filtered.length})</h2>
            <div class="lab3d-list">${listHtml}</div>
          </aside>
          <section class="lab3d-main">
            <div class="card lab3d-stage-card">
              <div class="v2d-head">
                <div>
                  <span class="badge">Không gian Oxyz · 3D tương tác</span>
                  <h2>${scenario.title}</h2>
                </div>
                <div class="v2d-tools">
                  <button type="button" class="btn btn-secondary compact" data-l3d-zoom="1.18" title="Phóng to">+</button>
                  <button type="button" class="btn btn-secondary compact" data-l3d-zoom="0.84" title="Thu nhỏ">−</button>
                  <button type="button" class="btn btn-primary compact" data-l3d-play>▶ Chạy mô phỏng</button>
                  <button type="button" class="btn btn-secondary compact" data-l3d-reset>Đặt lại</button>
                </div>
              </div>
              <div class="v2d-stage-wrap">
                <canvas class="lab3d-canvas" width="840" height="470" tabindex="0" aria-label="${scenario.title}"></canvas>
                <span class="v2d-hint">Kéo chuột xoay 3D · Giữ Shift + kéo để di chuyển · Cuộn chuột phóng to/thu nhỏ</span>
              </div>
              <div class="lab3d-toggles">
                <label class="v2d-toggle"><input type="checkbox" data-l3d-grid checked> Lưới không gian</label>
                <label class="v2d-toggle"><input type="checkbox" data-l3d-proj checked> Đường chiếu nét đứt & tọa độ</label>
                ${scenario.group === 'transform' ? '<label class="v2d-toggle"><input type="checkbox" data-l3d-base checked> Hiện khối ban đầu</label>' : ''}
              </div>
              <div class="v2d-controls">${sliders}</div>
              <div class="lab3d-readout-box">
                <p class="v2d-readout" data-l3d-math aria-live="polite"></p>
                <p class="lab3d-explain" data-l3d-explain></p>
              </div>
            </div>
          </section>
        </div>
      </div>`;
  }

  let activeAnimFrame = null;

  function stopAnim() {
    if (activeAnimFrame !== null) {
      cancelAnimationFrame(activeAnimFrame);
      activeAnimFrame = null;
    }
  }

  function mount(root) {
    stopAnim();
    if (!root) return;
    const scenario = getScenario(root.dataset.lab3dRoot);
    const canvas = root.querySelector('.lab3d-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const mathEl = root.querySelector('[data-l3d-math]');
    const explainEl = root.querySelector('[data-l3d-explain]');
    const playBtn = root.querySelector('[data-l3d-play]');

    const W = 840, H = 470;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = W * dpr;
    canvas.height = H * dpr;

    const st = {
      yaw: -0.72,
      pitch: 0.48,
      zoom: 1,
      panX: 0,
      panY: 0,
      showGrid: true,
      showProj: true,
      showBase: true,
      playing: false,
      params: Object.fromEntries(scenario.controls.map(([id, , , , , val]) => [id, val]))
    };

    function project([x, y, z]) {
      const cy = Math.cos(st.yaw), sy = Math.sin(st.yaw);
      const cp = Math.cos(st.pitch), sp = Math.sin(st.pitch);
      const rx = cy * x - sy * y;
      const ry = sy * x + cy * y;
      const sx = W / 2 + st.panX + rx * 62 * st.zoom;
      const sy2 = H / 2 + st.panY + (ry * sp - z * cp) * 62 * st.zoom;
      const depth = ry * cp + z * sp;
      return [sx, sy2, depth];
    }

    function drawLine(a, b, color, width = 1.6, dash = false, alpha = 1) {
      const [x1, y1] = project(a), [x2, y2] = project(b);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.lineCap = 'round';
      ctx.setLineDash(dash ? [6, 5] : []);
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
      ctx.restore();
      return [x1, y1, x2, y2];
    }

    function render() {
      ctx.save();
      ctx.scale(dpr, dpr);

      const placer = VSLabelEngine.createPlacer({ width: W, height: H, pad: 8, ctx });
      const seenProj = new Set();
      const [ox, oy] = project([0, 0, 0]);
      placer.addPoint(ox, oy, 10);

      function queueTag(pt, text, color, opts = {}) {
        if (!st.showProj || !text) return;
        const [x, y] = project(pt);
        placer.enqueue({
          x, y, text, color,
          bg: opts.bg ?? 'rgba(11, 22, 41, 0.90)',
          border: opts.border ?? color,
          fontSize: opts.fontSize || 12.5,
          pillPadX: opts.pillPadX ?? 5,
          pillPadY: opts.pillPadY ?? 2.5,
          priority: opts.priority ?? 2,
          dirX: opts.dirX ?? (x - ox || 1),
          dirY: opts.dirY ?? (y - oy || -1),
          leader: opts.leader !== false,
          minLeaderDist: opts.minLeaderDist ?? 18,
          kind: opts.kind || 'label'
        });
      }

      function drawDashed3DProj(pt, color) {
        if (!st.showProj) return;
        const [x, y, z] = pt;
        const floor = [x, y, 0];
        if (Math.abs(z) > 0.05) drawLine(pt, floor, color, 1.3, true, 0.65);
        if (Math.abs(y) > 0.05) drawLine(floor, [x, 0, 0], color, 1.15, true, 0.45);
        if (Math.abs(x) > 0.05) drawLine(floor, [0, y, 0], color, 1.15, true, 0.45);
        if (Math.abs(z) > 0.05) {
          const [fx, fy] = project(floor);
          ctx.save();
          ctx.fillStyle = color;
          ctx.globalAlpha = 0.75;
          ctx.beginPath();
          ctx.arc(fx, fy, 3, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
        // Queue distinct axis coordinate chips for x, y, z projections (deduplicated)
        if (Math.abs(x) > 0.05) {
          const tx = fmt(x);
          if (!seenProj.has('x:' + tx)) {
            seenProj.add('x:' + tx);
            const [ax, ay] = project([x, 0, 0]);
            ctx.fillStyle = color; ctx.beginPath(); ctx.arc(ax, ay, 2.8, 0, Math.PI * 2); ctx.fill();
            queueTag([x, 0, 0], 'x=' + tx, '#e7f1ff', { border: color, fontSize: 10.5, pillPadX: 4, pillPadY: 1.5, priority: 3, kind: 'proj' });
          }
        }
        if (Math.abs(y) > 0.05) {
          const ty = fmt(y);
          if (!seenProj.has('y:' + ty)) {
            seenProj.add('y:' + ty);
            const [bx, by] = project([0, y, 0]);
            ctx.fillStyle = color; ctx.beginPath(); ctx.arc(bx, by, 2.8, 0, Math.PI * 2); ctx.fill();
            queueTag([0, y, 0], 'y=' + ty, '#e7f1ff', { border: color, fontSize: 10.5, pillPadX: 4, pillPadY: 1.5, priority: 3, kind: 'proj' });
          }
        }
        if (Math.abs(z) > 0.05) {
          const tz = fmt(z);
          if (!seenProj.has('z:' + tz)) {
            seenProj.add('z:' + tz);
            drawLine(pt, [0, 0, z], color, 1.0, true, 0.35);
            const [cx, cy] = project([0, 0, z]);
            ctx.fillStyle = color; ctx.beginPath(); ctx.arc(cx, cy, 2.8, 0, Math.PI * 2); ctx.fill();
            queueTag([0, 0, z], 'z=' + tz, '#e7f1ff', { border: color, fontSize: 10.5, pillPadX: 4, pillPadY: 1.5, priority: 3, kind: 'proj' });
          }
        }
      }

      function drawVector(vec) {
        const from = vec.from || [0, 0, 0];
        const to = vec.to;
        const [x1, y1, x2, y2] = drawLine(from, to, vec.color, 3, false, 1);
        placer.addSegment(x1, y1, x2, y2, 1.6);
        placer.addPoint(x2, y2, 9);
        if (Math.hypot(x2 - x1, y2 - y1) > 8) {
          const ang = Math.atan2(y2 - y1, x2 - x1);
          ctx.save();
          ctx.fillStyle = vec.color;
          ctx.beginPath();
          ctx.moveTo(x2, y2);
          ctx.lineTo(x2 - 12 * Math.cos(ang - 0.38), y2 - 12 * Math.sin(ang - 0.38));
          ctx.lineTo(x2 - 12 * Math.cos(ang + 0.38), y2 - 12 * Math.sin(ang + 0.38));
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        }
        if (vec.label) {
          queueTag(to, vec.label, vec.color, { priority: 2, dirX: x2 - x1 || 1, dirY: y2 - y1 || -1, kind: 'vector' });
        }
      }

      const grad = ctx.createRadialGradient(W * 0.55, H * 0.45, 30, W * 0.5, H * 0.5, W * 0.75);
      grad.addColorStop(0, '#183057');
      grad.addColorStop(1, '#0b1629');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);

      // Floor grid on Oxy
      if (st.showGrid) {
        for (let i = -3; i <= 3; i++) {
          drawLine([-3, i, 0], [3, i, 0], '#3e628f', i === 0 ? 0.1 : 1, false, 0.35);
          drawLine([i, -3, 0], [i, 3, 0], '#3e628f', i === 0 ? 0.1 : 1, false, 0.35);
        }
      }

      // 3 Axes Oxyz
      const axX = drawLine([-3.4, 0, 0], [3.5, 0, 0], '#96b4dc', 1.5, false, 0.85);
      const axY = drawLine([0, -3.4, 0], [0, 3.5, 0], '#96b4dc', 1.5, false, 0.85);
      const axZ = drawLine([0, 0, -2.8], [0, 0, 3.2], '#96b4dc', 1.5, false, 0.85);
      placer.addSegment(axX[0], axX[1], axX[2], axX[3], 1.2);
      placer.addSegment(axY[0], axY[1], axY[2], axY[3], 1.2);
      placer.addSegment(axZ[0], axZ[1], axZ[2], axZ[3], 1.2);

      queueTag([3.6, 0, 0], 'Ox', '#d6e7ff', { border: 'rgba(150,180,220,0.5)', priority: 1, dirX: axX[2] - ox, dirY: axX[3] - oy, leader: false, kind: 'axis' });
      queueTag([0, 3.6, 0], 'Oy', '#d6e7ff', { border: 'rgba(150,180,220,0.5)', priority: 1, dirX: axY[2] - ox, dirY: axY[3] - oy, leader: false, kind: 'axis' });
      queueTag([0, 0, 3.3], 'Oz', '#d6e7ff', { border: 'rgba(150,180,220,0.5)', priority: 1, dirX: axZ[2] - ox, dirY: axZ[3] - oy, leader: false, kind: 'axis' });
      queueTag([0, 0, 0], 'O', '#ffffff', { border: 'rgba(255,255,255,0.45)', fontSize: 12, pillPadX: 4, pillPadY: 2, priority: 1, dirX: -1, dirY: 1, leader: false, kind: 'origin' });

      const scene = scenario.build(st.params, { showBase: st.showBase });

      // Sort faces by average depth (painter's algorithm)
      const faces = (scene.faces || []).map((f) => {
        const proj = f.pts.map(project);
        const avgD = proj.reduce((s, p) => s + p[2], 0) / proj.length;
        return { ...f, proj, avgD };
      }).sort((a, b) => a.avgD - b.avgD);

      faces.forEach((f) => {
        ctx.save();
        ctx.fillStyle = f.color || '#5cb8ff';
        ctx.globalAlpha = f.alpha ?? 0.2;
        ctx.beginPath();
        f.proj.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
        ctx.closePath();
        ctx.fill();
        ctx.globalAlpha = Math.min(0.85, (f.alpha ?? 0.2) * 3);
        ctx.strokeStyle = f.color || '#5cb8ff';
        ctx.lineWidth = 1.25;
        ctx.stroke();
        ctx.restore();
      });

      // Lines
      (scene.lines || []).forEach((ln) => {
        const seg = drawLine(ln.a, ln.b, ln.color || '#5cb8ff', ln.width || 1.6, Boolean(ln.dash), ln.alpha ?? 0.92);
        if (!ln.dash) placer.addSegment(seg[0], seg[1], seg[2], seg[3], 0.8);
      });

      // Dashed projections first
      (scene.vectors || []).forEach((v) => { if (v.project) drawDashed3DProj(v.to, v.color); });
      (scene.points || []).forEach((pt) => { if (pt.project) drawDashed3DProj(pt.pt, pt.color); });

      // Vectors
      (scene.vectors || []).forEach(drawVector);

      // Points
      (scene.points || []).forEach((pt) => {
        const [x, y] = project(pt.pt);
        placer.addPoint(x, y, 9);
        ctx.save();
        ctx.fillStyle = pt.color || '#ffae52';
        ctx.beginPath();
        ctx.arc(x, y, 5.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#0b1629';
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.restore();
        if (pt.label) queueTag(pt.pt, pt.label, pt.color || '#ffae52', { priority: 2, kind: 'point' });
      });

      // Origin O dot
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(ox, oy, 3.6, 0, Math.PI * 2);
      ctx.fill();

      // Render ALL 3D labels collision-free ON TOP of all faces & vectors!
      placer.renderCanvas(ctx);

      ctx.restore();

      if (mathEl) mathEl.textContent = scene.math || '';
      if (explainEl) explainEl.textContent = scene.explain || '';
    }

    // Bind sliders
    root.querySelectorAll('[data-l3d-param]').forEach((inp) => {
      inp.addEventListener('input', () => {
        st.playing = false;
        stopAnim();
        if (playBtn) playBtn.textContent = '▶ Chạy mô phỏng';
        const id = inp.dataset.l3dParam;
        st.params[id] = Number(inp.value);
        const out = root.querySelector(`[data-l3d-out="${id}"]`);
        if (out) out.textContent = fmt(st.params[id]);
        render();
      });
    });

    root.querySelectorAll('[data-l3d-zoom]').forEach((btn) => {
      btn.addEventListener('click', () => {
        st.zoom = Math.max(0.45, Math.min(2.4, st.zoom * Number(btn.dataset.l3dZoom)));
        render();
      });
    });

    root.querySelector('[data-l3d-grid]')?.addEventListener('change', (e) => { st.showGrid = e.target.checked; render(); });
    root.querySelector('[data-l3d-proj]')?.addEventListener('change', (e) => { st.showProj = e.target.checked; render(); });
    root.querySelector('[data-l3d-base]')?.addEventListener('change', (e) => { st.showBase = e.target.checked; render(); });

    root.querySelector('[data-l3d-reset]')?.addEventListener('click', () => {
      st.playing = false;
      stopAnim();
      if (playBtn) playBtn.textContent = '▶ Chạy mô phỏng';
      st.yaw = -0.72; st.pitch = 0.48; st.zoom = 1; st.panX = 0; st.panY = 0;
      st.showGrid = true; st.showProj = true; st.showBase = true;
      scenario.controls.forEach(([id, , , , , val]) => {
        st.params[id] = val;
        const inp = root.querySelector(`[data-l3d-param="${id}"]`);
        const out = root.querySelector(`[data-l3d-out="${id}"]`);
        if (inp) inp.value = String(val);
        if (out) out.textContent = fmt(val);
      });
      render();
    });

    // Animation Play / Pause
    playBtn?.addEventListener('click', () => {
      if (st.playing) {
        st.playing = false;
        stopAnim();
        playBtn.textContent = '▶ Chạy mô phỏng';
        return;
      }
      const ctrl = scenario.controls.find(([id]) => id === scenario.animParam) || scenario.controls[0];
      if (!ctrl) return;
      const [id, , min, max, step] = ctrl;
      st.playing = true;
      playBtn.textContent = '⏸ Tạm dừng';
      const startTime = performance.now();
      const tick = (now) => {
        if (!st.playing || !canvas.isConnected) { stopAnim(); return; }
        const phase = ((now - startTime) % 4000) / 4000;
        const wave = 0.5 - 0.5 * Math.cos(phase * Math.PI * 2);
        const raw = min + (max - min) * wave;
        const snapped = Math.round(raw / step) * step;
        st.params[id] = snapped;
        st.yaw += 0.004;
        const inp = root.querySelector(`[data-l3d-param="${id}"]`);
        const out = root.querySelector(`[data-l3d-out="${id}"]`);
        if (inp) inp.value = String(snapped);
        if (out) out.textContent = fmt(snapped);
        render();
        activeAnimFrame = requestAnimationFrame(tick);
      };
      activeAnimFrame = requestAnimationFrame(tick);
    });

    // Drag to rotate / Shift+drag to pan / Wheel to zoom
    let drag = null;
    canvas.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      drag = { x: e.clientX, y: e.clientY, pan: e.shiftKey };
      canvas.setPointerCapture(e.pointerId);
      canvas.classList.add('is-dragging');
    });
    canvas.addEventListener('pointermove', (e) => {
      if (!drag) return;
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (drag.pan) {
        st.panX += dx; st.panY += dy;
      } else {
        st.yaw += dx * 0.011;
        st.pitch = Math.max(-1.4, Math.min(1.4, st.pitch + dy * 0.011));
      }
      drag.x = e.clientX; drag.y = e.clientY;
      render();
    });
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach((ev) => {
      canvas.addEventListener(ev, () => { drag = null; canvas.classList.remove('is-dragging'); });
    });
    canvas.addEventListener('wheel', (e) => {
      e.preventDefault();
      st.zoom = Math.max(0.45, Math.min(2.4, st.zoom * (e.deltaY < 0 ? 1.09 : 0.91)));
      render();
    }, { passive: false });
    canvas.addEventListener('keydown', (e) => {
      const m = { ArrowLeft: [-0.12, 0], ArrowRight: [0.12, 0], ArrowUp: [0, -0.1], ArrowDown: [0, 0.1] }[e.key];
      if (!m) return;
      e.preventDefault();
      st.yaw += m[0];
      st.pitch = Math.max(-1.4, Math.min(1.4, st.pitch + m[1]));
      render();
    });

    render();
  }

  global.VSLab3D = {
    GROUPS,
    SCENARIOS,
    getScenario,
    renderWorkspace,
    mount,
    stopAnim
  };
})(window);
