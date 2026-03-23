/**
 * .bss Parser Test
 *
 * Run: node packages/basiraui-runtime/src/styling/parser.test.js
 */

import { parseBss, resolveVars, resolveThemeVars } from "./parser.js";

const testSource = `
// This is a comment
@import "base.bss";

@vars {
  --primary: #58CC02;
  --primary-shadow: #46a302;
  --radius: 16px;
}

Button {
  background: var(--primary);
  color: #ffffff;
  border-radius: var(--radius);
  border-bottom: 4px solid var(--primary-shadow);
  font-weight: 800;
}

Button:hover {
  background: #61E002;
}

Card {
  background: #ffffff;
  border: 2px solid #e5e5e5;
  border-radius: var(--radius);
}

@animation bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-4px); }
}
`;

console.log("=== BasiraUI .bss Parser Test ===\n");

// Test 1: Parse
const result = parseBss(testSource);

console.log("✓ Test 1: Parsing");
console.log("  Imports:", result.imports);
console.log("  Vars:", result.vars);
console.log("  Components:", Object.keys(result.components));
console.log("  Animations:", Object.keys(result.animations));

// Assertions
const assert = (cond, msg) => {
  if (!cond) {
    console.error(`✗ FAILED: ${msg}`);
    process.exit(1);
  }
};

assert(result.imports.length === 1, "Should have 1 import");
assert(result.imports[0] === "base.bss", "Import should be 'base.bss'");
assert(result.vars["--primary"] === "#58CC02", "Var --primary should be #58CC02");
assert(result.vars["--radius"] === "16px", "Var --radius should be 16px");
assert(result.components["Button"], "Should have Button component");
assert(result.components["Button:hover"], "Should have Button:hover");
assert(result.components["Card"], "Should have Card component");
assert(result.animations["bounce"], "Should have bounce animation");

console.log("✓ Test 1 passed\n");

// Test 2: Resolve vars
console.log("✓ Test 2: Var Resolution");
const resolved = resolveThemeVars(result);
assert(resolved.components["Button"]["background"] === "#58CC02", "Button bg should resolve to #58CC02");
assert(resolved.components["Button"]["border-radius"] === "16px", "Button radius should resolve to 16px");
assert(resolved.components["Card"]["border-radius"] === "16px", "Card radius should resolve to 16px");

console.log("  Button background:", resolved.components["Button"]["background"]);
console.log("  Button border-radius:", resolved.components["Button"]["border-radius"]);
console.log("✓ Test 2 passed\n");

// Test 3: resolveVars standalone
console.log("✓ Test 3: resolveVars()");
const val = resolveVars("var(--primary) is great", { "--primary": "green" });
assert(val === "green is great", "Should resolve correctly");
console.log("  Result:", val);
console.log("✓ Test 3 passed\n");

console.log("=== All .bss parser tests passed! ===");
