/* VectorSpace Interactive 2D Mathematical Visualizer (with Dashed Projection Lines, Zoom/Pan, Grid & Coordinate Toggles) */
(function (global) {
  'use strict';

  const fmt = (n) => (typeof VSLabelEngine !== 'undefined' ? VSLabelEngine.fmt(n, 2) : String(Math.abs(n) < 1e-6 ? 0 : Math.round(n * 100) / 100).replace('-', '−'));

  const PRESETS = {
    vec_add: {
      title: 'Phép cộng vectơ (Quy tắc hình bình hành)',
      caption: 'Kéo thanh trượt để thay đổi tọa độ u và v. Quan sát đường chiếu nét đứt đối chiếu tọa độ trên trục Ox, Oy.',
      controls: [
        ['ux', 'uₓ', -4, 4, 0.5, 3],
        ['uy', 'uᵧ', -4, 4, 0.5, 2],
        ['vx', 'vₓ', -4, 4, 0.5, 1.5],
        ['vy', 'vᵧ', -4, 4, 0.5, 3]
      ],
      build(p) {
        const u = [p.ux, p.uy], v = [p.vx, p.vy], s = [p.ux + p.vx, p.uy + p.vy];
        return {
          polys: [{ pts: [[0, 0], u, s, v], fill: 'rgba(92,184,255,0.12)', stroke: 'rgba(92,184,255,0.35)' }],
          lines: [
            { a: u, b: s, color: '#45e0ba', dash: [6, 5], width: 1.4 },
            { a: v, b: s, color: '#5cb8ff', dash: [6, 5], width: 1.4 }
          ],
          vectors: [
            { from: [0, 0], to: u, color: '#5cb8ff', label: `u(${fmt(u[0])}, ${fmt(u[1])})`, project: true },
            { from: [0, 0], to: v, color: '#45e0ba', label: `v(${fmt(v[0])}, ${fmt(v[1])})`, project: true },
            { from: [0, 0], to: s, color: '#ffae52', label: `u+v(${fmt(s[0])}, ${fmt(s[1])})`, project: true }
          ],
          summary: `u + v = (${fmt(u[0])} + ${fmt(v[0])}, ${fmt(u[1])} + ${fmt(v[1])}) = (${fmt(s[0])}, ${fmt(s[1])}) · ‖u + v‖ = ${fmt(Math.hypot(s[0], s[1]))}`
        };
      }
    },

    vec_sub: {
      title: 'Phép trừ vectơ (Vectơ hiệu u − v)',
      caption: 'Vectơ hiệu u − v nối từ điểm cuối của v đến điểm cuối của u và có cùng tọa độ với vectơ xuất phát từ gốc O.',
      controls: [
        ['ux', 'uₓ', -4, 4, 0.5, 3.5],
        ['uy', 'uᵧ', -4, 4, 0.5, 3],
        ['vx', 'vₓ', -4, 4, 0.5, 1.5],
        ['vy', 'vᵧ', -4, 4, 0.5, 1]
      ],
      build(p) {
        const u = [p.ux, p.uy], v = [p.vx, p.vy], d = [p.ux - p.vx, p.uy - p.vy];
        return {
          lines: [
            { a: v, b: u, color: '#ffae52', dash: [5, 4], width: 1.6 }
          ],
          vectors: [
            { from: [0, 0], to: u, color: '#5cb8ff', label: `u(${fmt(u[0])}, ${fmt(u[1])})`, project: true },
            { from: [0, 0], to: v, color: '#45e0ba', label: `v(${fmt(v[0])}, ${fmt(v[1])})`, project: true },
            { from: [0, 0], to: d, color: '#ffae52', label: `u−v(${fmt(d[0])}, ${fmt(d[1])})`, project: true }
          ],
          summary: `u − v = (${fmt(d[0])}, ${fmt(d[1])}) · Khoảng cách giữa đầu mút u và v: d(u,v) = ‖u − v‖ = ${fmt(Math.hypot(d[0], d[1]))}`
        };
      }
    },

    dot_angle: {
      title: 'Tích vô hướng và góc giữa hai vectơ',
      caption: 'Quan sát góc θ và dấu của tích vô hướng u·v. Khi θ = 90°, hai vectơ vuông góc và u·v = 0.',
      controls: [
        ['ux', 'uₓ', -4, 4, 0.5, 3],
        ['uy', 'uᵧ', -4, 4, 0.5, 1],
        ['ang', 'Góc của v (°)', 0, 180, 5, 65]
      ],
      build(p) {
        const u = [p.ux, p.uy];
        const rad = (p.ang * Math.PI) / 180;
        const v = [Math.cos(rad) * 3.2, Math.sin(rad) * 3.2];
        const dot = u[0] * v[0] + u[1] * v[1];
        const nu = Math.hypot(u[0], u[1]) || 1;
        const nv = Math.hypot(v[0], v[1]) || 1;
        const cosT = Math.max(-1, Math.min(1, dot / (nu * nv)));
        const deg = (Math.acos(cosT) * 180) / Math.PI;
        const projScale = dot / (nu * nu);
        const proj = [u[0] * projScale, u[1] * projScale];
        return {
          angleArc: { u, v, label: `θ ≈ ${fmt(deg)}°` },
          lines: [{ a: v, b: proj, color: '#f59e0b', dash: [5, 4], width: 1.4 }],
          vectors: [
            { from: [0, 0], to: u, color: '#5cb8ff', label: `u(${fmt(u[0])}, ${fmt(u[1])})`, project: true },
            { from: [0, 0], to: v, color: '#45e0ba', label: `v(${fmt(v[0])}, ${fmt(v[1])})`, project: true },
            { from: [0, 0], to: proj, color: '#ffae52', label: `proj`, project: false }
          ],
          summary: `u · v = ${fmt(dot)} · ‖u‖ = ${fmt(nu)}, ‖v‖ = ${fmt(nv)} · θ = ${fmt(deg)}° ${Math.abs(dot) < 0.08 ? '(Vuông góc!)' : dot > 0 ? '(Góc nhọn)' : '(Góc tù)'}`
        };
      }
    },

    linear_comb: {
      title: 'Tổ hợp tuyến tính từ hai vectơ cơ sở',
      caption: 'Thay đổi hệ số a, b để biểu diễn vectơ w = a·u + b·v trong mặt phẳng tọa độ.',
      controls: [
        ['a', 'Hệ số a', -2.5, 2.5, 0.25, 1.5],
        ['b', 'Hệ số b', -2.5, 2.5, 0.25, 1]
      ],
      build(p) {
        const u = [2, 0.5], v = [0.5, 2];
        const au = [p.a * u[0], p.a * u[1]];
        const bv = [p.b * v[0], p.b * v[1]];
        const w = [au[0] + bv[0], au[1] + bv[1]];
        return {
          polys: [{ pts: [[0, 0], au, w, bv], fill: 'rgba(255,174,82,0.12)', stroke: 'rgba(255,174,82,0.35)' }],
          lines: [
            { a: au, b: w, color: '#45e0ba', dash: [5, 4], width: 1.3 },
            { a: bv, b: w, color: '#5cb8ff', dash: [5, 4], width: 1.3 }
          ],
          vectors: [
            { from: [0, 0], to: u, color: '#5cb8ff', label: 'u(2, 0.5)', project: false },
            { from: [0, 0], to: v, color: '#45e0ba', label: 'v(0.5, 2)', project: false },
            { from: [0, 0], to: w, color: '#ffae52', label: `w(${fmt(w[0])}, ${fmt(w[1])})`, project: true }
          ],
          summary: `w = ${fmt(p.a)}u + ${fmt(p.b)}v = (${fmt(w[0])}, ${fmt(w[1])})`
        };
      }
    },

    linear_indep: {
      title: 'Độc lập tuyến tính và Phụ thuộc tuyến tính',
      caption: 'Điều chỉnh tham số m của v = (2, m). Khi m = 1, hai vectơ cùng phương (phụ thuộc tuyến tính, det = 0).',
      controls: [
        ['m', 'Tung độ m của v(2, m)', -3, 3, 0.25, 2]
      ],
      build(p) {
        const u = [2, 1], v = [2, p.m];
        const det = u[0] * v[1] - u[1] * v[0];
        const dep = Math.abs(det) < 1e-6;
        return {
          polys: dep ? [] : [{ pts: [[0, 0], u, [u[0] + v[0], u[1] + v[1]], v], fill: 'rgba(69,224,186,0.15)', stroke: 'rgba(69,224,186,0.45)' }],
          lines: dep ? [{ a: [-5, -2.5], b: [5, 2.5], color: '#ffae52', dash: [6, 4], width: 1.8 }] : [],
          vectors: [
            { from: [0, 0], to: u, color: '#5cb8ff', label: 'u(2, 1)', project: true },
            { from: [0, 0], to: v, color: dep ? '#ffae52' : '#45e0ba', label: `v(2, ${fmt(p.m)})`, project: true }
          ],
          summary: dep
            ? 'det([u v]) = 0 → Hai vectơ PHỤ THUỘC TUYẾN TÍNH (cùng nằm trên một đường thẳng qua gốc O, dim = 1).'
            : `det([u v]) = ${fmt(det)} ≠ 0 → Hai vectơ ĐỘC LẬP TUYẾN TÍNH, sinh toàn bộ mặt phẳng ℝ² (dim = 2).`
        };
      }
    },

    matrix_transform: {
      title: 'Ma trận biểu diễn phép biến đổi tuyến tính 2D',
      caption: 'So sánh hình vuông đơn vị ban đầu (nét đứt) với ảnh sau phép biến đổi ma trận A và ảnh của vectơ u = (2, 1).',
      controls: [
        ['a11', 'a₁₁', -2, 2.5, 0.25, 1.5],
        ['a12', 'a₁₂', -2, 2, 0.25, 0.5],
        ['a21', 'a₂₁', -2, 2, 0.25, 0],
        ['a22', 'a₂₂', -2, 2.5, 0.25, 1.25]
      ],
      build(p) {
        const T = ([x, y]) => [p.a11 * x + p.a12 * y, p.a21 * x + p.a22 * y];
        const sq = [[0, 0], [1, 0], [1, 1], [0, 1]];
        const tsq = sq.map(T);
        const u = [2, 1], Au = T(u);
        const det = p.a11 * p.a22 - p.a12 * p.a21;
        return {
          polys: [
            { pts: sq, fill: 'rgba(148,175,211,0.12)', stroke: '#8ea3c5', dash: [5, 4] },
            { pts: tsq, fill: det >= 0 ? 'rgba(92,184,255,0.22)' : 'rgba(255,120,140,0.22)', stroke: det >= 0 ? '#5cb8ff' : '#ff7b93' }
          ],
          vectors: [
            { from: [0, 0], to: T([1, 0]), color: '#5cb8ff', label: `Ae₁`, project: false },
            { from: [0, 0], to: T([0, 1]), color: '#45e0ba', label: `Ae₂`, project: false },
            { from: [0, 0], to: u, color: '#9ab0cf', label: 'u(2,1)', project: false },
            { from: [0, 0], to: Au, color: '#ffae52', label: `Au(${fmt(Au[0])}, ${fmt(Au[1])})`, project: true }
          ],
          summary: `A = [[${fmt(p.a11)}, ${fmt(p.a12)}], [${fmt(p.a21)}, ${fmt(p.a22)}]] · det(A) = ${fmt(det)} · Au = (${fmt(Au[0])}, ${fmt(Au[1])})`
        };
      }
    },

    det_area: {
      title: 'Định thức và diện tích có hướng của hình bình hành',
      caption: 'Trị tuyệt đối |det(A)| bằng diện tích hình bình hành sinh bởi 2 cột u, v. Dấu âm thể hiện sự đảo hướng.',
      controls: [
        ['ux', 'uₓ', -3, 4, 0.5, 3],
        ['uy', 'uᵧ', -3, 3, 0.5, 0.5],
        ['vx', 'vₓ', -3, 3, 0.5, 1],
        ['vy', 'vᵧ', -3, 4, 0.5, 2.5]
      ],
      build(p) {
        const u = [p.ux, p.uy], v = [p.vx, p.vy], s = [u[0] + v[0], u[1] + v[1]];
        const det = u[0] * v[1] - u[1] * v[0];
        return {
          polys: [{
            pts: [[0, 0], u, s, v],
            fill: det > 0 ? 'rgba(69,224,186,0.24)' : det < 0 ? 'rgba(255,130,148,0.24)' : 'rgba(255,174,82,0.2)',
            stroke: det > 0 ? '#45e0ba' : det < 0 ? '#ff8294' : '#ffae52'
          }],
          vectors: [
            { from: [0, 0], to: u, color: '#5cb8ff', label: `u(${fmt(u[0])}, ${fmt(u[1])})`, project: true },
            { from: [0, 0], to: v, color: '#45e0ba', label: `v(${fmt(v[0])}, ${fmt(v[1])})`, project: true }
          ],
          summary: `det([u v]) = ${fmt(det)} · Diện tích S = |det| = ${fmt(Math.abs(det))} · ${det > 0 ? 'Giữ hướng dương' : det < 0 ? 'Đảo hướng (âm)' : 'Suy biến thành đoạn thẳng (S = 0)'}`
        };
      }
    },

    system_2d: {
      title: 'Nghiệm hình học của hệ hai phương trình tuyến tính',
      caption: 'Hệ gồm d₁: y = x + 1 và d₂: y = mx + b. Quan sát điểm giao P(x₀, y₀) và đường chiếu nét đứt xuống 2 trục.',
      controls: [
        ['m', 'Hệ số góc m', -2, 3, 0.5, -1],
        ['b', 'Tung độ gốc b', -2, 4, 0.5, 3]
      ],
      build(p) {
        const d1 = { a: [-6, -5], b: [6, 7], color: '#5cb8ff', width: 2.2 };
        const d2 = { a: [-6, -6 * p.m + p.b], b: [6, 6 * p.m + p.b], color: '#45e0ba', width: 2.2 };
        const parallel = Math.abs(p.m - 1) < 1e-6;
        const pts = [];
        let summary;
        if (parallel) {
          summary = Math.abs(p.b - 1) < 1e-6
            ? 'Hai đường thẳng TRÙNG NHAU → Hệ có VÔ SỐ NGHIỆM trên đường y = x + 1.'
            : 'Hai đường thẳng SONG SONG → Hệ VÔ NGHIỆM.';
        } else {
          const x = (p.b - 1) / (1 - p.m);
          const y = x + 1;
          pts.push({ pt: [x, y], color: '#ffae52', label: `P(${fmt(x)}, ${fmt(y)})`, project: true });
          summary = `Giao điểm duy nhất P = (${fmt(x)}, ${fmt(y)}) thỏa đồng thời y = x + 1 và y = ${fmt(p.m)}x + ${fmt(p.b)}.`;
        }
        return { lines: [d1, d2], points: pts, summary };
      }
    },

    subspace_2d: {
      title: 'Không gian con đi qua gốc O vs Tập Affine',
      caption: 'Chỉ khi h = 0 (đường thẳng đi qua gốc O) thì tập mới đóng với phép nhân k·v và là không gian con của ℝ².',
      controls: [
        ['h', 'Độ dịch h (y = 0.5x + h)', -2, 2, 0.5, 0],
        ['k', 'Hệ số nhân k', -2, 2.5, 0.5, 2]
      ],
      build(p) {
        const v = [2, 1 + p.h];
        const kv = [p.k * v[0], p.k * v[1]];
        const isSub = Math.abs(p.h) < 1e-6;
        return {
          lines: [{ a: [-6, -3 + p.h], b: [6, 3 + p.h], color: isSub ? '#45e0ba' : '#ff8294', width: 2.2 }],
          vectors: [
            { from: [0, 0], to: v, color: '#5cb8ff', label: `v(${fmt(v[0])}, ${fmt(v[1])})`, project: true },
            { from: [0, 0], to: kv, color: '#ffae52', label: `kv(${fmt(kv[0])}, ${fmt(kv[1])})`, project: true }
          ],
          summary: isSub
            ? `h = 0: Đường thẳng đi qua O(0,0), kv = (${fmt(kv[0])}, ${fmt(kv[1])}) vẫn nằm trên đường → LÀ KHÔNG GIAN CON.`
            : `h = ${fmt(p.h)} ≠ 0: Không chứa vectơ 0, kv nằm ngoài đường thẳng → KHÔNG PHẢI KHÔNG GIAN CON.`
        };
      }
    },

    eigen_2d: {
      title: 'Trị riêng và Vectơ riêng (Phương bất biến)',
      caption: 'Với A = diag(2, 0.5), xoay góc θ của vectơ v để tìm phương sao cho Av cùng phương với v (θ = 0°, 90°, 180°).',
      controls: [
        ['ang', 'Góc θ của v (°)', 0, 180, 5, 0],
        ['l1', 'Trị riêng λ₁ (trục x)', -2, 2.5, 0.25, 2]
      ],
      build(p) {
        const rad = (p.ang * Math.PI) / 180;
        const v = [Math.cos(rad) * 2, Math.sin(rad) * 2];
        const Av = [p.l1 * v[0], 0.5 * v[1]];
        const cross = Math.abs(v[0] * Av[1] - v[1] * Av[0]);
        const isEigen = cross < 0.08;
        return {
          lines: [
            { a: [-6, 0], b: [6, 0], color: 'rgba(92,184,255,0.45)', dash: [6, 5], width: 1.3 },
            { a: [0, -6], b: [0, 6], color: 'rgba(69,224,186,0.45)', dash: [6, 5], width: 1.3 }
          ],
          vectors: [
            { from: [0, 0], to: v, color: '#5cb8ff', label: `v(${fmt(v[0])}, ${fmt(v[1])})`, project: true },
            { from: [0, 0], to: Av, color: isEigen ? '#45e0ba' : '#ffae52', label: `Av(${fmt(Av[0])}, ${fmt(Av[1])})`, project: true }
          ],
          summary: isEigen
            ? `v và Av CÙNG PHƯƠNG → v là VECTƠ RIÊNG của A! (A = diag(${fmt(p.l1)}, 0.5)).`
            : `v và Av KHÔNG cùng phương (góc lệch > 0°) → v chưa phải vectơ riêng. Thử θ = 0° hoặc 90°.`
        };
      }
    },

    orthogonal_proj: {
      title: 'Phép chiếu vuông góc và thành phần trực giao',
      caption: 'Phân tích v = p + e, trong đó p = projᵤ(v) nằm trên phương u và phần dư e = v − p vuông góc với u.',
      controls: [
        ['vx', 'vₓ', -4, 4, 0.5, 2.5],
        ['vy', 'vᵧ', -4, 4, 0.5, 3.5]
      ],
      build(p) {
        const u = [3, 1];
        const v = [p.vx, p.vy];
        const c = (v[0] * u[0] + v[1] * u[1]) / (u[0] * u[0] + u[1] * u[1]);
        const proj = [c * u[0], c * u[1]];
        const err = [v[0] - proj[0], v[1] - proj[1]];
        return {
          lines: [
            { a: [-6, -2], b: [6, 2], color: 'rgba(92,184,255,0.4)', dash: [6, 5], width: 1.3 },
            { a: proj, b: v, color: '#ffae52', dash: [5, 4], width: 1.9 }
          ],
          vectors: [
            { from: [0, 0], to: u, color: '#5cb8ff', label: 'u(3, 1)', project: false },
            { from: [0, 0], to: v, color: '#a5b4fc', label: `v(${fmt(v[0])}, ${fmt(v[1])})`, project: true },
            { from: [0, 0], to: proj, color: '#45e0ba', label: `proj(${fmt(proj[0])}, ${fmt(proj[1])})`, project: true }
          ],
          summary: `projᵤ(v) = (${fmt(proj[0])}, ${fmt(proj[1])}) · Thành phần vuông góc e = (${fmt(err[0])}, ${fmt(err[1])}) · Khoảng cách ‖e‖ = ${fmt(Math.hypot(err[0], err[1]))}`
        };
      }
    },

    least_squares_2d: {
      title: 'Hồi quy tuyến tính theo Bình phương tối thiểu',
      caption: 'Điều chỉnh hệ số góc b và hệ số tự do a để tối thiểu hóa tổng bình phương phần dư (các đoạn nét đứt thẳng đứng).',
      controls: [
        ['b', 'Hệ số góc b', -1, 2, 0.05, 0.65],
        ['a', 'Hệ số tự do a', -1, 2, 0.05, 0.4]
      ],
      build(p) {
        const data = [[-2, -1], [-1, 0], [1, 0.5], [2, 2]];
        const lines = [{ a: [-5, p.a - 5 * p.b], b: [5, p.a + 5 * p.b], color: '#45e0ba', width: 2.3 }];
        const points = [];
        let sse = 0;
        data.forEach(([x, y], i) => {
          const yhat = p.a + p.b * x;
          sse += (y - yhat) ** 2;
          lines.push({ a: [x, y], b: [x, yhat], color: '#ffae52', dash: [4, 4], width: 1.8 });
          points.push({ pt: [x, y], color: '#5cb8ff', label: `P${i + 1}(${x},${y})`, project: false });
        });
        return {
          lines,
          points,
          summary: `y = ${fmt(p.a)} + ${fmt(p.b)}x · Tổng bình phương phần dư SSE = ${fmt(sse)} (tối ưu tại a = 0.375, b = 0.65)`
        };
      }
    },

    svd_ellipse: {
      title: 'Phân tích SVD biến đường tròn đơn vị thành hình elip',
      caption: 'Hai bán trục của elip có độ dài chính bằng các giá trị suy biến σ₁, σ₂ hướng theo các vectơ suy biến trái u₁, u₂.',
      controls: [
        ['s1', 'Giá trị suy biến σ₁', 0.5, 3.5, 0.25, 2.5],
        ['s2', 'Giá trị suy biến σ₂', 0, 3, 0.25, 1.25],
        ['ang', 'Góc xoay U (°)', 0, 180, 10, 30]
      ],
      build(p) {
        const rad = (p.ang * Math.PI) / 180;
        const c = Math.cos(rad), s = Math.sin(rad);
        const map = (x, y) => [c * p.s1 * x - s * p.s2 * y, s * p.s1 * x + c * p.s2 * y];
        const circlePts = [], ellipsePts = [];
        for (let i = 0; i <= 48; i++) {
          const t = (i / 48) * Math.PI * 2;
          const cx = Math.cos(t), cy = Math.sin(t);
          circlePts.push([cx, cy]);
          ellipsePts.push(map(cx, cy));
        }
        const u1 = map(1, 0), u2 = map(0, 1);
        return {
          polys: [
            { pts: circlePts, fill: 'rgba(148,175,211,0.08)', stroke: '#8ea3c5', dash: [5, 4] },
            { pts: ellipsePts, fill: 'rgba(92,184,255,0.16)', stroke: '#5cb8ff' }
          ],
          vectors: [
            { from: [0, 0], to: u1, color: '#45e0ba', label: `σ₁u₁(${fmt(u1[0])}, ${fmt(u1[1])})`, project: true },
            { from: [0, 0], to: u2, color: '#ffae52', label: `σ₂u₂(${fmt(u2[0])}, ${fmt(u2[1])})`, project: true }
          ],
          summary: `Σ = diag(${fmt(p.s1)}, ${fmt(p.s2)}) · Hạng rank(A) = ${p.s2 === 0 ? 1 : 2} · Tỷ lệ diện tích = σ₁·σ₂ = ${fmt(p.s1 * p.s2)}`
        };
      }
    }
  };

  function markup(presetKey, instanceId = 'viz2d-' + Math.random().toString(36).slice(2, 7)) {
    const preset = PRESETS[presetKey] || PRESETS.vec_add;
    const controlsHtml = preset.controls.map(([id, label, min, max, step, val]) =>
      `<label class="v2d-slider"><span>${label}</span><output data-v2d-out="${id}">${fmt(val)}</output><input type="range" data-v2d-param="${id}" min="${min}" max="${max}" step="${step}" value="${val}"></label>`
    ).join('');
    return `
      <section class="v2d-card" data-v2d-root="${presetKey}" id="${instanceId}">
        <div class="v2d-head">
          <div>
            <span class="badge">Mô hình 2D trực quan</span>
            <h4>${preset.title}</h4>
          </div>
          <div class="v2d-tools" role="toolbar" aria-label="Điều khiển vùng nhìn 2D">
            <button type="button" class="btn btn-secondary compact" data-v2d-zoom="1.2" title="Phóng to">+</button>
            <button type="button" class="btn btn-secondary compact" data-v2d-zoom="0.82" title="Thu nhỏ">−</button>
            <label class="v2d-toggle"><input type="checkbox" data-v2d-grid checked> Lưới</label>
            <label class="v2d-toggle"><input type="checkbox" data-v2d-labels checked> Tọa độ & đường chiếu</label>
            <button type="button" class="btn btn-secondary compact" data-v2d-reset>Đặt lại</button>
          </div>
        </div>
        <div class="v2d-stage-wrap">
          <canvas class="v2d-canvas" width="760" height="420" aria-label="${preset.title}"></canvas>
          <span class="v2d-hint">Kéo chuột để di chuyển vùng nhìn · Cuộn hoặc bấm +/− để phóng to/thu nhỏ</span>
        </div>
        <p class="v2d-caption">${preset.caption}</p>
        ${controlsHtml ? `<div class="v2d-controls">${controlsHtml}</div>` : ''}
        <p class="v2d-readout" data-v2d-readout aria-live="polite"></p>
      </section>`;
  }

  function mount(root) {
    const presetKey = root.dataset.v2dRoot;
    const preset = PRESETS[presetKey] || PRESETS.vec_add;
    const canvas = root.querySelector('.v2d-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const readout = root.querySelector('[data-v2d-readout]');

    const state = {
      scale: 38,
      panX: 0,
      panY: 0,
      showGrid: true,
      showLabels: true,
      params: Object.fromEntries(preset.controls.map(([id, , , , , val]) => [id, val]))
    };

    const W = 760, H = 420;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = W * dpr;
    canvas.height = H * dpr;

    function toScreen([x, y]) {
      return [W / 2 + state.panX + x * state.scale, H / 2 + state.panY - y * state.scale];
    }

    function drawArrow(from, to, color, width = 2.8) {
      const [x1, y1] = toScreen(from);
      const [x2, y2] = toScreen(to);
      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.lineCap = 'round';
      ctx.setLineDash([]);
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();

      const len = Math.hypot(x2 - x1, y2 - y1);
      if (len > 8) {
        const ang = Math.atan2(y2 - y1, x2 - x1);
        const head = 11;
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.moveTo(x2, y2);
        ctx.lineTo(x2 - head * Math.cos(ang - 0.38), y2 - head * Math.sin(ang - 0.38));
        ctx.lineTo(x2 - head * Math.cos(ang + 0.38), y2 - head * Math.sin(ang + 0.38));
        ctx.closePath();
        ctx.fill();
      }
      // Endpoint dot
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(x2, y2, 3.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    function drawDashedProjections(pt, color, placer, seenProj) {
      if (!state.showLabels) return;
      const [x, y] = pt;
      const [px, py] = toScreen([x, y]);
      const [ax, ay] = toScreen([x, 0]);
      const [bx, by] = toScreen([0, y]);

      ctx.save();
      ctx.strokeStyle = color;
      ctx.globalAlpha = 0.68;
      ctx.lineWidth = 1.4;
      ctx.setLineDash([5, 4]);

      if (Math.abs(y) > 0.05) {
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(ax, ay);
        ctx.stroke();
      }
      if (Math.abs(x) > 0.05) {
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(bx, by);
        ctx.stroke();
      }
      ctx.setLineDash([]);
      ctx.globalAlpha = 0.95;

      // Axis intersection markers & collision-free coordinate pills
      if (Math.abs(x) > 0.05) {
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(ax, ay, 3.4, 0, Math.PI * 2);
        ctx.fill();
        const tx = fmt(x);
        const keyX = 'x:' + tx;
        if (!seenProj.has(keyX)) {
          seenProj.add(keyX);
          placer.enqueue({
            x: ax, y: ay,
            text: tx,
            color: '#f0f7ff',
            bg: 'rgba(13, 28, 52, 0.92)',
            border: color,
            fontSize: 11.5,
            pillPadX: 5,
            pillPadY: 2,
            priority: 3,
            dirX: 0,
            dirY: y >= 0 ? 1 : -1,
            minLeaderDist: 18,
            kind: 'proj'
          });
        }
      }
      if (Math.abs(y) > 0.05) {
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(bx, by, 3.4, 0, Math.PI * 2);
        ctx.fill();
        const ty = fmt(y);
        const keyY = 'y:' + ty;
        if (!seenProj.has(keyY)) {
          seenProj.add(keyY);
          placer.enqueue({
            x: bx, y: by,
            text: ty,
            color: '#f0f7ff',
            bg: 'rgba(13, 28, 52, 0.92)',
            border: color,
            fontSize: 11.5,
            pillPadX: 5,
            pillPadY: 2,
            priority: 3,
            dirX: x >= 0 ? -1 : 1,
            dirY: 0,
            minLeaderDist: 18,
            kind: 'proj'
          });
        }
      }
      ctx.restore();
    }

    function render() {
      ctx.save();
      ctx.scale(dpr, dpr);

      const placer = VSLabelEngine.createPlacer({ width: W, height: H, pad: 8, ctx });
      const seenProj = new Set();

      // Deep scientific navy background
      const grad = ctx.createRadialGradient(W * 0.55, H * 0.45, 20, W * 0.5, H * 0.5, W * 0.72);
      grad.addColorStop(0, '#162b4d');
      grad.addColorStop(1, '#0d192e');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);

      const minX = Math.floor((-W / 2 - state.panX) / state.scale) - 1;
      const maxX = Math.ceil((W / 2 - state.panX) / state.scale) + 1;
      const minY = Math.floor((state.panY - H / 2) / state.scale) - 1;
      const maxY = Math.ceil((state.panY + H / 2) / state.scale) + 1;

      // Grid
      if (state.showGrid) {
        ctx.lineWidth = 1;
        for (let gx = minX; gx <= maxX; gx++) {
          const [sx] = toScreen([gx, 0]);
          ctx.strokeStyle = gx === 0 ? 'transparent' : 'rgba(100,145,205,0.22)';
          ctx.beginPath();
          ctx.moveTo(sx, 0);
          ctx.lineTo(sx, H);
          ctx.stroke();
        }
        for (let gy = minY; gy <= maxY; gy++) {
          const [, sy] = toScreen([0, gy]);
          ctx.strokeStyle = gy === 0 ? 'transparent' : 'rgba(100,145,205,0.22)';
          ctx.beginPath();
          ctx.moveTo(0, sy);
          ctx.lineTo(W, sy);
          ctx.stroke();
        }
      }

      // Axes Ox & Oy
      const [ox, oy] = toScreen([0, 0]);
      ctx.strokeStyle = '#8fb0da';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(0, oy);
      ctx.lineTo(W, oy);
      ctx.moveTo(ox, 0);
      ctx.lineTo(ox, H);
      ctx.stroke();
      placer.addSegment(0, oy, W, oy, 1.3);
      placer.addSegment(ox, 0, ox, H, 1.3);
      placer.addPoint(ox, oy, 10);

      // Axis arrowheads
      ctx.fillStyle = '#a8c6ed';
      ctx.beginPath();
      ctx.moveTo(W - 4, oy); ctx.lineTo(W - 13, oy - 5); ctx.lineTo(W - 13, oy + 5); ctx.closePath(); ctx.fill();
      ctx.beginPath();
      ctx.moveTo(ox, 4); ctx.lineTo(ox - 5, 13); ctx.lineTo(ox + 5, 13); ctx.closePath(); ctx.fill();

      // Axis tick marks + smart-queued tick labels (Priority 5, skipped if a projection pill occupies that exact spot!)
      const step = state.scale < 28 ? 2 : 1;
      for (let gx = minX; gx <= maxX; gx += step) {
        if (gx === 0) continue;
        const [sx] = toScreen([gx, 0]);
        ctx.strokeStyle = '#8faad0';
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(sx, oy - 4); ctx.lineTo(sx, oy + 4); ctx.stroke();
        if (state.showGrid && oy > 20 && oy < H - 20 && sx > 24 && sx < W - 36) {
          placer.enqueue({
            x: sx, y: oy,
            text: fmt(gx, 0),
            color: '#9bb5d8',
            bg: null,
            border: null,
            fontSize: 11,
            bold: false,
            pillPadX: 2,
            pillPadY: 1,
            priority: 5,
            dirX: 0,
            dirY: 1,
            leader: false,
            skipIfBlocked: true,
            kind: 'tick'
          });
        }
      }
      for (let gy = minY; gy <= maxY; gy += step) {
        if (gy === 0) continue;
        const [, sy] = toScreen([0, gy]);
        ctx.strokeStyle = '#8faad0';
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(ox - 4, sy); ctx.lineTo(ox + 4, sy); ctx.stroke();
        if (state.showGrid && ox > 28 && ox < W - 20 && sy > 28 && sy < H - 20) {
          placer.enqueue({
            x: ox, y: sy,
            text: fmt(gy, 0),
            color: '#9bb5d8',
            bg: null,
            border: null,
            fontSize: 11,
            bold: false,
            pillPadX: 2,
            pillPadY: 1,
            priority: 5,
            dirX: -1,
            dirY: 0,
            leader: false,
            skipIfBlocked: true,
            kind: 'tick'
          });
        }
      }

      // Priority 1: Axis titles & Origin O
      placer.enqueue({
        x: W - 18, y: Math.min(H - 22, Math.max(22, oy)),
        text: 'Ox', color: '#dbeafe', bg: 'rgba(13,25,46,0.88)', border: 'rgba(143,176,218,0.5)',
        fontSize: 13, priority: 1, dirX: -0.4, dirY: -1, leader: false, kind: 'axis'
      });
      placer.enqueue({
        x: Math.min(W - 32, Math.max(22, ox)), y: 18,
        text: 'Oy', color: '#dbeafe', bg: 'rgba(13,25,46,0.88)', border: 'rgba(143,176,218,0.5)',
        fontSize: 13, priority: 1, dirX: 1, dirY: 0.3, leader: false, kind: 'axis'
      });
      if (ox > 12 && ox < W - 12 && oy > 12 && oy < H - 12) {
        placer.enqueue({
          x: ox, y: oy,
          text: 'O', color: '#ffffff', bg: 'rgba(13,25,46,0.88)', border: 'rgba(255,255,255,0.4)',
          fontSize: 12.5, pillPadX: 5, pillPadY: 2, priority: 1, dirX: -1, dirY: 1, leader: false, kind: 'origin'
        });
      }

      // Build mathematical scene
      const scene = preset.build(state.params);

      // Polygons
      (scene.polys || []).forEach((poly) => {
        if (!poly.pts?.length) return;
        ctx.save();
        ctx.beginPath();
        poly.pts.forEach((pt, idx) => {
          const [sx, sy] = toScreen(pt);
          if (idx === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        });
        ctx.closePath();
        if (poly.fill) { ctx.fillStyle = poly.fill; ctx.fill(); }
        if (poly.stroke) {
          ctx.strokeStyle = poly.stroke;
          ctx.lineWidth = 1.6;
          if (poly.dash) ctx.setLineDash(poly.dash);
          ctx.stroke();
        }
        ctx.restore();
      });

      // Angle arc if present
      if (scene.angleArc) {
        const { u, v, label } = scene.angleArc;
        const a1 = Math.atan2(-u[1], u[0]);
        const a2 = Math.atan2(-v[1], v[0]);
        let diff = a2 - a1;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        ctx.save();
        ctx.strokeStyle = '#ffae52';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.arc(ox, oy, 32, a1, a1 + diff, diff < 0);
        ctx.stroke();
        ctx.restore();
        const mid = a1 + diff / 2;
        placer.enqueue({
          x: ox + Math.cos(mid) * 38, y: oy + Math.sin(mid) * 38,
          text: label, color: '#ffd093', bg: 'rgba(13,25,46,0.88)', border: 'rgba(255,174,82,0.55)',
          fontSize: 11.5, priority: 4, dirX: Math.cos(mid), dirY: Math.sin(mid), minLeaderDist: 22, kind: 'annot'
        });
      }

      // Lines
      (scene.lines || []).forEach((ln) => {
        const [x1, y1] = toScreen(ln.a);
        const [x2, y2] = toScreen(ln.b);
        ctx.save();
        ctx.strokeStyle = ln.color || '#70b6ff';
        ctx.lineWidth = ln.width || 1.6;
        if (ln.dash) ctx.setLineDash(ln.dash);
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
        ctx.restore();
        if (!ln.dash) placer.addSegment(x1, y1, x2, y2, 0.9);
      });

      // Dashed projections drawn BEFORE vectors
      (scene.vectors || []).forEach((vec) => {
        if (vec.project) drawDashedProjections(vec.to, vec.color, placer, seenProj);
      });
      (scene.points || []).forEach((ptObj) => {
        if (ptObj.project) drawDashedProjections(ptObj.pt, ptObj.color, placer, seenProj);
      });

      // Solid Vectors & smart-queued endpoint labels
      (scene.vectors || []).forEach((vec) => {
        const from = vec.from || [0, 0];
        drawArrow(from, vec.to, vec.color, 2.9);
        const [fx, fy] = toScreen(from);
        const [tx, ty] = toScreen(vec.to);
        placer.addSegment(fx, fy, tx, ty, 1.6);
        placer.addPoint(tx, ty, 9);
        if (state.showLabels && vec.label) {
          placer.enqueue({
            x: tx, y: ty,
            text: vec.label,
            color: vec.color,
            bg: 'rgba(11, 22, 42, 0.92)',
            border: vec.color,
            fontSize: 12.5,
            priority: 2,
            dirX: tx - fx || 1,
            dirY: ty - fy || -1,
            minLeaderDist: 18,
            kind: 'vector'
          });
        }
      });

      // Highlighted points
      (scene.points || []).forEach((ptObj) => {
        const [px, py] = toScreen(ptObj.pt);
        ctx.save();
        ctx.fillStyle = ptObj.color || '#ffae52';
        ctx.beginPath();
        ctx.arc(px, py, 5.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#0d192e';
        ctx.lineWidth = 1.6;
        ctx.stroke();
        ctx.restore();
        placer.addPoint(px, py, 9);
        if (state.showLabels && ptObj.label) {
          placer.enqueue({
            x: px, y: py,
            text: ptObj.label,
            color: ptObj.color || '#ffae52',
            bg: 'rgba(11, 22, 42, 0.92)',
            border: ptObj.color || '#ffae52',
            fontSize: 12.5,
            priority: 2,
            dirX: px - ox || 1,
            dirY: py - oy || -1,
            minLeaderDist: 18,
            kind: 'point'
          });
        }
      });

      // Origin marker
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(ox, oy, 3.6, 0, Math.PI * 2);
      ctx.fill();

      // Render ALL labels collision-free on top of geometry
      placer.renderCanvas(ctx);

      ctx.restore();

      if (readout && scene.summary) readout.textContent = scene.summary;
    }

    // Bind sliders
    root.querySelectorAll('[data-v2d-param]').forEach((input) => {
      input.addEventListener('input', () => {
        const id = input.dataset.v2dParam;
        state.params[id] = Number(input.value);
        const out = root.querySelector(`[data-v2d-out="${id}"]`);
        if (out) out.textContent = fmt(state.params[id]);
        render();
      });
    });

    // Zoom buttons
    root.querySelectorAll('[data-v2d-zoom]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.scale = Math.max(18, Math.min(120, state.scale * Number(btn.dataset.v2dZoom)));
        render();
      });
    });

    // Grid & labels toggles
    root.querySelector('[data-v2d-grid]')?.addEventListener('change', (e) => {
      state.showGrid = e.target.checked;
      render();
    });
    root.querySelector('[data-v2d-labels]')?.addEventListener('change', (e) => {
      state.showLabels = e.target.checked;
      render();
    });

    // Reset button
    root.querySelector('[data-v2d-reset]')?.addEventListener('click', () => {
      state.scale = 38;
      state.panX = 0;
      state.panY = 0;
      state.showGrid = true;
      state.showLabels = true;
      const gridCb = root.querySelector('[data-v2d-grid]');
      const lblCb = root.querySelector('[data-v2d-labels]');
      if (gridCb) gridCb.checked = true;
      if (lblCb) lblCb.checked = true;
      preset.controls.forEach(([id, , , , , val]) => {
        state.params[id] = val;
        const inp = root.querySelector(`[data-v2d-param="${id}"]`);
        const out = root.querySelector(`[data-v2d-out="${id}"]`);
        if (inp) inp.value = String(val);
        if (out) out.textContent = fmt(val);
      });
      render();
    });

    // Pan & wheel zoom on canvas
    let drag = null;
    canvas.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      drag = [e.clientX, e.clientY];
      canvas.setPointerCapture(e.pointerId);
      canvas.classList.add('is-dragging');
    });
    canvas.addEventListener('pointermove', (e) => {
      if (!drag) return;
      state.panX += e.clientX - drag[0];
      state.panY += e.clientY - drag[1];
      drag = [e.clientX, e.clientY];
      render();
    });
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach((ev) => {
      canvas.addEventListener(ev, () => {
        drag = null;
        canvas.classList.remove('is-dragging');
      });
    });
    canvas.addEventListener('wheel', (e) => {
      e.preventDefault();
      const factor = e.deltaY < 0 ? 1.1 : 0.9;
      state.scale = Math.max(18, Math.min(120, state.scale * factor));
      render();
    }, { passive: false });

    render();
  }

  function mountAll(container = document) {
    container.querySelectorAll('[data-v2d-root]').forEach((root) => {
      if (root.dataset.v2dMounted === '1') return;
      root.dataset.v2dMounted = '1';
      mount(root);
    });
  }

  global.VSViz2D = {
    PRESETS,
    presetOptions: () => Object.entries(PRESETS).map(([k, v]) => [k, v.title]),
    markup,
    mount,
    mountAll
  };
})(window);
