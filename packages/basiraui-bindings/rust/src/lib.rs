//! # BasiraUI Rust SDK
//!
//! A cross-platform desktop UI framework for building native-quality apps
//! using HTML/CSS frontend with Rust backend logic.
//!
//! ## Quick Start
//!
//! ```rust
//! use basiraui::prelude::*;
//!
//! #[tokio::main]
//! async fn main() -> Result<()> {
//!     let app = App::builder("My App")
//!         .window(WindowConfig::default().title("Hello Rust!"))
//!         .theme("./themes/duolingo.bss")
//!         .build()?;
//!
//!     app.ipc().handle("get-data", |_args| {
//!         Ok(serde_json::json!({"message": "Hello from Rust!"}))
//!     });
//!
//!     app.run().await
//! }
//! ```

use std::collections::HashMap;
use std::path::PathBuf;
use std::process::Command;

/// Re-export common types for convenience.
pub mod prelude {
    pub use crate::{App, AppBuilder, WindowConfig, IpcBridge, Result};
}

/// Result type alias for BasiraUI operations.
pub type Result<T> = std::result::Result<T, Box<dyn std::error::Error>>;

/// Window configuration.
#[derive(Debug, Clone)]
pub struct WindowConfig {
    pub title: String,
    pub width: u32,
    pub height: u32,
    pub resizable: bool,
    pub fullscreen: bool,
    pub decorations: bool,
    pub always_on_top: bool,
    pub transparent: bool,
    // Windows
    pub windows_mica: bool,
    pub windows_acrylic: bool,
    // macOS
    pub macos_title_bar_style: Option<String>,
    pub macos_traffic_light_position: Option<(u32, u32)>,
    // Linux
    pub linux_gtk_theme: Option<String>,
}

impl Default for WindowConfig {
    fn default() -> Self {
        Self {
            title: "BasiraUI".to_string(),
            width: 1024,
            height: 768,
            resizable: true,
            fullscreen: false,
            decorations: true,
            always_on_top: false,
            transparent: false,
            windows_mica: false,
            windows_acrylic: false,
            macos_title_bar_style: None,
            macos_traffic_light_position: None,
            linux_gtk_theme: None,
        }
    }
}

impl WindowConfig {
    pub fn title(mut self, title: &str) -> Self {
        self.title = title.to_string();
        self
    }

    pub fn size(mut self, width: u32, height: u32) -> Self {
        self.width = width;
        self.height = height;
        self
    }

    pub fn resizable(mut self, resizable: bool) -> Self {
        self.resizable = resizable;
        self
    }

    pub fn fullscreen(mut self, fullscreen: bool) -> Self {
        self.fullscreen = fullscreen;
        self
    }
    
    pub fn windows_mica(mut self, enabled: bool) -> Self {
        self.windows_mica = enabled;
        self
    }

    pub fn windows_acrylic(mut self, enabled: bool) -> Self {
        self.windows_acrylic = enabled;
        self
    }

    pub fn macos_title_bar_style(mut self, style: &str) -> Self {
        self.macos_title_bar_style = Some(style.to_string());
        self
    }

    pub fn linux_gtk_theme(mut self, theme: &str) -> Self {
        self.linux_gtk_theme = Some(theme.to_string());
        self
    }
}

/// IPC Bridge for Rust ↔ Frontend communication.
pub struct IpcBridge {
    handlers: HashMap<String, Box<dyn Fn(Vec<serde_json::Value>) -> Result<serde_json::Value> + Send + Sync>>,
}

impl IpcBridge {
    pub fn new() -> Self {
        Self {
            handlers: HashMap::new(),
        }
    }

    /// Register an IPC handler for a channel.
    pub fn handle<F>(&mut self, channel: &str, handler: F)
    where
        F: Fn(Vec<serde_json::Value>) -> Result<serde_json::Value> + Send + Sync + 'static,
    {
        self.handlers.insert(channel.to_string(), Box::new(handler));
    }

    /// Remove a handler.
    pub fn remove_handler(&mut self, channel: &str) {
        self.handlers.remove(channel);
    }
}

/// Application builder.
pub struct AppBuilder {
    name: String,
    window: WindowConfig,
    entry: String,
    theme: Option<String>,
    debug: bool,
}

impl AppBuilder {
    pub fn window(mut self, config: WindowConfig) -> Self {
        self.window = config;
        self
    }

    pub fn entry(mut self, path: &str) -> Self {
        self.entry = path.to_string();
        self
    }

    pub fn theme(mut self, path: &str) -> Self {
        self.theme = Some(path.to_string());
        self
    }

    pub fn debug(mut self, debug: bool) -> Self {
        self.debug = debug;
        self
    }

    pub fn build(self) -> Result<App> {
        Ok(App {
            name: self.name,
            window: self.window,
            entry: self.entry,
            theme: self.theme,
            debug: self.debug,
            ipc: IpcBridge::new(),
        })
    }
}

/// Main BasiraUI Application.
pub struct App {
    name: String,
    window: WindowConfig,
    entry: String,
    theme: Option<String>,
    debug: bool,
    ipc: IpcBridge,
}

impl App {
    /// Create a new App builder.
    pub fn builder(name: &str) -> AppBuilder {
        AppBuilder {
            name: name.to_string(),
            window: WindowConfig::default(),
            entry: "./dist/index.html".to_string(),
            theme: None,
            debug: false,
        }
    }

    /// Get a mutable reference to the IPC bridge.
    pub fn ipc(&mut self) -> &mut IpcBridge {
        &mut self.ipc
    }

    /// Run the application.
    ///
    /// This spawns the BasiraUI runtime (Node.js + native webview)
    /// and connects the Rust backend via IPC.
    pub async fn run(self) -> Result<()> {
        println!("[basiraui] Starting app: {}", self.name);
        println!("[basiraui] Entry: {}", self.entry);

        if let Some(ref theme) = self.theme {
            println!("[basiraui] Theme: {}", theme);
        }

        // Spawn the Node.js runtime
        let mut cmd = Command::new("node");
        cmd.arg("node_modules/basiraui-runtime/src/index.js")
            .arg("--app-name").arg(&self.name)
            .arg("--entry").arg(&self.entry)
            .arg("--ipc-transport").arg("websocket")
            .arg("--width").arg(self.window.width.to_string())
            .arg("--height").arg(self.window.height.to_string())
            .arg("--windows-mica").arg(self.window.windows_mica.to_string())
            .arg("--windows-acrylic").arg(self.window.windows_acrylic.to_string());

        if let Some(ref style) = self.window.macos_title_bar_style {
            cmd.arg("--macos-title-bar-style").arg(style);
        }
        if let Some(ref theme) = self.window.linux_gtk_theme {
            cmd.arg("--linux-gtk-theme").arg(theme);
        }

        if let Some(ref theme) = self.theme {
            cmd.arg("--theme").arg(theme);
        }

        if self.debug {
            cmd.arg("--debug");
        }

        let status = cmd.status()?;

        if !status.success() {
            return Err("Runtime exited with error".into());
        }

        Ok(())
    }
}

/// Load a .bss theme file.
pub fn load_theme(path: &str) -> Result<()> {
    println!("[basiraui] Loading theme: {}", path);
    Ok(())
}
