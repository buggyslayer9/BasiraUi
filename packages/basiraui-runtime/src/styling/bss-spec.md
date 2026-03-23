# Basira Style Sheet (.bss) Format Specification

## Overview

`.bss` files are custom style extension files for BasiraUI applications. They allow developers to define themes, override component styles, and create reusable style packages that can be imported and merged with other `.bss` files.

## File Extension

`.bss` — Basira Style Sheet

## Syntax

### Variables

```bss
@vars {
  --primary: #58CC02;
  --primary-shadow: #46a302;
  --surface: #ffffff;
  --radius: 16px;
  --font: "Nunito", sans-serif;
}
```

### Component Styles

```bss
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
  background: #61E002;
}

Button:active {
  border-bottom-width: 0;
  transform: translateY(4px);
}
```

### Theme Blocks

```bss
@theme "dark" {
  @vars {
    --surface: #131f24;
    --primary: #58CC02;
  }
  
  Card {
    background: #1a2e35;
    border-color: #2a3d44;
  }
}
```

### Imports

```bss
@import "base.bss";
@import "./my-custom-theme.bss";
```

### Animations

```bss
@animation bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-4px); }
}
```

## Merge Rules

1. Later declarations override earlier ones (cascading)
2. `@import` files are processed first, in order
3. Component-specific styles override `@vars` defaults
4. Theme blocks are isolated and activated via `setTheme(name)`

## Usage in Code

### JavaScript
```js
import { loadTheme } from 'basiraui';
await loadTheme('./mytheme.bss');
```

### Python
```python
import basiraui
basiraui.load_theme('./mytheme.bss')
```

### Rust
```rust
use basiraui::theme;
theme::load("./mytheme.bss")?;
```

### C
```c
basiraui_load_theme(app, "./mytheme.bss");
```
