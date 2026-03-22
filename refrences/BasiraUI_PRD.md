# BasiraUI — Product Requirements Document (PRD)

> **بصيرة** — Vision/Insight  
> *A fast, cross-platform desktop UI framework for Python, JavaScript, C, and Rust*

---

## Table of Contents

1. [Executive Summary](#1-executive-summary)
2. [Problem Statement](#2-problem-statement)
3. [Vision & Goals](#3-vision--goals)
4. [Target Audience](#4-target-audience)
5. [Core Architecture](#5-core-architecture)
6. [Language Support](#6-language-support)
7. [Rendering Engine](#7-rendering-engine)
8. [Frontend System — React + TailwindCSS](#8-frontend-system--react--tailwindcss)
9. [Backend System — Node.js](#9-backend-system--nodejs)
10. [Component Library](#10-component-library)
11. [Styling System](#11-styling-system)
12. [Built-in Libraries & Ecosystem](#12-built-in-libraries--ecosystem)
13. [Packaging & Distribution](#13-packaging--distribution)
14. [Performance Requirements](#14-performance-requirements)
15. [Documentation & Learning Resources](#15-documentation--learning-resources)
16. [Developer Experience (DX)](#16-developer-experience-dx)
17. [Platform Support](#17-platform-support)
18. [Security](#18-security)
19. [Versioning & Release Strategy](#19-versioning--release-strategy)
20. [Success Metrics](#20-success-metrics)
21. [Out of Scope](#21-out-of-scope)
22. [Glossary](#22-glossary)

---

## 1. Executive Summary

**BasiraUI** is an open-source, cross-platform desktop application framework that enables developers to build native-quality desktop apps using React (frontend), Node.js (backend), and TailwindCSS (styling) — while supporting four host languages: **Python, JavaScript, C, and Rust**.

Unlike Electron or similar frameworks, BasiraUI does **not** bundle Chromium. Instead it uses a hybrid rendering approach combining **native OS rendering** (Win32/Cocoa/GTK) and a **custom GPU renderer** (Skia/WebGPU-based) to deliver apps that are blazing fast, extremely small in binary size, and feel genuinely native on every platform.

BasiraUI ships with a rich, Flutter-inspired **component library**, a TailwindCSS-compatible **styling engine**, a curated ecosystem of **built-in libraries**, and a comprehensive **documentation portal** covering every feature in all four supported languages.

---

## 2. Problem Statement

### Current Pain Points

Existing desktop frameworks suffer from at least one of the following critical issues:

| Framework | Problem |
|---|---|
| Electron | Ships full Chromium (~150MB), high RAM usage, slow startup |
| Tauri | Relies on OS WebView (inconsistent rendering across platforms) |
| Flutter Desktop | Dart only, no JS/Python/C ecosystem integration |
| Qt | Complex licensing, steep learning curve, C++ primary |
| wxWidgets | Outdated API design, poor modern tooling integration |

### The Gap

There is no framework that simultaneously offers:
- Multi-language support (Python + JS + C + Rust)
- Non-Chromium rendering with pixel-perfect consistency
- React-based UI with a rich pre-built component library
- Small binary output and native performance
- A beginner-friendly learning curve with world-class documentation

BasiraUI is built to fill this gap.

---

## 3. Vision & Goals

### Vision Statement

> *"Give every developer — regardless of their primary language — the power to build beautiful, fast, and small desktop applications with a single unified framework."*

### Primary Goals

- **G1 — Performance**: Apps must start in under 200ms and use less than 80MB RAM at idle.
- **G2 — Size**: Packaged app binaries must be under 15MB for a Hello World app and under 50MB for a full-featured app.
- **G3 — Universality**: Full feature parity across Python, JavaScript, C, and Rust.
- **G4 — Ease of Use**: A developer with React knowledge should ship their first app within 30 minutes of installing BasiraUI.
- **G5 — Consistency**: UI renders identically across Windows, macOS, and Linux.
- **G6 — Richness**: Ship 80+ production-ready components out of the box.
- **G7 — Docs-first**: Every API, component, and concept is fully documented with examples in all four languages.

---

## 4. Target Audience

### 4.1 Individual Developers & Hobbyists
- Building personal tools, utilities, and side projects
- Want fast setup, good defaults, minimal configuration
- May be new to desktop development

### 4.2 Startups & Small Teams
- Need to ship cross-platform desktop apps quickly
- Prioritize developer velocity and maintainability
- May use Python (ML/AI tools), JS (web-native teams), or Rust (systems teams)

### 4.3 Enterprise & Large Organizations
- Building internal tooling, dashboards, or enterprise desktop software
- Require stability, long-term support, security guarantees
- Need to integrate with existing codebases in C, Python, or Rust

### 4.4 Technical Skill Levels
- **Beginner**: Can use BasiraUI via CLI scaffolding and pre-built components
- **Intermediate**: Can customize components, build layouts, write backend logic
- **Advanced**: Can extend the renderer, write native plugins, and contribute to core

---

## 5. Core Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        BasiraUI App                         │
├───────────────────────────┬─────────────────────────────────┤
│     Frontend Layer        │        Backend Layer            │
│  React + TailwindCSS      │   Node.js (any library)         │
│  BasiraUI Component Lib   │   IPC Bridge                    │
├───────────────────────────┴─────────────────────────────────┤
│                    BasiraUI Core Runtime                     │
├──────────────────────────────────────────────────────────────┤
│              Hybrid Rendering Engine                         │
│   Native OS Layer (Win32 / Cocoa / GTK)                     │
│   + Custom GPU Renderer (Skia / WebGPU)                     │
├──────────────────────────────────────────────────────────────┤
│            Language Binding Layer                            │
│       Python │ JavaScript │ C │ Rust                        │
├──────────────────────────────────────────────────────────────┤
│         Platform (Windows / macOS / Linux)                   │
└──────────────────────────────────────────────────────────────┘
```

### Key Architectural Decisions

- **No Chromium**: The rendering engine is BasiraUI's own, combining native OS controls and a GPU-accelerated custom renderer.
- **IPC (Inter-Process Communication) Bridge**: Frontend (React) communicates with backend (Node.js) via a lightweight, type-safe IPC bridge.
- **Language Bindings**: Each supported language gets a first-class SDK that wraps the BasiraUI Core Runtime.
- **Single Binary Output**: The packager compiles the entire app — frontend, backend, runtime — into a single executable.

---

## 6. Language Support

BasiraUI provides a **first-class SDK** for each of the following languages. "First-class" means: full API coverage, dedicated documentation, CLI support, and official package registry integration.

### 6.1 JavaScript / TypeScript
- Primary language for BasiraUI development
- npm package: `basiraui`
- Full TypeScript types included
- Works with Node.js v18+
- Supports CommonJS and ESM

### 6.2 Python
- pip package: `basiraui`
- Supports Python 3.10+
- Pythonic API design (snake_case, decorators for event handlers)
- Integrates naturally with PyPI ecosystem (NumPy, pandas, etc.)
- Ideal for ML/AI desktop tools

### 6.3 C
- Provided as a shared/static library with a C header (`basiraui.h`)
- Manual memory management with clear ownership rules
- Compatible with C99 and later
- pkg-config support for easy linking

### 6.4 Rust
- crates.io package: `basiraui`
- Idiomatic Rust API (traits, Result types, async/await)
- Zero unsafe code required in user-facing API
- Cargo integration for building and packaging

### 6.5 Language Feature Matrix

| Feature | JavaScript | Python | C | Rust |
|---|---|---|---|---|
| Component rendering | ✅ | ✅ | ✅ | ✅ |
| IPC Bridge | ✅ | ✅ | ✅ | ✅ |
| File system access | ✅ | ✅ | ✅ | ✅ |
| Native OS dialogs | ✅ | ✅ | ✅ | ✅ |
| System tray | ✅ | ✅ | ✅ | ✅ |
| Multi-window | ✅ | ✅ | ✅ | ✅ |
| Auto-updater | ✅ | ✅ | ✅ | ✅ |
| Plugin API | ✅ | ✅ | ✅ | ✅ |
| TypeScript types | ✅ | via stub | ❌ | ❌ |

---

## 7. Rendering Engine

BasiraUI uses a **hybrid rendering approach** to avoid the bloat of Chromium while maintaining pixel-perfect cross-platform consistency.

### 7.1 Native OS Rendering Layer

Used for OS-native controls and integration:

- **Windows**: Win32 API + Direct2D
- **macOS**: Cocoa + Core Graphics + Metal
- **Linux**: GTK4 + Cairo / Vulkan

This layer handles: window management, native menus, system dialogs, OS accessibility APIs, taskbar/tray integration.

### 7.2 Custom GPU Renderer (Skia/WebGPU)

Used for rendering BasiraUI's own component library:

- Based on **Skia** (the graphics engine used by Chrome, Flutter, and Android) for 2D rendering
- Uses **WebGPU** as the GPU abstraction layer for hardware-accelerated drawing
- Handles: custom components, animations, shadows, gradients, custom fonts, vector graphics

### 7.3 Rendering Philosophy

- Native OS controls are used where they provide the best integration (e.g., window chrome, file dialogs)
- BasiraUI components are rendered via the GPU renderer for consistency and speed
- Developers can choose either approach per-component via a render mode API

### 7.4 Font Rendering

- Bundled with **Noto Sans** and **Inter** as default fonts
- Custom font loading supported via `basiraui.font.load()`
- Sub-pixel rendering on all platforms

---

## 8. Frontend System — React + TailwindCSS

### 8.1 React Integration

BasiraUI's frontend is built entirely in **React 18+**:

- JSX/TSX supported out of the box
- React hooks fully supported
- React DevTools integration
- Concurrent Mode supported
- Fast Refresh for instant hot-reload during development

### 8.2 TailwindCSS Integration

Styling is done via **TailwindCSS v3+**:

- Full utility class support
- `tailwind.config.js` customization supported
- BasiraUI component tokens exposed as Tailwind CSS variables
- Dark mode support via `dark:` variant
- Custom BasiraUI Tailwind plugin ships with the framework

### 8.3 State Management

BasiraUI is state-management agnostic. Officially supported and tested integrations:

- React built-in state (useState, useReducer, Context)
- Zustand
- Jotai
- Redux Toolkit

### 8.4 Routing

Built-in lightweight router for multi-page/multi-view apps:

```jsx
import { Router, Route } from 'basiraui/router';

<Router>
  <Route path="/" component={Home} />
  <Route path="/settings" component={Settings} />
</Router>
```

---

## 9. Backend System — Node.js

### 9.1 Overview

The backend runs in a **Node.js process** (v18 LTS+) that is bundled alongside the app. Developers can use **any Node.js library** available on npm.

### 9.2 IPC Bridge

Communication between frontend (React) and backend (Node.js) happens via BasiraUI's **type-safe IPC Bridge**:

```js
// Backend (Node.js)
basiraui.ipc.handle('read-file', async (path) => {
  return fs.readFileSync(path, 'utf-8');
});

// Frontend (React)
const content = await basiraui.invoke('read-file', '/path/to/file');
```

Features of the IPC Bridge:
- Async/await support
- Automatic type inference (TypeScript)
- Streaming support for large data
- Built-in error serialization

### 9.3 Officially Supported Node.js Libraries

The following libraries are tested and officially supported in BasiraUI apps:

| Category | Library |
|---|---|
| HTTP client | axios, node-fetch |
| Database | better-sqlite3, pg, mysql2 |
| File system | fs-extra, chokidar |
| Encryption | node-forge, bcrypt |
| System info | systeminformation |
| Notifications | node-notifier |
| Scheduling | node-cron |
| Logging | winston, pino |

Developers may use any other npm package — these are simply the officially tested ones.

---

## 10. Component Library

BasiraUI ships with **80+ production-ready components** organized into categories. Inspired by Flutter widgets and React component libraries (like shadcn/ui and MUI).

### 10.1 Layout Components

| Component | Description |
|---|---|
| `<Box>` | Generic container with layout props |
| `<Flex>` | Flexbox container |
| `<Grid>` | CSS grid container |
| `<Stack>` | Vertical/horizontal stack layout |
| `<Divider>` | Visual separator |
| `<Spacer>` | Flexible spacing element |
| `<ScrollArea>` | Scrollable container with custom scrollbar |
| `<AspectRatio>` | Maintains aspect ratio of children |
| `<Center>` | Centers content horizontally and vertically |
| `<Container>` | Responsive max-width wrapper |

### 10.2 Typography

| Component | Description |
|---|---|
| `<Text>` | Inline or block text |
| `<Heading>` | H1–H6 headings |
| `<Code>` | Inline code span |
| `<Kbd>` | Keyboard shortcut display |
| `<Blockquote>` | Styled quotation block |
| `<Mark>` | Highlighted text |

### 10.3 Form & Input Components

| Component | Description |
|---|---|
| `<Button>` | Primary, secondary, ghost, destructive variants |
| `<IconButton>` | Button with icon only |
| `<Input>` | Text input field |
| `<Textarea>` | Multi-line text input |
| `<Select>` | Dropdown select |
| `<MultiSelect>` | Multiple selection dropdown |
| `<Checkbox>` | Single checkbox |
| `<CheckboxGroup>` | Group of checkboxes |
| `<Radio>` | Single radio button |
| `<RadioGroup>` | Group of radio buttons |
| `<Switch>` | Toggle switch |
| `<Slider>` | Range slider |
| `<RangeSlider>` | Dual-handle range slider |
| `<NumberInput>` | Input with increment/decrement |
| `<PinInput>` | PIN/OTP input |
| `<FileInput>` | File picker input |
| `<ColorPicker>` | HSL/HEX color picker |
| `<DatePicker>` | Calendar-based date picker |
| `<TimePicker>` | Time picker input |
| `<Form>` | Form wrapper with validation |
| `<FormField>` | Label + input + error layout |

### 10.4 Navigation Components

| Component | Description |
|---|---|
| `<Tabs>` | Tabbed navigation |
| `<Breadcrumb>` | Path-based breadcrumb nav |
| `<Pagination>` | Page navigation |
| `<Sidebar>` | Collapsible side navigation |
| `<Navbar>` | Top navigation bar |
| `<Menu>` | Dropdown menu |
| `<ContextMenu>` | Right-click context menu |
| `<CommandPalette>` | Keyboard-driven command palette |
| `<Steps>` | Step-by-step progress navigation |

### 10.5 Data Display

| Component | Description |
|---|---|
| `<Table>` | Data table with sorting/filtering |
| `<DataGrid>` | Advanced spreadsheet-style grid |
| `<List>` | Ordered/unordered list |
| `<Card>` | Content card with header/body/footer |
| `<Badge>` | Small status indicator |
| `<Tag>` | Dismissible label/chip |
| `<Avatar>` | User avatar (image or initials) |
| `<AvatarGroup>` | Stacked avatar group |
| `<Stat>` | Metric stat display |
| `<Timeline>` | Chronological event list |
| `<Tree>` | Hierarchical tree view |
| `<Calendar>` | Month/week/day calendar view |
| `<KanbanBoard>` | Drag-and-drop kanban board |

### 10.6 Feedback & Overlays

| Component | Description |
|---|---|
| `<Modal>` | Dialog/modal window |
| `<Drawer>` | Slide-in panel |
| `<Popover>` | Floating popover |
| `<Tooltip>` | Hover tooltip |
| `<Toast>` | Notification toast |
| `<Alert>` | Inline alert message |
| `<Progress>` | Linear progress bar |
| `<CircularProgress>` | Circular progress indicator |
| `<Skeleton>` | Loading skeleton placeholder |
| `<Spinner>` | Loading spinner |
| `<ConfirmDialog>` | Confirmation dialog |

### 10.7 Charts & Visualization

| Component | Description |
|---|---|
| `<LineChart>` | Line chart |
| `<BarChart>` | Vertical/horizontal bar chart |
| `<PieChart>` | Pie and donut chart |
| `<AreaChart>` | Filled area chart |
| `<ScatterPlot>` | Scatter plot |
| `<Sparkline>` | Compact inline chart |
| `<Heatmap>` | Grid-based heatmap |

### 10.8 Media & Rich Content

| Component | Description |
|---|---|
| `<Image>` | Optimized image with lazy loading |
| `<Video>` | Video player |
| `<AudioPlayer>` | Audio playback widget |
| `<Icon>` | SVG icon (1000+ built-in icons) |
| `<RichTextEditor>` | WYSIWYG text editor |
| `<CodeEditor>` | Syntax-highlighted code editor |
| `<Markdown>` | Markdown renderer |
| `<PDF Viewer>` | Embedded PDF viewer |

### 10.9 Windows & System Components

| Component | Description |
|---|---|
| `<TitleBar>` | Custom app title bar |
| `<WindowControls>` | Min/max/close buttons |
| `<SystemTray>` | System tray icon + menu |
| `<NativeDialog>` | OS-native file/folder dialogs |
| `<Notification>` | OS-level desktop notification |
| `<MenuBar>` | Native app menu bar |
| `<Splitter>` | Resizable pane divider |

---

## 11. Styling System

### 11.1 TailwindCSS as Primary Styling

All BasiraUI components accept Tailwind utility classes via the `className` prop:

```jsx
<Button className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl px-6">
  Click Me
</Button>
```

### 11.2 Design Tokens

BasiraUI ships a default design token system exposed as CSS variables and Tailwind config extensions:

```css
--basira-color-primary: #5b21b6;
--basira-color-surface: #ffffff;
--basira-radius-md: 8px;
--basira-shadow-md: 0 4px 12px rgba(0,0,0,0.12);
```

Tokens are fully customizable via `basiraui.config.ts`.

### 11.3 Theming

- Built-in **light** and **dark** themes
- Custom theme creation via `createTheme()`
- Runtime theme switching
- Per-component theme override support
- CSS-in-JS via `styled()` utility (optional)

### 11.4 Animations

- Built-in animation primitives: `<Fade>`, `<Slide>`, `<Scale>`, `<Collapse>`
- CSS transitions on all interactive components
- Framer Motion integration (optional)
- Reduced motion support via `prefers-reduced-motion`

### 11.5 Responsive Utilities

Although desktop-primary, BasiraUI supports responsive window-size utilities:

```jsx
<Box className="w-full md:w-1/2 lg:w-1/3">...</Box>
```

Breakpoints are based on window width, not screen width.

---

## 12. Built-in Libraries & Ecosystem

BasiraUI includes a curated set of built-in libraries available without additional installation:

### 12.1 Core Built-ins

| Library | Purpose |
|---|---|
| `basiraui/fs` | File system operations (read, write, watch) |
| `basiraui/path` | Cross-platform path utilities |
| `basiraui/os` | OS info, env variables, shell execution |
| `basiraui/window` | Window management (size, position, focus) |
| `basiraui/dialog` | Native open/save/message dialogs |
| `basiraui/clipboard` | Read/write clipboard |
| `basiraui/shell` | Open URLs, files, apps in OS default handler |
| `basiraui/notification` | OS desktop notifications |
| `basiraui/tray` | System tray icon and menu |
| `basiraui/updater` | Auto-update logic |
| `basiraui/store` | Persistent local key-value storage |
| `basiraui/http` | HTTP client (built on node-fetch) |
| `basiraui/crypto` | Hashing, encryption utilities |
| `basiraui/log` | Structured logging to file + console |
| `basiraui/process` | App lifecycle, exit, restart |
| `basiraui/screen` | Screen info, multi-monitor support |
| `basiraui/hotkey` | Global keyboard shortcut registration |
| `basiraui/drag` | Drag-and-drop file handling |

### 12.2 Optional Add-on Libraries (official)

| Library | Purpose |
|---|---|
| `@basiraui/sqlite` | SQLite integration |
| `@basiraui/pdf` | PDF generation and reading |
| `@basiraui/charts` | Extended chart components |
| `@basiraui/maps` | Offline/online map widget |
| `@basiraui/ai` | LLM integration helpers |
| `@basiraui/camera` | Webcam/camera access |
| `@basiraui/serial` | Serial port communication |
| `@basiraui/printer` | Print support |

---

## 13. Packaging & Distribution

### 13.1 Supported Output Formats

| Platform | Output Formats |
|---|---|
| Windows | `.exe` (installer), `.exe` (portable), `.msi` |
| macOS | `.app` bundle, `.dmg` |
| Linux | `.deb`, `.rpm`, `.flatpak`, `.AppImage` |

### 13.2 Build CLI

```bash
# Development
basiraui dev

# Production build
basiraui build

# Package for specific platform
basiraui package --target windows
basiraui package --target macos
basiraui package --target linux --format deb
basiraui package --target linux --format rpm
basiraui package --target linux --format flatpak
basiraui package --all
```

### 13.3 Binary Size Targets

| App Type | Target Binary Size |
|---|---|
| Hello World | < 5MB |
| Simple utility app | < 15MB |
| Full-featured app | < 50MB |
| App with SQLite + PDF | < 70MB |

Size is achieved through:
- Tree-shaking unused components and libraries
- Ahead-of-time (AOT) compilation of React components
- LTO (Link Time Optimization) for C/Rust backends
- Compressed asset bundling

### 13.4 Code Signing

- Windows: Supports Authenticode signing
- macOS: Supports Apple Developer ID + Notarization
- Linux: GPG signing for `.deb` and `.rpm` packages

### 13.5 Auto-Updater

Built-in auto-updater supports:

- Self-hosted update server
- GitHub Releases as update source
- Differential/delta updates
- Silent or user-prompted update modes
- Rollback support

---

## 14. Performance Requirements

| Metric | Target |
|---|---|
| Cold startup time | < 200ms |
| Warm startup time | < 80ms |
| Idle RAM usage | < 80MB |
| Frame rate (animations) | 60 FPS minimum, 120 FPS capable |
| IPC round-trip latency | < 1ms |
| Time to interactive | < 300ms |
| Binary size (Hello World) | < 5MB |
| Hot reload time (dev) | < 100ms |

### Performance Strategy

- **No JIT warm-up penalty**: The React frontend is compiled ahead-of-time
- **GPU acceleration**: All rendering goes through GPU, no software rasterization fallback
- **Lazy component loading**: Components not on screen are not rendered
- **IPC optimization**: IPC bridge uses shared memory for large payloads
- **Worker threads**: CPU-heavy backend tasks run in worker threads automatically

---

## 15. Documentation & Learning Resources

### 15.1 Documentation Portal

BasiraUI ships with a dedicated documentation website (`docs.basiraui.dev`) with:

- **Getting Started** guides for each language
- **API Reference** for every function, component, and module
- **Component Docs** with live interactive playground
- **Tutorials** (step-by-step project walkthroughs)
- **Migration Guides** (from Electron, Tauri, Qt)
- **Changelog** and **Upgrade Guides**
- **Community Examples** gallery

### 15.2 Documentation Sections

| Section | Content |
|---|---|
| Installation | Setup for JS, Python, C, Rust |
| Quick Start | "Hello World" in 5 minutes |
| Core Concepts | Architecture, IPC, rendering |
| Components | All 80+ components with props, examples, Tailwind usage |
| Styling | TailwindCSS guide, theming, design tokens, animations |
| Backend | Node.js backend, IPC bridge, built-in libraries |
| Packaging | Building and distributing apps |
| Tutorials | File manager, markdown editor, dashboard, system monitor |
| Language Guides | Deep dives per language (Python/JS/C/Rust) |
| API Reference | Complete API reference, auto-generated |
| Plugin Development | How to write BasiraUI plugins |
| Contributing | How to contribute to BasiraUI core |

### 15.3 Tutorials (Planned)

1. Building a File Manager in Python
2. Building a Markdown Editor in JavaScript
3. Building a System Monitor in Rust
4. Building a Database GUI in C
5. Building a Dashboard App with Charts
6. Multi-window Application Architecture
7. Auto-update a BasiraUI App
8. Integrating an LLM into a Desktop App
9. Building a Video Player
10. Packaging and Publishing your App

### 15.4 Video Content

- Official YouTube channel with video tutorials
- "BasiraUI in 100 Seconds" intro video
- Language-specific getting started screencasts

### 15.5 Code Examples Repository

A public GitHub repository (`basiraui/examples`) containing 50+ example apps in all four languages.

---

## 16. Developer Experience (DX)

### 16.1 CLI Tool (`basiraui-cli`)

```bash
# Create new project
basiraui create my-app --lang python
basiraui create my-app --lang javascript
basiraui create my-app --lang rust
basiraui create my-app --lang c

# Add a component
basiraui add DataGrid

# Add a library
basiraui add @basiraui/sqlite

# Dev server with hot reload
basiraui dev

# Build + package
basiraui build
basiraui package
```

### 16.2 Project Templates

| Template | Description |
|---|---|
| `blank` | Minimal empty app |
| `dashboard` | Admin dashboard with sidebar and charts |
| `file-manager` | File browser app |
| `text-editor` | Text/markdown editor |
| `database-viewer` | SQLite database browser |
| `system-monitor` | CPU/RAM/disk monitor |
| `media-player` | Audio/video player |

### 16.3 Hot Reload

- Frontend changes reflect instantly (< 100ms) without app restart
- Backend changes trigger fast reload of the Node.js process only
- State preservation during hot reload (optional)

### 16.4 DevTools

- Built-in BasiraUI DevTools panel (in dev mode)
- Component inspector (like React DevTools)
- IPC message logger
- Performance profiler
- Memory usage monitor
- Window layout visualizer

### 16.5 VS Code Extension

Official VS Code extension `basiraui.vscode-basiraui` providing:

- Component auto-completion
- Tailwind class suggestions for BasiraUI tokens
- IPC channel auto-complete
- Snippet library
- Integrated BasiraUI DevTools panel

---

## 17. Platform Support

### 17.1 Target Platforms

| Platform | Versions | Architecture |
|---|---|---|
| Windows | 10, 11 | x64, ARM64 |
| macOS | 12 (Monterey) and later | x64, Apple Silicon (M1/M2/M3) |
| Linux | Ubuntu 20.04+, Fedora 36+, Arch, Debian 11+ | x64, ARM64 |

### 17.2 Linux Package Formats

| Format | Use Case |
|---|---|
| `.deb` | Debian, Ubuntu, Mint |
| `.rpm` | Fedora, RHEL, openSUSE |
| `.flatpak` | Universal Linux, Flathub distribution |
| `.AppImage` | Portable, no install required |

### 17.3 Accessibility

- Full keyboard navigation support
- Screen reader compatibility (NVDA/JAWS on Windows, VoiceOver on macOS, Orca on Linux)
- ARIA roles on all components
- High-contrast mode support
- Configurable focus ring styles

---

## 18. Security

### 18.1 Principles

- **Least privilege**: Apps request only the OS permissions they explicitly declare
- **Capability-based permissions**: Filesystem, network, shell access are opt-in via a permissions manifest
- **No remote code execution**: No dynamic code loading from the network by default
- **IPC validation**: All IPC messages are schema-validated to prevent injection

### 18.2 Permissions Manifest

Declared in `basiraui.config.ts`:

```ts
permissions: {
  filesystem: { read: ['$DOCUMENTS'], write: ['$DOCUMENTS'] },
  network: { allow: ['api.myapp.com'] },
  shell: false,
  notification: true,
}
```

### 18.3 Content Security

- No eval() in frontend by default
- Strict CSP enforced in dev and prod
- XSS protection in all text-rendering components

---

## 19. Versioning & Release Strategy

### 19.1 Versioning

BasiraUI follows **Semantic Versioning (SemVer)**:

- `MAJOR.MINOR.PATCH` (e.g., `1.2.3`)
- Breaking changes only in major versions
- New features in minor versions
- Bug fixes in patch versions

### 19.2 Release Cadence

| Release Type | Frequency |
|---|---|
| Patch | As needed (bug fixes) |
| Minor | Every 6 weeks |
| Major | Every 12–18 months |
| LTS Release | Every major version |

### 19.3 Long-Term Support (LTS)

- Each major version receives LTS status for 24 months after release
- LTS versions receive security fixes and critical bug fixes only
- Enterprise users are encouraged to pin to LTS releases

---

## 20. Success Metrics

| Metric | 6-Month Target | 12-Month Target |
|---|---|---|
| GitHub Stars | 5,000 | 20,000 |
| npm weekly downloads | 10,000 | 100,000 |
| pip weekly downloads | 5,000 | 30,000 |
| Community Discord members | 2,000 | 10,000 |
| Documented components | 80 | 100+ |
| Example apps in repo | 20 | 50+ |
| Supported languages | 4 | 4 (stable) |
| Open issues resolved/week | 10 | 30 |
| Docs pages | 150 | 300+ |

---

## 21. Out of Scope

The following are explicitly **not** in scope for BasiraUI v1:

- **Mobile support** (iOS, Android) — may be considered for v2
- **Web/browser deployment** — BasiraUI is desktop-only
- **Go or Java language bindings** — may be community-contributed
- **Built-in cloud sync** — left to developers via third-party libraries
- **App store submission automation** — CLI packaging only; store submission is manual
- **3D rendering** — no built-in 3D engine; developers may integrate Three.js or Bevy

---

## 22. Glossary

| Term | Definition |
|---|---|
| **BasiraUI** | The framework itself — بصيرة means Vision/Insight in Arabic |
| **IPC Bridge** | Inter-Process Communication channel between React frontend and Node.js backend |
| **Language Binding** | The SDK that wraps BasiraUI Core for a specific language (Python, C, Rust, JS) |
| **GPU Renderer** | The Skia/WebGPU-based rendering engine for BasiraUI components |
| **Native OS Layer** | OS-provided rendering APIs (Win32, Cocoa, GTK) used for window management |
| **Design Token** | Named CSS variable representing a design value (color, spacing, radius, etc.) |
| **Capability** | An OS permission that an app must explicitly declare (e.g., filesystem read) |
| **LTS** | Long-Term Support — a version guaranteed to receive fixes for an extended period |
| **AOT** | Ahead-of-Time compilation — compiling React at build time for faster startup |
| **Flatpak** | A Linux packaging format that bundles apps with their dependencies in a sandbox |
| **AppImage** | A portable Linux app format requiring no installation |

---

*Document Version: 1.0.0*  
*Status: Draft*  
*Last Updated: 2026*  
*Author: BasiraUI Core Team*
