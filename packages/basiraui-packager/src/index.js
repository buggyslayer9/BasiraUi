/**
 * BasiraUI Packager
 *
 * Packages BasiraUI apps into platform-specific distributables.
 * Handles bundling, code signing, and installer generation.
 *
 * PRD §13
 */

import { detectPlatform } from "../basiraui-runtime/src/platform/adapter.js";

// ── Configuration ───────────────────────────────────────────────────────────

/**
 * @typedef {Object} PackageConfig
 * @property {string} appName
 * @property {string} version
 * @property {string} appId - Reverse-domain ID, e.g. "dev.basiraui.myapp"
 * @property {string} icon - Path to app icon (PNG 512×512 recommended)
 * @property {string} entrypoint - Main JS/TS file
 * @property {OutputConfig} [output]
 * @property {SigningConfig} [signing]
 * @property {UpdaterConfig} [updater]
 */

/**
 * @typedef {Object} OutputConfig
 * @property {string} [dir] - Output directory. Default: "./release"
 * @property {string[]} [targets] - e.g. ["windows", "macos", "linux"]
 * @property {Object} [windows]
 * @property {("exe"|"msi")[]} [windows.formats]
 * @property {Object} [macos]
 * @property {("app"|"dmg")[]} [macos.formats]
 * @property {Object} [linux]
 * @property {("deb"|"rpm"|"flatpak"|"appimage")[]} [linux.formats]
 */

/**
 * @typedef {Object} SigningConfig
 * @property {Object} [windows]
 * @property {string} [windows.certificate] - Path to .pfx certificate
 * @property {string} [windows.password]
 * @property {Object} [macos]
 * @property {string} [macos.identity] - Apple Developer ID
 * @property {boolean} [macos.notarize]
 * @property {string} [macos.appleId]
 * @property {string} [macos.teamId]
 * @property {Object} [linux]
 * @property {string} [linux.gpgKey] - GPG key ID for signing
 */

/**
 * @typedef {Object} UpdaterConfig
 * @property {string} url - Update manifest URL
 * @property {"github"|"custom"} [provider]
 * @property {boolean} [differential] - Delta updates
 */

// ── Packager Pipeline ───────────────────────────────────────────────────────

export class Packager {
  /** @param {PackageConfig} config */
  constructor(config) {
    this.config = config;
    this.platform = detectPlatform();
  }

  /**
   * Run the full packaging pipeline.
   * @returns {Promise<string[]>} Paths to generated artifacts.
   */
  async package() {
    const artifacts = [];

    console.log(`\n  📦 Packaging ${this.config.appName} v${this.config.version}`);
    console.log(`  Platform: ${this.platform.os}/${this.platform.arch}\n`);

    // Step 1: Bundle
    console.log("  [1/5] Bundling frontend...");
    await this.#bundleFrontend();

    // Step 2: Bundle backend
    console.log("  [2/5] Bundling backend...");
    await this.#bundleBackend();

    // Step 3: Tree-shake and optimize
    console.log("  [3/5] Tree-shaking & optimizing...");
    await this.#optimize();

    // Step 4: Generate installers
    console.log("  [4/5] Generating installers...");
    const targets = this.config.output?.targets ?? [this.platform.os];

    for (const target of targets) {
      const generated = await this.#generateInstaller(target);
      artifacts.push(...generated);
    }

    // Step 5: Code signing
    if (this.config.signing) {
      console.log("  [5/5] Signing...");
      await this.#sign(artifacts);
    } else {
      console.log("  [5/5] Signing... (skipped, no signing config)");
    }

    console.log(`\n  ✅ Done! Generated ${artifacts.length} artifact(s).\n`);
    return artifacts;
  }

  async #bundleFrontend() {
    // Vite/esbuild bundle + AOT React compilation
  }

  async #bundleBackend() {
    // esbuild bundle of Node.js backend
  }

  async #optimize() {
    // Tree-shake unused components, LTO, compress assets
  }

  /**
   * @param {string} target
   * @returns {Promise<string[]>}
   */
  async #generateInstaller(target) {
    const outDir = this.config.output?.dir ?? "./release";
    const name = this.config.appName;
    const ver = this.config.version;

    switch (target) {
      case "windows": {
        const formats = this.config.output?.windows?.formats ?? ["exe"];
        return formats.map((f) => `${outDir}/${name}-${ver}-setup.${f}`);
      }
      case "macos": {
        const formats = this.config.output?.macos?.formats ?? ["dmg"];
        return formats.map((f) => `${outDir}/${name}-${ver}.${f}`);
      }
      case "linux": {
        const formats = this.config.output?.linux?.formats ?? ["deb", "appimage"];
        return formats.map((f) => `${outDir}/${name}-${ver}.${f === "appimage" ? "AppImage" : f}`);
      }
      default:
        return [];
    }
  }

  async #sign(artifacts) {
    // Platform-specific code signing
  }
}

/**
 * Get the expected binary sizes for different app types.
 */
export const BINARY_SIZE_TARGETS = {
  helloWorld: "< 5 MB",
  simpleUtility: "< 15 MB",
  fullFeatured: "< 50 MB",
  withSqlitePdf: "< 70 MB",
};
