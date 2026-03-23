# BasiraUI — بصيرة

<div align="center">

**A fast, cross-platform desktop UI framework for Python, JavaScript, C, and Rust**

[![License: MIT](https://img.shields.io/badge/License-MIT-purple.svg)](LICENSE)
[![Components](https://img.shields.io/badge/Components-80%2B-blue.svg)](#components)
[![Languages](https://img.shields.io/badge/Languages-4-green.svg)](#language-support)

</div>

---

## What is BasiraUI?

BasiraUI is an open-source desktop application framework that lets you build native-quality apps using **HTML/CSS** (frontend) with backend logic in **Python, JavaScript, C, or Rust**.

Unlike Electron, BasiraUI does **not** bundle Chromium. It uses the OS's built-in webview (WebView2 on Windows, WebKit on macOS/Linux) combined with a custom **`.bss` styling system** inspired by Duolingo's playful UI language.

### Why BasiraUI?

| | Electron | Tauri | Flutter | Qt | **BasiraUI** |
|---|---|---|---|---|---|
| No Chromium | ❌ | ✅ | ✅ | ✅ | **✅** |
| HTML/CSS UI | ✅ | ✅ | ❌ | ❌ | **✅** |
| Multi-language | ❌ JS only | ❌ Rust only | ❌ Dart only | ❌ C++ primary | **✅ Python/JS/C/Rust** |
| Custom `.bss` Style Files | ❌ | ❌ | ❌ | ❌ | **✅** |
| 80+ Components | ❌ | ❌ | ✅ | ✅ | **✅** |
| Small binaries | ❌ ~150MB | ✅ ~3MB | ⚠️ ~20MB | ⚠️ ~30MB | **✅ <5MB** |

---

## Installation

### JavaScript / TypeScript

```bash
# Install the CLI globally
npm install -g basiraui-cli

# Create a new app
basiraui create my-app --lang javascript

# Start developing
cd my-app
basiraui dev
```

**Requirements:** Node.js 18+

### Python

```bash
# Install the Python SDK
pip install basiraui

# Create a new app
basiraui create my-app --lang python

# Your backend code goes in backend/app.py
cd my-app
python backend/app.py
```

**Requirements:** Python 3.10+, Node.js 18+

### Rust

```bash
# Add to your Cargo.toml
# [dependencies]
# basiraui = "0.1"

# Or use the CLI
basiraui create my-app --lang rust

cd my-app
cargo run
```

**Requirements:** Rust 1.70+, Node.js 18+

### C

```bash
# Create a new app
basiraui create my-app --lang c

# Compile with the BasiraUI shared library
cd my-app
gcc backend/main.c -lbasiraui -o my-app
./my-app
```

**Requirements:** C99 compiler, Node.js 18+, BasiraUI shared library

---

## 📖 Deep Dive: Using BasiraUI Across Languages

The philosophy of BasiraUI is simple: **UI is HTML/CSS, Business Logic is in your favorite language.**

When you create a BasiraUI app, the architecture runs in two layers:
1. **The Backend Process**: This is your Python, Rust, C, or JS host process. It owns the app lifecycle, handles system-level API calls (files, databases, auth), and spawns the Frontend.
2. **The Frontend Process**: A native OS Webview (WebView2 on Windows, WebKit on Mac/Linux) rendering your HTML/CSS and communicating back via our high-speed IPC bridge.

### Python In-Depth
If you are building a data science, AI, or automation app, Python is brilliant.
1. **Installation:** `pip install basiraui`
2. **Setup:** The UI folder (e.g. `dist/` or `frontend/`) contains your HTML/CSS compiled files.
3. **Usage:** You define an `App`, configure the OS window (Mica, etc.), and use decorators like `@app.ipc.handle("my-event")` to process frontend requests natively. When you call `app.run()`, Python seamlessly orchestrates the local webview layer.

### Rust In-Depth
If you want blazing fast performance and memory safety, Rust is unmatched.
1. **Installation:** Add `basiraui = "0.1"` to your `Cargo.toml`.
2. **Setup:** Build your Rust backend with `cargo build`.
3. **Usage:** Utilize the `App::builder()` pattern to construct your app. Rust's strong type system ensures your Window Configurations (like `windows_mica(true)`) are valid at compile-time. IPC payloads use `serde_json::Value` for typesafe frontend boundary interactions. 

### C In-Depth
For absolute lowest-level control, embedded systems, or raw performance apps.
1. **Installation:** You must download the `libbasiraui` shared library and headers for your OS.
2. **Setup:** Compile with `gcc main.c -I/path/to/includes -L/path/to/libs -lbasiraui`.
3. **Usage:** The C approach is pointer-heavy and manual. You fill out a `basiraui_config_t` struct, call `basiraui_init(&app, &cfg)`, and register IPC handlers using standard function callbacks (`basiraui_ipc_handler_t`). Memory management for IPC results (like json strings) relies on `malloc` and is correctly freed by the BasiraUI internal engine after transmission.

---

## Quick Start Examples

### JavaScript

```tsx
// src/App.tsx — Frontend (React)
import { useState } from 'react';
import { invoke } from 'basiraui';

export default function App() {
  const [data, setData] = useState(null);

  const handleClick = async () => {
    const result = await invoke('get-data');
    setData(result);
  };

  return <button onClick={handleClick}>Load Data</button>;
}
```

```ts
// src/main.ts — Backend (Node.js)
import basiraui from 'basiraui';

basiraui.ipc.handle('get-data', async () => {
  return { message: 'Hello from Node.js!' };
});
```

### Python

```python
# backend/app.py
import basiraui

app = basiraui.App("My App")

@app.ipc.handle("get-data")
async def get_data():
    return {"message": "Hello from Python!"}

app.run(entry="./dist/index.html")
```

### Rust

```rust
// backend/src/main.rs
use basiraui::prelude::*;

#[tokio::main]
async fn main() -> Result<()> {
    let mut app = App::builder("My App")
        .window(WindowConfig::default().title("Hello Rust!"))
        .theme("./themes/app.bss")
        .build()?;

    app.ipc().handle("get-data", |_args| {
        Ok(serde_json::json!({"message": "Hello from Rust!"}))
    });

    app.run().await
}
```

### C

```c
// backend/main.c
#include <basiraui.h>

static int handle_get_data(
    const char* args, size_t len,
    void* ctx, char** result, size_t* result_len
) {
    *result = strdup("{\"message\": \"Hello from C!\"}");
    *result_len = strlen(*result);
    return 0;
}

int main() {
    basiraui_app_t* app;
    basiraui_config_t cfg = basiraui_config_default();
    cfg.app_name = "My App";

    basiraui_init(&app, &cfg);
    basiraui_ipc_handle(app, "get-data", handle_get_data, NULL);
    basiraui_run(app);
    basiraui_destroy(app);
    return 0;
}
```

---

## `.bss` Style Files — Custom Theming

BasiraUI uses a custom **`.bss` (Basira Style Sheet)** format for styling. Create a `.bss` file to customize your app's look without touching any component code.

### Example: `themes/app.bss`

```
@vars {
  --primary: #58CC02;
  --primary-shadow: #46a302;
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
}

Button:active {
  border-bottom-width: 0;
  transform: translateY(4px);
}

Card {
  border: 2px solid #e5e5e5;
  border-bottom-width: 4px;
  border-radius: var(--radius);
}
```

### Import and merge `.bss` files:

```
@import "base.bss";

@theme "dark" {
  @vars {
    --surface: #131f24;
    --text: #ffffff;
  }
}
```

### Load in your code:

| Language | Code |
|---|---|
| **JavaScript** | `import { loadTheme } from 'basiraui'; loadTheme('./themes/app.bss');` |
| **Python** | `basiraui.load_theme('./themes/app.bss')` |
| **Rust** | `use basiraui::theme; theme::load("./themes/app.bss")?;` |
| **C** | `basiraui_load_theme(app, "./themes/app.bss");` |

---

## Components

BasiraUI ships with **80+ production-ready components** styled with the Duolingo-inspired design language:

| Category | Components |
|---|---|
| **Layout** | Box, Flex, Grid, Stack, Divider, Container, Center, ScrollArea, Spacer, AspectRatio |
| **Typography** | Text, Heading, Code, Kbd, Blockquote, Mark |
| **Form & Input** | Button, IconButton, Input, Textarea, Select, MultiSelect, Checkbox, Radio, Switch, Slider, DatePicker, ColorPicker, Form, and more |
| **Navigation** | Tabs, Breadcrumb, Pagination, Sidebar, Navbar, Menu, ContextMenu, CommandPalette, Steps |
| **Data Display** | Table, DataGrid, Card, Badge, Tag, Avatar, Timeline, Tree, Calendar, KanbanBoard |
| **Feedback** | Modal, Drawer, Popover, Tooltip, Toast, Alert, Progress, Skeleton, Spinner, ConfirmDialog |
| **Charts** | LineChart, BarChart, PieChart, AreaChart, ScatterPlot, Sparkline, Heatmap |
| **Media** | Image, Video, AudioPlayer, Icon, RichTextEditor, CodeEditor, Markdown, PDFViewer |
| **System** | TitleBar, WindowControls, SystemTray, NativeDialog, Notification, MenuBar, Splitter |

### Design Language

All components follow the **Duolingo-inspired design system**:
- 🟢 **Bold colors** — Lime green, feather blue, fire red, golden, owl purple
- 🔵 **Chunky 3D shadows** — Push-down border-bottom effect on buttons and cards
- 🟡 **Big rounded corners** — 16px+ radius for a friendly, approachable feel
- 🟣 **Playful animations** — Bounce, pop, push, and slide micro-animations
- ⚪ **Nunito font** — Bold, rounded, modern typography

### 💫 Animated Components
We've recently added fully-animated interactive components with bouncy spring physics:
- **Carousel**: A swipeable, snap-to-slide image carousel with 3D Arrow buttons.
- **Accordion & Collapsible**: Expandable content areas that smoothly slide open with spring physics.
- **HoverCard**: Floating preview cards that scale and zoom in instantly on hover.
- **Toast**: A complete notification system with slide-in/out animations and themed borders.
- **Avatar**: Profile pictures that smartly scale up on hover.

---

## 🎨 Animation System (`@animation`)

You can define custom CSS keyframes and animations directly inside your `.bss` style files, unlocking infinite creative potential without touching frontend code.

```bss
@animation "duo-bounce" {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-25%); }
}

@animation "duo-pulse" {
  0%, 100% { opacity: 1; }
  50% { opacity: .5; }
}

Button.premium {
  background: var(--gold);
  animation: duo-pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}
```

---

## 🖥️ Advanced OS Features

BasiraUI exposes native OS-level window configuration straight to your backend language. Build apps that feel truly native on every platform.

### Windows 11 Materials (Mica & Acrylic)
Enable beautiful, translucent backdrops on Windows 11.

**Python:**
```python
app = basiraui.App("My App", windows_mica=True, windows_acrylic=False)
```
**Rust:**
```rust
let config = WindowConfig::default().windows_mica(true);
```

### macOS Traffic Lights & Titlebars
Customize the macOS window frame controls.

**Python:**
```python
app = basiraui.App("My App", macos_titleBarStyle="hiddenInset")
```
**Rust:**
```rust
let config = WindowConfig::default().macos_title_bar_style("transparent");
```

### Linux GTK
Force native GTK theme behavior explicitly.

**C SDK:**
```c
basiraui_config_t cfg = basiraui_config_default();
cfg.linux_gtk_theme = "Adwaita-dark";
```

---

## Built-in Libraries

Import directly from BasiraUI — no extra installation:

```js
import { fs, dialog, window, clipboard } from 'basiraui';

const paths = await dialog.open({ filters: [{ name: 'Text', extensions: ['txt'] }] });
const content = await fs.readTextFile(paths[0]);
await clipboard.writeText(content);
```

**Core:** `fs` · `path` · `os` · `window` · `dialog` · `clipboard` · `shell` · `notification` · `tray` · `updater` · `store` · `http` · `crypto` · `log` · `process` · `screen` · `hotkey` · `drag` · `router`

**Add-ons:** `@basiraui/sqlite` · `@basiraui/pdf` · `@basiraui/charts` · `@basiraui/maps` · `@basiraui/ai` · `@basiraui/camera` · `@basiraui/serial` · `@basiraui/printer`

---

## Architecture

```
┌──────────────────────────────────────────────────┐
│                  BasiraUI App                     │
├────────────────────┬─────────────────────────────┤
│   Frontend Layer   │      Backend Layer           │
│   HTML/CSS + BSS   │   IPC Bridge                 │
├────────────────────┴─────────────────────────────┤
│              BasiraUI Core Runtime                │
├──────────────────────────────────────────────────┤
│          Native Webview (No Chromium)             │
│  WebView2 (Win) │ WebKit (macOS) │ GTK (Linux)   │
├──────────────────────────────────────────────────┤
│          Language Binding Layer                    │
│      Python │ JavaScript │ C │ Rust              │
├──────────────────────────────────────────────────┤
│       Platform (Windows / macOS / Linux)          │
└──────────────────────────────────────────────────┘
```

---

## Project Structure

```
BasiraUi/
├── packages/
│   ├── basiraui/                   # Core npm package + .bss themes
│   │   └── themes/                # Built-in .bss theme files
│   ├── basiraui-cli/               # CLI tool (create/dev/build/package)
│   ├── basiraui-runtime/           # Core runtime engine
│   │   └── src/styling/           # .bss parser, loader, merger
│   ├── basiraui-bindings/          # Python, C, Rust SDKs
│   │   ├── python/                # pip package
│   │   ├── rust/                  # Cargo crate
│   │   └── c/                     # C header + shared lib
│   ├── basiraui-packager/          # App packaging pipeline
│   └── basiraui-vscode/            # VS Code extension
├── website/                        # Documentation site
│   └── src/components/basiraui/   # 80+ UI components
├── examples/                       # Example apps
└── refrences/BasiraUI_PRD.md       # Product Requirements Document
```

---

## CLI Reference

```bash
basiraui create <app-name>     # Scaffold a new project
  --lang javascript|python|rust|c
  --template blank|dashboard|file-manager|text-editor

basiraui dev                   # Start dev server with hot reload
basiraui build                 # Build for production
basiraui package               # Package for distribution
  --target windows|macos|linux
  --format exe|msi|dmg|deb|rpm|flatpak|appimage

basiraui add <component>       # Add a component to your project
```

---

## Platform Support

| Platform | Versions | Architecture |
|---|---|---|
| Windows | 10, 11 | x64, ARM64 |
| macOS | 12+ (Monterey) | x64, Apple Silicon |
| Linux | Ubuntu 20.04+, Fedora 36+, Arch | x64, ARM64 |

---

## Features Inspired By

| Source | Features Adopted |
|---|---|
| **Electron** | Multi-window, system tray, auto-updater, IPC bridge, native dialogs |
| **TailwindCSS** | Utility-first CSS approach, design tokens, responsive breakpoints |
| **Flutter** | Rich component library (80+), widget-based architecture |
| **Kotlin Multiplatform** | Multi-language support, shared core with platform-specific bindings |
| **Swift/SwiftUI** | Declarative UI patterns, strong type system integration |
| **Duolingo** | Playful visual design language, bold colors, bouncy animations |

---

## Performance Targets

| Metric | Target |
|---|---|
| Cold startup | < 200ms |
| Idle RAM | < 80MB |
| Frame rate | 60 FPS (120 capable) |
| IPC latency | < 1ms |
| Hello World binary | < 5MB |

---

## Contributing

We welcome contributions! See the [documentation site](website/) for guides on:
- Component development
- Core runtime architecture
- Language binding development
- `.bss` theme development

---

## License

MIT © BasiraUI Contributors
