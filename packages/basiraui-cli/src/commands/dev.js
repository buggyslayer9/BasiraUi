/**
 * basiraui dev — Start the development server with hot reload
 */

export async function devCommand(options) {
  const port = options.port || 3000;

  console.log(`\n  ⚡ BasiraUI Dev Server`);
  console.log(`  ──────────────────────────────────`);
  console.log(`  Starting on http://localhost:${port}`);
  console.log(`  Hot reload enabled`);
  console.log(`  Press Ctrl+C to stop\n`);

  // In a real implementation this would:
  // 1. Start the Vite/esbuild dev server for the frontend
  // 2. Start the Node.js backend process
  // 3. Open the BasiraUI native window pointing to the dev server
  // 4. Watch for file changes and trigger hot reload

  console.log("  ⚠ Dev server is not yet implemented in this preview.");
  console.log("    The BasiraUI runtime is required to run desktop apps.");
  console.log("    Use the website (`npm run dev` in /website) to preview components.\n");
}
