/**
 * BasiraUI .bss (Basira Style Sheet) Parser
 *
 * Parses .bss files into structured theme objects.
 * Supports: @vars, @theme, @import, @animation, component blocks.
 *
 * .bss format:
 *   @vars { --key: value; }
 *   ComponentName { property: value; }
 *   @theme "name" { ... }
 *   @import "path.bss";
 *   @animation name { ... }
 */

/**
 * @typedef {Object} BssTheme
 * @property {Record<string, string>} vars
 * @property {Record<string, Record<string, string>>} components
 * @property {Record<string, BssTheme>} themes
 * @property {string[]} imports
 * @property {Record<string, string>} animations
 */

/**
 * Parse a .bss file content string into a BssTheme object.
 * @param {string} source - The raw .bss file content.
 * @returns {BssTheme}
 */
export function parseBss(source) {
  const result = {
    vars: {},
    components: {},
    themes: {},
    imports: [],
    animations: {},
  };

  // Remove comments (// single-line and /* multi-line */)
  const cleaned = source
    .replace(/\/\/.*$/gm, "")
    .replace(/\/\*[\s\S]*?\*\//g, "");

  // Extract @import declarations
  const importRegex = /@import\s+["']([^"']+)["']\s*;/g;
  let match;
  while ((match = importRegex.exec(cleaned)) !== null) {
    result.imports.push(match[1]);
  }

  // Extract @vars blocks
  const varsRegex = /@vars\s*\{([^}]+)\}/g;
  while ((match = varsRegex.exec(cleaned)) !== null) {
    const declarations = parseDeclarations(match[1]);
    Object.assign(result.vars, declarations);
  }

  // Extract @animation blocks
  const animRegex = /@animation\s+([\w-]+)\s*\{([\s\S]*?)\}/g;
  while ((match = animRegex.exec(cleaned)) !== null) {
    result.animations[match[1]] = match[2].trim();
  }

  // Extract @theme blocks
  const themeRegex = /@theme\s+["']([\w-]+)["']\s*\{([\s\S]*?)\n\}/g;
  while ((match = themeRegex.exec(cleaned)) !== null) {
    const themeName = match[1];
    const themeBody = match[2];
    result.themes[themeName] = parseBss(themeBody);
  }

  // Extract component blocks (PascalCase names)
  // Match: ComponentName { ... } and ComponentName:state { ... }
  const componentRegex = /^([A-Z][\w]*(?::[\w-]+)?)\s*\{([^}]+)\}/gm;
  // Remove already-parsed sections to avoid re-matching
  let remaining = cleaned
    .replace(importRegex, "")
    .replace(varsRegex, "")
    .replace(animRegex, "")
    .replace(themeRegex, "");

  // Re-create regex since we exhausted the last one
  const compRegex2 = /([A-Z][\w]*(?::[\w-]+)?)\s*\{([^}]+)\}/g;
  while ((match = compRegex2.exec(remaining)) !== null) {
    const componentName = match[1];
    const declarations = parseDeclarations(match[2]);
    result.components[componentName] = {
      ...(result.components[componentName] || {}),
      ...declarations,
    };
  }

  return result;
}

/**
 * Parse CSS-like declarations from a block body.
 * @param {string} body - e.g. "color: red; font-size: 16px;"
 * @returns {Record<string, string>}
 */
function parseDeclarations(body) {
  const result = {};
  const lines = body.split(";").map((l) => l.trim()).filter(Boolean);

  for (const line of lines) {
    const colonIndex = line.indexOf(":");
    if (colonIndex === -1) continue;

    const prop = line.slice(0, colonIndex).trim();
    const val = line.slice(colonIndex + 1).trim();

    if (prop && val) {
      result[prop] = val;
    }
  }

  return result;
}

/**
 * Resolve var() references in a value string.
 * @param {string} value
 * @param {Record<string, string>} vars
 * @returns {string}
 */
export function resolveVars(value, vars) {
  return value.replace(/var\(\s*(--[\w-]+)\s*\)/g, (_, varName) => {
    return vars[varName] ?? `var(${varName})`;
  });
}

/**
 * Resolve all var() references in a theme object.
 * @param {BssTheme} theme
 * @returns {BssTheme}
 */
export function resolveThemeVars(theme) {
  const resolved = { ...theme, components: {} };

  for (const [comp, styles] of Object.entries(theme.components)) {
    resolved.components[comp] = {};
    for (const [prop, val] of Object.entries(styles)) {
      resolved.components[comp][prop] = resolveVars(val, theme.vars);
    }
  }

  return resolved;
}

export default { parseBss, resolveVars, resolveThemeVars };
