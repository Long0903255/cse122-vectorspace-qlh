/* ============================================================================
   AZLoader — VectorSpace Exclusive Brand Loading System
   Reusable Vanilla JS component + Boot / Page / Model / Data loading manager
   ============================================================================ */
(function (global) {
  'use strict';

  const SIZE_PRESETS = new Set(['xs', 'sm', 'md', 'lg', 'xl']);
  let uidCounter = 0;

  // Sync saved light/dark theme immediately to prevent white flash before app.js runs
  function syncInitialTheme() {
    try {
      const root = document.documentElement;
      if (root.dataset.theme === 'dark' || root.dataset.theme === 'light') return;
      const raw = localStorage.getItem('vs-theme');
      let choice = 'system';
      if (raw) {
        try { choice = JSON.parse(raw); } catch { choice = raw; }
      }
      if (!['system', 'light', 'dark'].includes(choice)) choice = 'system';
      const prefersDark = typeof matchMedia === 'function' && matchMedia('(prefers-color-scheme: dark)').matches;
      root.dataset.theme = choice === 'system' ? (prefersDark ? 'dark' : 'light') : choice;
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }

  function escapeAttr(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function normalizeDuration(val) {
    if (val === undefined || val === null || val === '') return '2.1s';
    if (typeof val === 'number' && Number.isFinite(val) && val > 0) return val + 's';
    const str = String(val).trim();
    return /^\d+(\.\d+)?$/.test(str) ? str + 's' : str;
  }

  function normalizeSize(val) {
    if (val === undefined || val === null || val === '') return { preset: null, css: null };
    if (typeof val === 'number' && Number.isFinite(val) && val > 0) return { preset: null, css: val + 'px' };
    const str = String(val).trim().toLowerCase();
    if (SIZE_PRESETS.has(str)) return { preset: str, css: null };
    return { preset: null, css: /^\d+(\.\d+)?$/.test(str) ? str + 'px' : str };
  }

  function normalizeOpacity(val) {
    if (val === undefined || val === null || val === '') return 0.2;
    const n = Number(val);
    if (!Number.isFinite(n)) return 0.2;
    return Math.max(0.05, Math.min(0.65, n));
  }

  /**
   * Build the dual-layer SVG markup:
   * - Layer 1: Fixed dim text (font-weight: 600, opacity ~0.2)
   * - Layer 2: Bolder text mask (font-weight: 800 + centered micro-stroke) revealing
   *            a clockwise 360° rotating multi-lobe optical light sweep strictly inside the strokes.
   */
  function buildSvgMarkup(text, uid) {
    const cleanText = String(text || 'AZ').trim() || 'AZ';
    const chars = Array.from(cleanText);
    const count = chars.length;

    // Balanced optical geometry in SVG user units (scales crisply to any --az-size)
    const charStep = count === 2 ? 45 : 44;
    const padX = 22;
    const width = Math.max(100, (count - 1) * charStep + 46 + padX * 2);
    const height = 80;
    const cx = width / 2;
    const cy = height / 2;
    const startX = cx - ((count - 1) * charStep) / 2;
    const textY = 41.5;

    // Scale light beam proportionally if custom text has > 2 characters
    const spanRadius = Math.max(48, (width - padX * 1.4) * 0.52);
    const scale = spanRadius / 52;

    const baseTexts = chars.map((ch, idx) => {
      const x = (startX + idx * charStep).toFixed(2);
      return `<text class="az-loader__base-text" x="${x}" y="${textY}" text-anchor="middle" dominant-baseline="central">${escapeAttr(ch)}</text>`;
    }).join('');

    const maskTexts = chars.map((ch, idx) => {
      const x = (startX + idx * charStep).toFixed(2);
      return `<text class="az-loader__mask-text" x="${x}" y="${textY}" text-anchor="middle" dominant-baseline="central">${escapeAttr(ch)}</text>`;
    }).join('');

    // Trailing clockwise optical sweep lobes (leading beam starts at -135° top-left of "A", sweeps clockwise)
    const startAngle = -135;
    const lobes = [
      { relDeg: 0,    dist: 31, rx: 29, ry: 11, opacity: 1.0,  grad: `az-gp-${uid}` },
      { relDeg: -8,   dist: 28, rx: 36, ry: 17, opacity: 0.94, grad: `az-gp-${uid}` },
      { relDeg: -26,  dist: 27, rx: 35, ry: 20, opacity: 0.74, grad: `az-gp-${uid}` },
      { relDeg: -48,  dist: 25, rx: 34, ry: 22, opacity: 0.48, grad: `az-gm-${uid}` },
      { relDeg: -72,  dist: 24, rx: 32, ry: 22, opacity: 0.25, grad: `az-gm-${uid}` },
      { relDeg: -98,  dist: 23, rx: 29, ry: 20, opacity: 0.11, grad: `az-gt-${uid}` },
      { relDeg: -124, dist: 22, rx: 25, ry: 18, opacity: 0.04, grad: `az-gt-${uid}` }
    ];

    const lobeNodes = lobes.map((l) => {
      const deg = startAngle + l.relDeg;
      const dist = (l.dist * scale).toFixed(2);
      const rx = (l.rx * scale).toFixed(2);
      const ry = (l.ry * scale).toFixed(2);
      return `<ellipse cx="${dist}" cy="0" rx="${rx}" ry="${ry}" fill="url(#${l.grad})" opacity="${l.opacity}" transform="rotate(${deg})"/>`;
    }).join('');

    return `
      <svg class="az-loader__svg" viewBox="0 0 ${width.toFixed(1)} ${height}" aria-hidden="true" focusable="false">
        <defs>
          <mask id="az-m-${uid}" maskUnits="userSpaceOnUse" x="0" y="0" width="${width.toFixed(1)}" height="${height}">
            ${maskTexts}
          </mask>
          <radialGradient id="az-gp-${uid}" cx="50%" cy="50%" r="50%">
            <stop offset="0%" style="stop-color:var(--az-sweep-peak);stop-opacity:1"/>
            <stop offset="42%" style="stop-color:var(--az-sweep-color);stop-opacity:0.92"/>
            <stop offset="76%" style="stop-color:var(--az-sweep-trail);stop-opacity:0.32"/>
            <stop offset="100%" style="stop-color:var(--az-sweep-trail);stop-opacity:0"/>
          </radialGradient>
          <radialGradient id="az-gm-${uid}" cx="50%" cy="50%" r="50%">
            <stop offset="0%" style="stop-color:var(--az-sweep-color);stop-opacity:0.95"/>
            <stop offset="56%" style="stop-color:var(--az-sweep-trail);stop-opacity:0.42"/>
            <stop offset="100%" style="stop-color:var(--az-sweep-trail);stop-opacity:0"/>
          </radialGradient>
          <radialGradient id="az-gt-${uid}" cx="50%" cy="50%" r="50%">
            <stop offset="0%" style="stop-color:var(--az-sweep-trail);stop-opacity:0.82"/>
            <stop offset="100%" style="stop-color:var(--az-sweep-trail);stop-opacity:0"/>
          </radialGradient>
          <linearGradient id="az-gs-${uid}" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:var(--az-sweep-peak);stop-opacity:0.62"/>
            <stop offset="50%" style="stop-color:var(--az-sweep-color);stop-opacity:0.48"/>
            <stop offset="100%" style="stop-color:var(--az-sweep-peak);stop-opacity:0.62"/>
          </linearGradient>
        </defs>

        <!-- Layer 1: Fixed dim AZ base -->
        <g class="az-loader__base-layer">${baseTexts}</g>

        <!-- Layer 2: Illuminated bolder AZ revealed strictly by rotating light mask -->
        <g class="az-loader__lit-layer" mask="url(#az-m-${uid})">
          <g transform="translate(${cx.toFixed(2)}, ${cy.toFixed(2)})">
            <g class="az-loader__rotor">
              ${lobeNodes}
            </g>
          </g>
          <rect class="az-loader__reduced-static" x="0" y="0" width="${width.toFixed(1)}" height="${height}" fill="url(#az-gs-${uid})"/>
        </g>
      </svg>`;
  }

  class AZLoader {
    constructor(options = {}) {
      this.uid = 'az-' + (++uidCounter);
      this.options = {
        size: options.fullscreen ? 'lg' : 'md',
        duration: 2.1,
        color: null,
        opacity: 0.2,
        fullscreen: false,
        text: 'AZ',
        mode: null,        // 'fullscreen' | 'transition' | 'overlay' | 'inline'
        surface: 'auto',   // 'auto' | 'dark' | 'light'
        label: 'Đang tải nội dung...',
        caption: '',
        reducedMotion: false,
        ...options
      };
      this._hideTimer = null;
      this.el = this._buildElement();
      if (options.container) {
        this.mount(options.container);
      }
    }

    _buildElement() {
      const opts = this.options;
      const mode = opts.mode || (opts.fullscreen ? 'fullscreen' : 'inline');
      const el = document.createElement('div');
      el.className = 'az-loader';
      el.setAttribute('role', 'status');
      el.setAttribute('aria-live', 'polite');
      el.setAttribute('aria-busy', 'true');
      el.setAttribute('aria-label', opts.label || 'Đang tải...');

      this._applyClassesAndVars(el, opts, mode);
      el.innerHTML =
        `<span class="az-loader__sr">${escapeAttr(opts.label || 'Đang tải...')}</span>` +
        `<div class="az-loader__stage">${buildSvgMarkup(opts.text, this.uid)}</div>` +
        (opts.caption ? `<p class="az-loader__caption">${escapeAttr(opts.caption)}</p>` : '');
      return el;
    }

    _applyClassesAndVars(el, opts, mode) {
      el.className = 'az-loader';
      if (mode === 'fullscreen' || opts.fullscreen) {
        el.classList.add('az-loader--fullscreen');
      } else if (mode === 'transition') {
        el.classList.add('az-loader--fullscreen', 'az-loader--transition');
      } else if (mode === 'overlay') {
        el.classList.add('az-loader--overlay');
      } else {
        el.classList.add('az-loader--inline');
      }

      const sizeInfo = normalizeSize(opts.size);
      if (sizeInfo.preset) {
        el.classList.add('az-loader--' + sizeInfo.preset);
        el.style.removeProperty('--az-size');
      } else if (sizeInfo.css) {
        el.style.setProperty('--az-size', sizeInfo.css);
      }

      el.style.setProperty('--az-duration', normalizeDuration(opts.duration));
      el.style.setProperty('--az-base-opacity', String(normalizeOpacity(opts.opacity)));

      if (opts.color) {
        el.style.setProperty('--az-sweep-peak', opts.color);
        el.style.setProperty('--az-sweep-color', opts.color);
        el.style.setProperty('--az-sweep-trail', opts.color);
      } else {
        el.style.removeProperty('--az-sweep-peak');
        el.style.removeProperty('--az-sweep-color');
        el.style.removeProperty('--az-sweep-trail');
      }

      if (opts.surface && opts.surface !== 'auto') {
        el.dataset.azSurface = opts.surface;
      } else {
        delete el.dataset.azSurface;
      }

      if (opts.reducedMotion) {
        el.dataset.azReducedMotion = 'true';
      } else {
        delete el.dataset.azReducedMotion;
      }
    }

    update(nextOptions = {}) {
      const textChanged = nextOptions.text !== undefined && nextOptions.text !== this.options.text;
      const captionChanged = nextOptions.caption !== undefined && nextOptions.caption !== this.options.caption;
      this.options = { ...this.options, ...nextOptions };
      const mode = this.options.mode || (this.options.fullscreen ? 'fullscreen' : 'inline');
      this._applyClassesAndVars(this.el, this.options, mode);

      if (textChanged) {
        const stage = this.el.querySelector('.az-loader__stage');
        if (stage) stage.innerHTML = buildSvgMarkup(this.options.text, this.uid);
      }
      if (captionChanged) {
        let cap = this.el.querySelector('.az-loader__caption');
        if (this.options.caption) {
          if (!cap) {
            cap = document.createElement('p');
            cap.className = 'az-loader__caption';
            this.el.appendChild(cap);
          }
          cap.textContent = this.options.caption;
        } else if (cap) {
          cap.remove();
        }
      }
      if (nextOptions.label !== undefined) {
        this.el.setAttribute('aria-label', this.options.label || 'Đang tải...');
        const sr = this.el.querySelector('.az-loader__sr');
        if (sr) sr.textContent = this.options.label || 'Đang tải...';
      }
      return this;
    }

    mount(target = document.body) {
      if (!target) return this;
      clearTimeout(this._hideTimer);
      this.el.classList.remove('az-loader--done');
      this.el.setAttribute('aria-busy', 'true');
      const mode = this.options.mode || (this.options.fullscreen ? 'fullscreen' : 'inline');
      if (mode === 'overlay' && target !== document.body) {
        target.classList.add('az-loader-host');
      }
      if (this.el.parentElement !== target) {
        target.appendChild(this.el);
      }
      return this;
    }

    show() {
      clearTimeout(this._hideTimer);
      this.el.hidden = false;
      this.el.setAttribute('aria-busy', 'true');
      // Force reflow so transition always plays cleanly if re-shown
      void this.el.offsetWidth;
      this.el.classList.remove('az-loader--done');
      return this;
    }

    hide(removeAfter = true) {
      clearTimeout(this._hideTimer);
      if (!this.el || !this.el.isConnected) return Promise.resolve();
      this.el.setAttribute('aria-busy', 'false');
      this.el.classList.add('az-loader--done');

      return new Promise((resolve) => {
        let finished = false;
        const cleanup = () => {
          if (finished) return;
          finished = true;
          clearTimeout(this._hideTimer);
          this.el.removeEventListener('transitionend', onEnd);
          if (removeAfter && this.el.parentElement) {
            this.el.remove();
          } else {
            this.el.hidden = true;
          }
          resolve();
        };
        const onEnd = (e) => {
          if (e.target === this.el && e.propertyName === 'opacity') cleanup();
        };
        this.el.addEventListener('transitionend', onEnd);
        this._hideTimer = setTimeout(cleanup, 340);
      });
    }

    done(removeAfter = true) {
      return this.hide(removeAfter);
    }

    destroy() {
      clearTimeout(this._hideTimer);
      this.el?.remove();
    }

    // ---- Static Factory & Convenience API ----

    static create(options = {}) {
      return new AZLoader(options);
    }

    static markup(options = {}) {
      return new AZLoader(options).el.outerHTML;
    }

    /**
     * Mount a scoped AZLoader overlay inside any container (2D/3D stage, card, modal, dropzone)
     * without changing the container's layout dimensions.
     */
    static mount(container, options = {}) {
      if (!container) {
        return { hide: () => Promise.resolve(), done: () => Promise.resolve(), destroy: () => {} };
      }
      // Remove any stale overlay loader directly inside this container first
      container.querySelectorAll(':scope > .az-loader--overlay').forEach((n) => n.remove());
      const loader = new AZLoader({
        mode: 'overlay',
        size: 'md',
        ...options
      });
      loader.mount(container);
      return loader;
    }

    /**
     * Wrap an async task with a scoped AZLoader overlay (automatically hides on resolve or reject).
     */
    static async wrap(container, asyncTask, options = {}) {
      const minMs = options.minMs ?? 160;
      const started = performance.now();
      const loader = container ? AZLoader.mount(container, options) : null;
      try {
        return await asyncTask();
      } finally {
        if (loader) {
          const elapsed = performance.now() - started;
          const wait = Math.max(0, minMs - elapsed);
          if (wait > 0) {
            await new Promise((r) => setTimeout(r, wait));
          }
          await loader.hide(true);
        }
      }
    }

    /**
     * Show / Hide global fullscreen page loader.
     */
    static showFullscreen(options = {}) {
      if (!AZLoader._global) {
        AZLoader._global = new AZLoader({
          fullscreen: true,
          mode: options.transition ? 'transition' : 'fullscreen',
          size: 'lg',
          ...options
        });
      } else {
        AZLoader._global.update({
          fullscreen: true,
          mode: options.transition ? 'transition' : 'fullscreen',
          ...options
        });
      }
      AZLoader._global.mount(document.body);
      AZLoader._global.show();
      return AZLoader._global;
    }

    static hideFullscreen() {
      if (!AZLoader._global) return Promise.resolve();
      return AZLoader._global.hide(false);
    }

    /**
     * Initial boot overlay: immediately covers #app until app.js finishes first render(),
     * preventing blank white flash or layout pop-in.
     */
    static initBoot() {
      if (document.body?.hasAttribute('data-az-no-boot')) return null;
      let existing = document.getElementById('az-boot-loader');
      if (existing) return existing;
      AZLoader._bootStartedAt = performance.now();
      const loader = new AZLoader({
        fullscreen: true,
        mode: 'fullscreen',
        size: 'lg',
        label: 'Đang khởi tạo VectorSpace...'
      });
      loader.el.id = 'az-boot-loader';
      AZLoader._bootInstance = loader;
      if (document.body) {
        if (document.body.hasAttribute('data-az-no-boot')) return null;
        document.body.appendChild(loader.el);
      } else {
        document.addEventListener('DOMContentLoaded', () => {
          if (document.body?.hasAttribute('data-az-no-boot')) return;
          if (AZLoader._bootInstance && !document.getElementById('az-boot-loader') && !AZLoader._bootDismissed) {
            document.body.appendChild(loader.el);
          }
        }, { once: true });
      }
      return loader;
    }

    static dismissBoot(minVisibleMs = 240) {
      AZLoader._bootDismissed = true;
      const el = document.getElementById('az-boot-loader');
      if (!el) return Promise.resolve();
      const elapsed = performance.now() - (AZLoader._bootStartedAt || 0);
      const reduced = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
      const delay = reduced ? 0 : Math.max(0, minVisibleMs - elapsed);
      return new Promise((resolve) => {
        setTimeout(() => {
          if (AZLoader._bootInstance && AZLoader._bootInstance.el === el) {
            AZLoader._bootInstance.hide(true).then(resolve);
          } else {
            el.classList.add('az-loader--done');
            setTimeout(() => { el.remove(); resolve(); }, 320);
          }
        }, delay);
      });
    }

    /**
     * Smooth non-intrusive page transition loader for multi-page navigation inside VectorSpace.
     * Never blocks modifier-clicks, new-tab links, downloads, anchors, or external URLs.
     */
    static bindPageTransitions() {
      if (AZLoader._transitionsBound) return;
      AZLoader._transitionsBound = true;

      let navTimer = null;
      const clearNavLoader = () => {
        clearTimeout(navTimer);
        navTimer = null;
        AZLoader.hideFullscreen();
      };

      document.addEventListener('click', (event) => {
        if (event.defaultPrevented || event.button !== 0) return;
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        const link = event.target.closest('a[href]');
        if (!link) return;
        if (link.hasAttribute('download') || link.getAttribute('target') === '_blank') return;
        const rawHref = link.getAttribute('href') || '';
        if (!rawHref || rawHref.startsWith('#') || rawHref.startsWith('javascript:') || rawHref.startsWith('mailto:') || rawHref.startsWith('blob:')) return;

        let targetUrl;
        try {
          targetUrl = new URL(link.href, location.href);
        } catch {
          return;
        }
        if (targetUrl.origin !== location.origin) return;
        if (targetUrl.href === location.href) return;

        // Defer slightly (75ms) so instant same-origin switches stay snappy while slower page loads show AZ smoothly
        clearTimeout(navTimer);
        navTimer = setTimeout(() => {
          AZLoader.showFullscreen({
            transition: true,
            size: 'lg',
            label: 'Đang chuyển trang...'
          });
        }, 75);
      });

      // Clean up loader if restored from bfcache or navigation cancelled
      window.addEventListener('pageshow', clearNavLoader);
      window.addEventListener('pagehide', () => clearTimeout(navTimer));
    }

    /**
     * Smooth 2D/3D Canvas model stage initializer (State D):
     * Displays AZLoader centered inside stageEl without changing dimensions,
     * invokes drawFn() on the next animation frame, then smoothly fades out AZLoader.
     */
    static mountModelStage(stageEl, drawFn, options = {}) {
      if (!stageEl || typeof drawFn !== 'function') {
        if (typeof drawFn === 'function') drawFn();
        return null;
      }
      const reduced = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
      const settleMs = reduced ? 0 : (options.settleMs ?? 200);
      const loader = AZLoader.mount(stageEl, {
        size: options.size || 'md',
        surface: options.surface || 'dark',
        label: options.label || 'Đang khởi tạo mô hình...',
        ...options
      });
      const started = performance.now();
      let cancelled = false;

      const rafId = requestAnimationFrame(() => {
        if (cancelled) return;
        try {
          drawFn();
        } finally {
          const elapsed = performance.now() - started;
          const wait = Math.max(0, settleMs - elapsed);
          if (wait > 0) {
            setTimeout(() => { if (!cancelled) loader.hide(true); }, wait);
          } else {
            loader.hide(true);
          }
        }
      });

      return {
        cancel() {
          cancelled = true;
          cancelAnimationFrame(rafId);
          loader.destroy();
        }
      };
    }
  }

  syncInitialTheme();
  global.AZLoader = AZLoader;
  // Auto-show initial boot loader immediately on VectorSpace app pages (before heavy scripts execute)
  if (!document.body?.hasAttribute('data-az-no-boot')) {
    AZLoader.initBoot();
  }
})(window);
