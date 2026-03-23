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
  const isTS = lang === "javascript";
  const ext = isTS ? "tsx" : "jsx";

  const files = {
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
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      gap: '24px',
      fontFamily: "'Nunito', sans-serif",
    }}>
      <h1 style={{ fontSize: '2.5rem', fontWeight: 900, color: '#3c3c3c' }}>
        Welcome to ${appName} 🚀
      </h1>
      <p style={{ color: '#afafaf', fontWeight: 600 }}>Built with BasiraUI</p>

      <button
        onClick={() => setCount(c => c + 1)}
        style={{
          background: '#58CC02',
          color: '#ffffff',
          border: 'none',
          borderBottom: '4px solid #46a302',
          borderRadius: '16px',
          padding: '12px 32px',
          fontSize: '14px',
          fontWeight: 800,
          textTransform: 'uppercase',
          letterSpacing: '0.05em',
          cursor: 'pointer',
          transition: 'all 0.15s ease',
          fontFamily: "'Nunito', sans-serif",
        }}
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

console.log('[backend] ${appName} started');
`,

    "basiraui.config.ts": `export default {
  appName: "${appName}",
  theme: "./themes/app.bss",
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

    // Default .bss theme file
    "themes/app.bss": `// ${appName} — Theme File
// Customize your app's styling here.
// Docs: https://docs.basiraui.dev/styling/bss

@vars {
  --primary: #58CC02;
  --primary-shadow: #46a302;
  --secondary: #1CB0F6;
  --surface: #ffffff;
  --text: #3c3c3c;
  --text-muted: #afafaf;
  --border: #e5e5e5;
  --radius: 16px;
  --font: "Nunito", sans-serif;
}

Button {
  background: var(--primary);
  color: #ffffff;
  border-radius: var(--radius);
  border-bottom: 4px solid var(--primary-shadow);
  font-weight: 800;
  text-transform: uppercase;
  transition: all 0.15s ease;
}

Button:hover {
  opacity: 0.9;
}

Button:active {
  border-bottom-width: 0;
  transform: translateY(4px);
}

Card {
  background: var(--surface);
  border: 2px solid var(--border);
  border-bottom-width: 4px;
  border-radius: var(--radius);
}

Input {
  background: #f7f7f7;
  border: 2px solid var(--border);
  border-radius: var(--radius);
  font-weight: 700;
}

Input:focus {
  border-color: var(--secondary);
  box-shadow: 0 0 0 4px rgba(28, 176, 246, 0.2);
}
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

## Customize Style

Edit \`themes/app.bss\` to customize your app's look and feel.
`,
  };

  // Add language-specific backend files
  if (lang === "python") {
    files["backend/app.py"] = `"""
${appName} — Python Backend
"""
import basiraui

app = basiraui.App("${appName}")

@app.ipc.handle("get-data")
async def get_data():
    return {"message": "Hello from Python!"}

@app.ipc.handle("process")
async def process(payload):
    # Your Python logic here
    return {"result": "processed", "input": payload}

if __name__ == "__main__":
    app.run(entry="./dist/index.html")
`;
  } else if (lang === "rust") {
    files["backend/src/main.rs"] = `use basiraui::prelude::*;

#[tokio::main]
async fn main() -> Result<()> {
    let mut app = App::builder("${appName}")
        .window(WindowConfig::default().title("${appName}"))
        .theme("./themes/app.bss")
        .entry("./dist/index.html")
        .build()?;

    app.ipc().handle("get-data", |_args| {
        Ok(serde_json::json!({"message": "Hello from Rust!"}))
    });

    app.run().await
}
`;
    files["backend/Cargo.toml"] = `[package]
name = "${appName}"
version = "0.1.0"
edition = "2021"

[dependencies]
basiraui = "0.1"
tokio = { version = "1", features = ["full"] }
serde_json = "1"
`;
  } else if (lang === "c") {
    files["backend/main.c"] = `#include <basiraui.h>
#include <stdio.h>
#include <string.h>

static int handle_get_data(
    const char* args_json, size_t args_len,
    void* user_data,
    char** result_json, size_t* result_len
) {
    const char* response = "{\\"message\\": \\"Hello from C!\\"}";
    *result_len = strlen(response);
    *result_json = (char*)malloc(*result_len + 1);
    strcpy(*result_json, response);
    return 0;
}

int main(void) {
    basiraui_app_t* app;
    basiraui_config_t cfg = basiraui_config_default();
    cfg.app_name = "${appName}";
    cfg.entry = "./dist/index.html";
    cfg.theme = "./themes/app.bss";

    basiraui_init(&app, &cfg);
    basiraui_ipc_handle(app, "get-data", handle_get_data, NULL);
    basiraui_run(app);
    basiraui_destroy(app);
    return 0;
}
`;
  }

  return files;
}
