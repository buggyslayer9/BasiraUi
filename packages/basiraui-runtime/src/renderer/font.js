/**
 * BasiraUI Font Rendering System
 *
 * Manages font loading, caching, and measurement for the rendering engine.
 * In production, this integrates with Skia's font subsystem.
 *
 * Ships with Noto Sans and Inter as default fonts (PRD §7.4).
 */

export class FontManager {
  /** @type {Map<string, FontFace>} */
  #fonts = new Map();

  /** @type {string} */
  #defaultFamily = "Inter";

  constructor() {
    // Register built-in fonts
    this.#registerBuiltin("Inter", "sans-serif");
    this.#registerBuiltin("Noto Sans", "sans-serif");
    this.#registerBuiltin("Noto Sans Arabic", "sans-serif");
    this.#registerBuiltin("JetBrains Mono", "monospace");
  }

  #registerBuiltin(family, fallback) {
    this.#fonts.set(family, {
      family,
      fallback,
      source: "builtin",
      loaded: true,
      metrics: this.#defaultMetrics(),
    });
  }

  /**
   * Load a custom font from a file path or URL.
   * @param {string} family - Font family name.
   * @param {string} source - Path or URL to the font file (.ttf, .otf, .woff2).
   * @param {Object} [options]
   * @param {string} [options.weight] - e.g. "400", "700"
   * @param {string} [options.style] - e.g. "normal", "italic"
   * @returns {Promise<void>}
   */
  async load(family, source, options = {}) {
    // In production: const buffer = await fs.readFile(source);
    //                skia.registerFont(buffer, family);
    console.log(`[font] Loading "${family}" from ${source}`);

    this.#fonts.set(family, {
      family,
      source,
      weight: options.weight ?? "400",
      style: options.style ?? "normal",
      loaded: true,
      metrics: this.#defaultMetrics(),
    });
  }

  /**
   * Measure the width of a string in the given font.
   * @param {string} text
   * @param {Object} [style]
   * @param {string} [style.family]
   * @param {number} [style.size]
   * @param {string} [style.weight]
   * @returns {{ width: number, height: number, ascent: number, descent: number }}
   */
  measure(text, style = {}) {
    const family = style.family ?? this.#defaultFamily;
    const size = style.size ?? 16;
    const font = this.#fonts.get(family);

    if (!font) {
      console.warn(`[font] Unknown font family "${family}", using default`);
    }

    // Approximate measurement (in production Skia does precise glyph measurement)
    const avgCharWidth = size * 0.6;
    const width = text.length * avgCharWidth;
    const height = size * 1.2;
    const ascent = size * 0.8;
    const descent = size * 0.2;

    return { width, height, ascent, descent };
  }

  /**
   * Get the default font family.
   */
  getDefault() {
    return this.#defaultFamily;
  }

  /**
   * Set the default font family.
   * @param {string} family
   */
  setDefault(family) {
    if (!this.#fonts.has(family)) {
      throw new Error(`Font "${family}" is not loaded. Load it first with FontManager.load().`);
    }
    this.#defaultFamily = family;
  }

  /**
   * List all registered font families.
   * @returns {string[]}
   */
  list() {
    return Array.from(this.#fonts.keys());
  }

  #defaultMetrics() {
    return { unitsPerEm: 1000, ascent: 800, descent: 200, lineGap: 0 };
  }
}

/** Singleton font manager. */
export const fontManager = new FontManager();
