/**
 * BasiraUI Hybrid Rendering Engine — Skeleton
 *
 * Defines the rendering pipeline abstraction.
 * In production, this delegates to:
 *   - Skia (via skia-canvas or native bindings) for 2D rendering
 *   - WebGPU for GPU-accelerated custom components
 *   - Native OS controls for system widgets
 *
 * PRD §7.2, §7.3
 */

export class Renderer {
  #backend;
  #gpu;
  #targetFps;
  #running = false;
  #frameCount = 0;

  /**
   * @param {Object} options
   * @param {"skia"|"webgpu"|"native"} options.backend
   * @param {boolean} options.gpu
   * @param {number} [options.targetFps]
   */
  constructor(options) {
    this.#backend = options.backend;
    this.#gpu = options.gpu;
    this.#targetFps = options.targetFps ?? 60;
  }

  get backend() {
    return this.#backend;
  }

  get isGpuEnabled() {
    return this.#gpu;
  }

  get frameCount() {
    return this.#frameCount;
  }

  // ── Render Loop ─────────────────────────────────────────────────────────

  /**
   * Start the render loop.
   * @param {Function} onFrame - Called each frame with (deltaTime, frameCount).
   */
  start(onFrame) {
    if (this.#running) return;
    this.#running = true;

    const interval = 1000 / this.#targetFps;
    let lastTime = performance.now();

    const tick = () => {
      if (!this.#running) return;

      const now = performance.now();
      const dt = now - lastTime;

      if (dt >= interval) {
        lastTime = now - (dt % interval);
        this.#frameCount++;

        if (onFrame) {
          onFrame(dt / 1000, this.#frameCount);
        }
      }

      // In native runtime this uses requestAnimationFrame or a vsync timer
      setTimeout(tick, Math.max(0, interval - (performance.now() - now)));
    };

    tick();
  }

  /** Stop the render loop. */
  stop() {
    this.#running = false;
  }

  // ── Drawing Primitives (Skia facade) ──────────────────────────────────

  /**
   * Draw a filled rectangle.
   * @param {Object} ctx - Drawing context (from the native binding).
   * @param {number} x
   * @param {number} y
   * @param {number} w
   * @param {number} h
   * @param {string} color - CSS color string.
   */
  drawRect(ctx, x, y, w, h, color) {
    // In production: skia.canvas.drawRect(x, y, w, h, paint)
    console.log(`[renderer] drawRect(${x}, ${y}, ${w}, ${h}, ${color})`);
  }

  /**
   * Draw text.
   * @param {Object} ctx
   * @param {string} text
   * @param {number} x
   * @param {number} y
   * @param {Object} [style]
   */
  drawText(ctx, text, x, y, style = {}) {
    console.log(`[renderer] drawText("${text}", ${x}, ${y})`);
  }

  /**
   * Draw a rounded rectangle.
   */
  drawRoundedRect(ctx, x, y, w, h, radius, color) {
    console.log(`[renderer] drawRoundedRect(${x}, ${y}, ${w}x${h}, r=${radius})`);
  }

  /**
   * Draw a circle.
   */
  drawCircle(ctx, cx, cy, radius, color) {
    console.log(`[renderer] drawCircle(${cx}, ${cy}, r=${radius})`);
  }

  /**
   * Draw a line.
   */
  drawLine(ctx, x1, y1, x2, y2, color, width = 1) {
    console.log(`[renderer] drawLine(${x1},${y1} → ${x2},${y2})`);
  }

  /**
   * Draw an image.
   * @param {Object} ctx
   * @param {Uint8Array|string} imageData - PNG/JPEG buffer or path.
   * @param {number} x
   * @param {number} y
   * @param {number} [w]
   * @param {number} [h]
   */
  drawImage(ctx, imageData, x, y, w, h) {
    console.log(`[renderer] drawImage(${x}, ${y}, ${w}x${h})`);
  }

  // ── Compositing ─────────────────────────────────────────────────────────

  /**
   * Apply a shadow to subsequent draw calls.
   */
  setShadow(ctx, offsetX, offsetY, blur, color) {
    console.log(`[renderer] setShadow(${offsetX}, ${offsetY}, blur=${blur})`);
  }

  /**
   * Set global opacity for subsequent draw calls.
   */
  setOpacity(ctx, alpha) {
    console.log(`[renderer] setOpacity(${alpha})`);
  }

  // ── Stats ───────────────────────────────────────────────────────────────

  getStats() {
    return {
      backend: this.#backend,
      gpuEnabled: this.#gpu,
      targetFps: this.#targetFps,
      frameCount: this.#frameCount,
      running: this.#running,
    };
  }
}

/**
 * Factory function.
 * @param {Object} options
 */
export function createRenderer(options = {}) {
  return new Renderer({
    backend: options.backend ?? "skia",
    gpu: options.gpu ?? true,
    targetFps: options.targetFps ?? 60,
  });
}
