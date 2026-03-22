/**
 * basiraui create <app-name> — Scaffold a new BasiraUI project
 */

import fs from "fs-extra";
import path from "node:path";

// ── Project templates ───────────────────────────────────────────────────────

const TEMPLATES = {
  blank: {
    description: "Minimal empty app",
    files: generateBlankTemplate,
  },
  dashboard: {
    description: "Admin dashboard with sidebar and charts",
    files: generateBlankTemplate, // Alias for now — real templates TBD
  },
  "file-manager": {
    description: "File browser app",
    files: generateBlankTemplate,
  },
  "text-editor": {
    description: "Text/markdown editor",
    files: generateBlankTemplate,
  },
  "database-viewer": {
    description: "SQLite database browser",
    files: generateBlankTemplate,
  },
  "system-monitor": {
    description: "CPU/RAM/disk monitor",
    files: generateBlankTemplate,
  },
  "media-player": {
    description: "Audio/video player",
    files: generateBlankTemplate,
  },
};

export async function createCommand(appName, options) {
  const lang = options.lang || "javascript";
  const template = options.template || "blank";
  const dest = path.resolve(process.cwd(), appName);

  console.log(`\n  ⚡ Creating BasiraUI app "${appName}"…`);
  console.log(`     Language : ${lang}`);
  console.log(`     Template : ${template}\n`);

  if (await fs.pathExists(dest)) {
    console.error(`  ✖ Directory "${appName}" already exists. Aborting.`);
    process.exit(1);
  }

  await fs.ensureDir(dest);

  // Generate the template files
  const templateFn = TEMPLATES[template]?.files ?? generateBlankTemplate;
  const files = templateFn(appName, lang);

  for (const [filePath, content] of Object.entries(files)) {
    const fullPath = path.join(dest, filePath);
    await fs.ensureDir(path.dirname(fullPath));
    await fs.writeFile(fullPath, content, "utf-8");
  }

  // Git init
  if (options.git !== false) {
    try {
      const { execSync } = await import("node:child_process");
      execSync("git init", { cwd: dest, stdio: "ignore" });
      console.log("  ✔ Initialized git repository");
    } catch {
      console.log("  ⚠ Could not initialize git (is git installed?)");
    }
  }

  // npm install
  if (options.install !== false) {
    try {
      const { execSync } = await import("node:child_process");
      console.log("  ⏳ Installing dependencies…");
      execSync("npm install", { cwd: dest, stdio: "inherit" });
      console.log("  ✔ Dependencies installed");
    } catch {
      console.log("  ⚠ Could not install dependencies. Run `npm install` manually.");
    }
  }

  console.log(`\n  ✅ Project "${appName}" created successfully!\n`);
  console.log(`  Next steps:`);
  console.log(`    cd ${appName}`);
  console.log(`    basiraui dev\n`);
}

// ── Template generators ─────────────────────────────────────────────────────

function generateBlankTemplate(appName, lang) {
  const isTS = lang === "javascript"; // JS projects use TypeScript by default
  const ext = isTS ? "tsx" : "jsx";

  return {
    "package.json": JSON.stringify(
      {
        name: appName,
        version: "0.1.0",
        private: true,
        scripts: {
          dev: "basiraui dev",
          build: "basiraui build",
          package: "basiraui package",
        },
        dependencies: {
          basiraui: "^0.1.0",
          react: "^19.0.0",
          "react-dom": "^19.0.0",
        },
        devDependencies: isTS
          ? { typescript: "^5.0.0", "@types/react": "^19.0.0" }
          : {},
      },
      null,
      2
    ),

    [`src/App.${ext}`]: `import { useState } from 'react';

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-6 bg-background text-foreground">
      <h1 className="text-4xl font-bold">Welcome to ${appName} 🚀</h1>
      <p className="text-muted-foreground">Built with BasiraUI</p>

      <button
        className="px-6 py-2 rounded-lg bg-primary text-primary-foreground hover:opacity-90 transition"
        onClick={() => setCount(c => c + 1)}
      >
        Count: {count}
      </button>
    </div>
  );
}
`,

    [`src/main.${isTS ? "ts" : "js"}`]: `import { invoke } from 'basiraui';

// This file runs in the backend (Node.js) process.
// Register IPC handlers here.

console.log('[backend] App started');
`,

    "basiraui.config.ts": `export default {
  appName: "${appName}",
  window: {
    title: "${appName}",
    width: 1024,
    height: 768,
    minWidth: 400,
    minHeight: 300,
  },
  permissions: {
    fs: { scope: ["$APPDATA/**", "$HOME/Documents/**"] },
    shell: { open: true },
    clipboard: { read: true, write: true },
  },
};
`,

    ".gitignore": `node_modules/
dist/
.basiraui/
*.log
`,

    "README.md": `# ${appName}

A desktop application built with [BasiraUI](https://basiraui.dev).

## Development

\`\`\`bash
basiraui dev
\`\`\`

## Build

\`\`\`bash
basiraui build
basiraui package
\`\`\`
`,
  };
}
