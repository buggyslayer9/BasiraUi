/**
 * BasiraUI .bss Theme Merge Utility
 *
 * Deep-merges multiple .bss theme objects following cascade rules:
 *   1. Later declarations override earlier ones
 *   2. Component-specific styles are merged per-component
 *   3. Nested theme blocks are merged recursively
 */

/**
 * Deep-merge two .bss theme objects.
 * The `override` object takes precedence over `base`.
 *
 * @param {import('./parser.js').BssTheme} base
 * @param {import('./parser.js').BssTheme} override
 * @returns {import('./parser.js').BssTheme}
 */
export function mergeThemes(base, override) {
  return {
    vars: { ...base.vars, ...override.vars },
    components: mergeComponents(base.components, override.components),
    themes: mergeNestedThemes(base.themes, override.themes),
    imports: [...base.imports, ...override.imports],
    animations: { ...base.animations, ...override.animations },
  };
}

/**
 * Merge component style maps.
 * Each component's properties are shallowly merged.
 *
 * @param {Record<string, Record<string, string>>} base
 * @param {Record<string, Record<string, string>>} override
 * @returns {Record<string, Record<string, string>>}
 */
function mergeComponents(base = {}, override = {}) {
  const result = { ...base };

  for (const [comp, styles] of Object.entries(override)) {
    result[comp] = {
      ...(result[comp] || {}),
      ...styles,
    };
  }

  return result;
}

/**
 * Merge nested @theme blocks recursively.
 *
 * @param {Record<string, import('./parser.js').BssTheme>} base
 * @param {Record<string, import('./parser.js').BssTheme>} override
 * @returns {Record<string, import('./parser.js').BssTheme>}
 */
function mergeNestedThemes(base = {}, override = {}) {
  const result = { ...base };

  for (const [name, theme] of Object.entries(override)) {
    if (result[name]) {
      result[name] = mergeThemes(result[name], theme);
    } else {
      result[name] = theme;
    }
  }

  return result;
}

/**
 * Convert a resolved theme into CSS custom properties string.
 * Useful for injecting into a webview or native renderer.
 *
 * @param {import('./parser.js').BssTheme} theme
 * @returns {string} CSS string with custom properties and component styles.
 */
export function themeToCss(theme) {
  const lines = [];

  // Root CSS variables
  if (Object.keys(theme.vars).length > 0) {
    lines.push(":root {");
    for (const [key, value] of Object.entries(theme.vars)) {
      lines.push(`  ${key}: ${value};`);
    }
    lines.push("}");
    lines.push("");
  }

  // Animations
  for (const [name, body] of Object.entries(theme.animations || {})) {
    lines.push(`@keyframes ${name} {`);
    lines.push(`  ${body}`);
    lines.push("}");
    lines.push("");
  }

  // Component styles (converted to CSS classes)
  for (const [comp, styles] of Object.entries(theme.components)) {
    // Convert PascalCase to kebab-case for CSS class
    const className = comp.replace(/([A-Z])/g, "-$1").toLowerCase().replace(/^-/, "");

    // Handle pseudo-states (e.g., Button:hover → .basira-button:hover)
    const [baseComp, state] = comp.split(":");
    const baseClass = baseComp.replace(/([A-Z])/g, "-$1").toLowerCase().replace(/^-/, "");
    const selector = state
      ? `.basira-${baseClass}:${state}`
      : `.basira-${baseClass}`;

    lines.push(`${selector} {`);
    for (const [prop, val] of Object.entries(styles)) {
      lines.push(`  ${prop}: ${val};`);
    }
    lines.push("}");
    lines.push("");
  }

  return lines.join("\n");
}

export default { mergeThemes, themeToCss };
