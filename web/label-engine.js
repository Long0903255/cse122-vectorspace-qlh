/* VectorSpace Shared Smart Label Layout & Coordinate Formatting Engine
   Used across visual-2d.js, study-models.js, lab-3d.js, and diagram.js.
   Eliminates label/coordinate overlaps via priority-ordered multi-ring AABB placement,
   segment avoidance, automatic leader lines, viewport clamping, and consistent -0-free formatting. */
(function (global) {
  'use strict';

  function fmt(value, decimals = 2) {
    const n = Number(value);
    if (!Number.isFinite(n)) return '0';
    const factor = Math.pow(10, decimals);
    let rounded = Math.round(n * factor) / factor;
    if (Math.abs(rounded) < 1e-6 || Object.is(rounded, -0)) rounded = 0;
    const str = Number(rounded.toFixed(decimals)).toString();
    return str.replace('-', '−');
  }

  function coord(values, decimals = 2) {
    return '(' + values.map((v) => fmt(v, decimals)).join(', ') + ')';
  }

  function rectsOverlap(a, b, margin = 4) {
    return !(
      a.x + a.w + margin <= b.x ||
      b.x + b.w + margin <= a.x ||
      a.y + a.h + margin <= b.y ||
      b.y + b.h + margin <= a.y
    );
  }

  function overlapArea(a, b, margin = 4) {
    const ox = Math.max(0, Math.min(a.x + a.w + margin, b.x + b.w + margin) - Math.max(a.x, b.x));
    const oy = Math.max(0, Math.min(a.y + a.h + margin, b.y + b.h + margin) - Math.max(a.y, b.y));
    return ox * oy;
  }

  // Distance squared from point (px, py) to segment (x1, y1)-(x2, y2)
  function pointSegDistSq(px, py, x1, y1, x2, y2) {
    const dx = x2 - x1, dy = y2 - y1;
    const lenSq = dx * dx + dy * dy;
    if (lenSq < 1e-6) return (px - x1) ** 2 + (py - y1) ** 2;
    const t = Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / lenSq));
    const projX = x1 + t * dx, projY = y1 + t * dy;
    return (px - projX) ** 2 + (py - projY) ** 2;
  }

  // Approximate intersection between a rectangle and a line segment
  function rectHitsSegment(r, s) {
    const cx = r.x + r.w / 2, cy = r.y + r.h / 2;
    const rad = Math.hypot(r.w / 2, r.h / 2);
    // Quick center check + 4 corners check
    const minDistSq = pointSegDistSq(cx, cy, s.x1, s.y1, s.x2, s.y2);
    if (minDistSq > (rad + 4) ** 2) return false;
    // Sample 5 points along segment
    for (let i = 0; i <= 4; i++) {
      const t = i / 4;
      const sx = s.x1 + (s.x2 - s.x1) * t;
      const sy = s.y1 + (s.y2 - s.y1) * t;
      if (sx >= r.x - 2 && sx <= r.x + r.w + 2 && sy >= r.y - 2 && sy <= r.y + r.h + 2) return true;
    }
    return minDistSq < (Math.min(r.w, r.h) * 0.55) ** 2;
  }

  function nearestPointOnRect(px, py, r) {
    const nx = Math.max(r.x, Math.min(r.x + r.w, px));
    const ny = Math.max(r.y, Math.min(r.y + r.h, py));
    return [nx, ny];
  }

  function drawRoundedRect(ctx, x, y, w, h, rad) {
    const r = Math.min(rad, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  function createPlacer(opts = {}) {
    const W = opts.width || 760;
    const H = opts.height || 420;
    const pad = opts.pad ?? 7;
    const ctx = opts.ctx || null;

    const queue = [];
    const segments = [];
    const points = [];
    const placed = [];

    function measureBox(text, fontSize = 12.5, pillPadX = 6, pillPadY = 3, bold = true) {
      let tw;
      if (ctx) {
        ctx.save();
        ctx.font = `${bold ? '700' : '600'} ${fontSize}px "Segoe UI", system-ui, monospace`;
        tw = ctx.measureText(text).width;
        ctx.restore();
      } else {
        tw = String(text).length * (fontSize * 0.62);
      }
      const w = Math.ceil(tw + pillPadX * 2);
      const h = Math.ceil(fontSize + pillPadY * 2 + 2);
      return { w, h, tw };
    }

    function addSegment(x1, y1, x2, y2, weight = 1) {
      if (!Number.isFinite(x1 + y1 + x2 + y2)) return;
      segments.push({ x1, y1, x2, y2, weight });
    }

    function addPoint(x, y, r = 7) {
      if (!Number.isFinite(x + y)) return;
      points.push({ x, y, r });
    }

    function enqueue(item) {
      if (!item || !item.text || !Number.isFinite(item.x) || !Number.isFinite(item.y)) return;
      // Ignore anchors far outside visible canvas
      if (item.x < -60 || item.x > W + 60 || item.y < -60 || item.y > H + 60) return;
      queue.push({
        x: item.x,
        y: item.y,
        text: String(item.text),
        color: item.color || '#e7f1ff',
        bg: item.bg !== undefined ? item.bg : 'rgba(11, 22, 42, 0.88)',
        border: item.border !== undefined ? item.border : 'rgba(148, 175, 211, 0.32)',
        fontSize: item.fontSize || 12.5,
        bold: item.bold !== false,
        pillPadX: item.pillPadX ?? 6,
        pillPadY: item.pillPadY ?? 3,
        priority: item.priority ?? 2,
        dirX: item.dirX ?? 0,
        dirY: item.dirY ?? 0,
        leader: item.leader !== false,
        minLeaderDist: item.minLeaderDist ?? 18,
        skipIfBlocked: Boolean(item.skipIfBlocked),
        kind: item.kind || 'label',
        order: queue.length
      });
    }

    function generateCandidates(item, w, h) {
      const cands = [];
      const clampX = (x) => Math.max(pad, Math.min(W - pad - w, x));
      const clampY = (y) => Math.max(pad, Math.min(H - pad - h, y));

      const hasPref = Math.hypot(item.dirX, item.dirY) > 1e-4;
      let px = 0, py = -1;
      if (hasPref) {
        const len = Math.hypot(item.dirX, item.dirY);
        px = item.dirX / len;
        py = item.dirY / len;
      }

      const pushAtAngle = (ang, dist) => {
        const dx = Math.cos(ang), dy = Math.sin(ang);
        // Position box edge at distance `dist` along direction (dx, dy)
        const cx = item.x + dx * (dist + w * 0.48);
        const cy = item.y + dy * (dist + h * 0.52);
        cands.push({
          x: clampX(cx - w / 2),
          y: clampY(cy - h / 2),
          w, h, dx, dy, dist
        });
      };

      // If preferred direction given, test it first at tight & medium clearances
      if (hasPref) {
        const baseAng = Math.atan2(py, px);
        pushAtAngle(baseAng, item.kind === 'tick' ? 4 : 10);
        pushAtAngle(baseAng + 0.42, 12);
        pushAtAngle(baseAng - 0.42, 12);
        pushAtAngle(baseAng, 22);
      }

      // Skip outer rings for background ticks (they belong strictly near their axis tick or get suppressed)
      if (item.skipIfBlocked) {
        if (!hasPref) {
          cands.push({ x: clampX(item.x - w / 2), y: clampY(item.y + 6), w, h, dx: 0, dy: 1, dist: 6 });
        }
        return cands;
      }

      const rings = [
        { dist: 11, count: 8 },
        { dist: 24, count: 12 },
        { dist: 42, count: 16 },
        { dist: 64, count: 16 },
        { dist: 88, count: 16 }
      ];
      const baseAngle = hasPref ? Math.atan2(py, px) : -Math.PI / 4;
      for (const ring of rings) {
        for (let i = 0; i < ring.count; i++) {
          const ang = baseAngle + (i * Math.PI * 2) / ring.count;
          pushAtAngle(ang, ring.dist);
        }
      }
      return cands;
    }

    function scoreCandidate(c, item) {
      let cost = 0;
      let overlaps = 0;

      // 1. Hard penalty for overlapping any placed label
      for (const p of placed) {
        if (rectsOverlap(c, p, 4)) {
          overlaps++;
          cost += 100000 + overlapArea(c, p, 4) * 50;
        }
      }

      // 2. Penalty for covering vector shafts, axes, or geometry lines
      if (!item.skipIfBlocked) {
        for (const seg of segments) {
          if (rectHitsSegment(c, seg)) {
            cost += 180 * seg.weight;
          }
        }
        // 3. Penalty for covering anchor points / origin O
        for (const pt of points) {
          if (pt.x >= c.x - pt.r && pt.x <= c.x + c.w + pt.r && pt.y >= c.y - pt.r && pt.y <= c.y + c.h + pt.r) {
            cost += 140;
          }
        }
      }

      // 4. Distance from anchor (prefer close, natural placement)
      const [nx, ny] = nearestPointOnRect(item.x, item.y, c);
      const edgeDist = Math.hypot(nx - item.x, ny - item.y);
      cost += edgeDist * 1.5;

      // 5. Preferred outward direction bonus
      const prefLen = Math.hypot(item.dirX, item.dirY);
      if (prefLen > 1e-4) {
        const align = (c.dx * item.dirX + c.dy * item.dirY) / prefLen;
        cost -= align * 22;
      }

      return { cost, overlaps, nx, ny, edgeDist };
    }

    let resolvedList = null;

    function resolve() {
      if (resolvedList) return resolvedList;
      placed.length = 0;
      const sorted = [...queue].sort((a, b) => a.priority - b.priority || a.order - b.order);
      const results = [];

      for (const item of sorted) {
        const { w, h } = measureBox(item.text, item.fontSize, item.pillPadX, item.pillPadY, item.bold);
        const candidates = generateCandidates(item, w, h);
        let best = null;

        for (const cand of candidates) {
          const evalRes = scoreCandidate(cand, item);
          if (!best || evalRes.cost < best.cost) {
            best = { ...cand, ...evalRes };
            // Fast path: zero overlap & very low penalty
            if (evalRes.overlaps === 0 && evalRes.cost < 20) break;
          }
        }

        if (!best) continue;
        if (item.skipIfBlocked && best.overlaps > 0) continue;

        const record = {
          ...item,
          rx: best.x,
          ry: best.y,
          w: best.w,
          h: best.h,
          nx: best.nx,
          ny: best.ny,
          edgeDist: best.edgeDist,
          overlaps: best.overlaps
        };
        placed.push({ x: best.x, y: best.y, w: best.w, h: best.h, kind: item.kind, text: item.text });
        results.push(record);
      }

      resolvedList = results;

      // Publish live audit metric for automated QA verification
      let pairOverlaps = 0;
      for (let i = 0; i < placed.length; i++) {
        for (let j = i + 1; j < placed.length; j++) {
          if (rectsOverlap(placed[i], placed[j], 1)) pairOverlaps++;
        }
      }
      global.__VS_LAST_LABEL_AUDIT = {
        totalLabels: placed.length,
        pairOverlaps,
        width: W,
        height: H
      };

      return resolvedList;
    }

    function renderCanvas(targetCtx = ctx) {
      if (!targetCtx) return;
      const items = resolve();
      targetCtx.save();

      // Draw subtle leader lines first so pills always sit cleanly on top
      for (const it of items) {
        if (it.leader && it.edgeDist >= it.minLeaderDist && !it.skipIfBlocked) {
          targetCtx.save();
          targetCtx.strokeStyle = it.color;
          targetCtx.globalAlpha = 0.58;
          targetCtx.lineWidth = 1.1;
          targetCtx.setLineDash([3, 3]);
          targetCtx.beginPath();
          targetCtx.moveTo(it.x, it.y);
          targetCtx.lineTo(it.nx, it.ny);
          targetCtx.stroke();
          targetCtx.restore();
        }
      }

      // Draw label pills & text
      for (const it of items) {
        targetCtx.save();
        if (it.bg) {
          drawRoundedRect(targetCtx, it.rx, it.ry, it.w, it.h, 5);
          targetCtx.fillStyle = it.bg;
          targetCtx.fill();
          if (it.border) {
            targetCtx.strokeStyle = it.border;
            targetCtx.lineWidth = 1;
            targetCtx.stroke();
          }
        }
        targetCtx.font = `${it.bold ? '700' : '600'} ${it.fontSize}px "Segoe UI", system-ui, monospace`;
        targetCtx.fillStyle = it.color;
        targetCtx.textAlign = 'left';
        targetCtx.textBaseline = 'middle';
        targetCtx.fillText(it.text, it.rx + it.pillPadX, it.ry + it.h / 2 + 0.5);
        targetCtx.restore();
      }

      targetCtx.restore();
    }

    function renderSvg() {
      const items = resolve();
      const parts = [];
      for (const it of items) {
        if (it.leader && it.edgeDist >= it.minLeaderDist && !it.skipIfBlocked) {
          parts.push(`<line x1="${it.x.toFixed(1)}" y1="${it.y.toFixed(1)}" x2="${it.nx.toFixed(1)}" y2="${it.ny.toFixed(1)}" stroke="${it.color}" stroke-opacity="0.55" stroke-width="1" stroke-dasharray="3 3"/>`);
        }
      }
      for (const it of items) {
        const esc = it.text.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
        if (it.bg) {
          parts.push(`<rect x="${it.rx.toFixed(1)}" y="${it.ry.toFixed(1)}" width="${it.w}" height="${it.h}" rx="5" fill="#0d1b33" fill-opacity="0.86" stroke="${it.color}" stroke-opacity="0.38" stroke-width="0.9"/>`);
        }
        parts.push(`<text x="${(it.rx + it.pillPadX).toFixed(1)}" y="${(it.ry + it.h / 2 + it.fontSize * 0.34).toFixed(1)}" fill="${it.color}" font-size="${it.fontSize}" font-family="Segoe UI, system-ui, monospace" font-weight="${it.bold ? '700' : '600'}">${esc}</text>`);
      }
      return '<g class="smart-labels">' + parts.join('') + '</g>';
    }

    function getOverlapCount() {
      resolve();
      let count = 0;
      for (let i = 0; i < placed.length; i++) {
        for (let j = i + 1; j < placed.length; j++) {
          if (rectsOverlap(placed[i], placed[j], 1)) count++;
        }
      }
      return count;
    }

    return {
      addSegment,
      addPoint,
      enqueue,
      resolve,
      renderCanvas,
      renderSvg,
      getOverlapCount
    };
  }

  global.VSLabelEngine = {
    fmt,
    coord,
    createPlacer
  };
})(window);
