/**
 * BasiraUI .bss Theme Loader
 *
 * Loads .bss files from disk, resolves @import chains,
 * and produces a fully merged theme object.
 */

import { readFileSync, existsSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { parseBss, resolveThemeVars } from "./parser.js";
import { mergeThemes } from "./merge.js";

/**
 * Load a .bss file and all its @import dependencies.
 *
 * @param {string} filePath - Absolute or relative path to the .bss file.
 * @param {string} [basePath] - Base directory for resolving relative imports.
 * @param {Set<string>} [visited] - Already-visited files (circular import guard).
 * @returns {import('./parser.js').BssTheme}
 */
export function loadBssFile(filePath, basePath = process.cwd(), visited = new Set()) {
  const absPath = resolve(basePath, filePath);

  // Circular import guard
  if (visited.has(absPath)) {
    console.warn(`[basiraui] Circular @import detected, skipping: ${absPath}`);
    return { vars: {}, components: {}, themes: {}, imports: [], animations: {} };
  }
  visited.add(absPath);

  if (!existsSync(absPath)) {
    throw new Error(`[basiraui] .bss file not found: ${absPath}`);
  }

  const source = readFileSync(absPath, "utf-8");
  const parsed = parseBss(source);

  // Resolve @import chains
  let merged = { vars: {}, components: {}, themes: {}, imports: [], animations: {} };
  const fileDir = dirname(absPath);

  for (const importPath of parsed.imports) {
    const importedTheme = loadBssFile(importPath, fileDir, visited);
    merged = mergeThemes(merged, importedTheme);
  }

  // Merge current file on top of imports
  merged = mergeThemes(merged, parsed);

  // Resolve all var() references
  return resolveThemeVars(merged);
}

/**
 * Load and apply a .bss theme to the runtime.
 * This is the main API for user code.
 *
 * @param {string} filePath
 * @param {Object} [options]
 * @param {string} [options.activeTheme] - Theme block name to activate (e.g. "dark").
 */
export function loadTheme(filePath, options = {}) {
  const theme = loadBssFile(filePath);

  if (options.activeTheme && theme.themes[options.activeTheme]) {
    const activeTheme = theme.themes[options.activeTheme];
    const merged = mergeThemes(theme, activeTheme);
    return resolveThemeVars(merged);
  }

  return theme;
}

export default { loadBssFile, loadTheme };
