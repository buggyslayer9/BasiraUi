//! # BasiraUI Rust SDK
//!
//! Idiomatic Rust bindings for the BasiraUI runtime.
//!
//! ```rust
//! use basiraui::prelude::*;
//!
//! #[tokio::main]
//! async fn main() -> Result<(), BasiraError> {
//!     let app = App::builder("My App")
//!         .window(WindowConfig::default().title("Hello Rust!"))
//!         .build()?;
//!
//!     app.run().await
//! }
//! ```

use std::collections::HashMap;
use std::future::Future;
use std::pin::Pin;

// ── Error Type ──────────────────────────────────────────────────────────────

#[derive(Debug, thiserror::Error)]
pub enum BasiraError {
    #[error("Initialization failed: {0}")]
    Init(String),
    #[error("Window error: {0}")]
    Window(String),
    #[error("IPC error: {0}")]
    Ipc(String),
    #[error("Renderer error: {0}")]
    Renderer(String),
    #[error("File system error: {0}")]
    Fs(#[from] std::io::Error),
    #[error("Permission denied: {0}")]
    Permission(String),
    #[error("Timeout")]
    Timeout,
}

pub type Result<T> = std::result::Result<T, BasiraError>;

// ── Window Config ───────────────────────────────────────────────────────────

#[derive(Debug, Clone)]
pub struct WindowConfig {
    pub title: String,
    pub width: u32,
    pub height: u32,
    pub min_width: u32,
    pub min_height: u32,
    pub resizable: bool,
    pub fullscreen: bool,
    pub always_on_top: bool,
    pub decorations: bool,
    pub transparent: bool,
}

impl Default for WindowConfig {
    fn default() -> Self {
        Self {
            title: "BasiraUI App".into(),
            width: 1024,
            height: 768,
            min_width: 200,
            min_height: 200,
            resizable: true,
            fullscreen: false,
            always_on_top: false,
            decorations: true,
            transparent: false,
        }
    }
}

impl WindowConfig {
    pub fn title(mut self, title: &str) -> Self {
        self.title = title.into();
        self
    }

    pub fn size(mut self, w: u32, h: u32) -> Self {
        self.width = w;
        self.height = h;
        self
    }
}

// ── Window Handle ───────────────────────────────────────────────────────────

pub struct Window {
    id: String,
    config: WindowConfig,
}

impl Window {
    pub fn id(&self) -> &str { &self.id }
    pub async fn set_title(&self, _title: &str) -> Result<()> { todo!("Requires native runtime") }
    pub async fn set_size(&self, _w: u32, _h: u32) -> Result<()> { todo!("Requires native runtime") }
    pub async fn get_size(&self) -> Result<(u32, u32)> { Ok((self.config.width, self.config.height)) }
    pub async fn minimize(&self) -> Result<()> { todo!("Requires native runtime") }
    pub async fn maximize(&self) -> Result<()> { todo!("Requires native runtime") }
    pub async fn close(&self) -> Result<()> { todo!("Requires native runtime") }
}

// ── IPC Bridge ──────────────────────────────────────────────────────────────

type IpcHandler = Box<dyn Fn(Vec<serde_json::Value>) -> Pin<Box<dyn Future<Output = serde_json::Value> + Send>> + Send + Sync>;

pub struct IpcBridge {
    handlers: HashMap<String, IpcHandler>,
}

impl IpcBridge {
    pub fn new() -> Self {
        Self { handlers: HashMap::new() }
    }

    /// Register an IPC handler.
    pub fn handle<F, Fut>(&mut self, channel: &str, handler: F)
    where
        F: Fn(Vec<serde_json::Value>) -> Fut + Send + Sync + 'static,
        Fut: Future<Output = serde_json::Value> + Send + 'static,
    {
        self.handlers.insert(
            channel.to_string(),
            Box::new(move |args| Box::pin(handler(args))),
        );
    }

    /// Invoke a backend handler.
    pub async fn invoke(&self, channel: &str, args: Vec<serde_json::Value>) -> Result<serde_json::Value> {
        if let Some(handler) = self.handlers.get(channel) {
            Ok(handler(args).await)
        } else {
            Err(BasiraError::Ipc(format!("No handler for channel '{}'", channel)))
        }
    }
}

// ── App ─────────────────────────────────────────────────────────────────────

pub struct AppBuilder {
    name: String,
    window_config: WindowConfig,
}

impl AppBuilder {
    pub fn window(mut self, config: WindowConfig) -> Self {
        self.window_config = config;
        self
    }

    pub fn build(self) -> Result<App> {
        Ok(App {
            name: self.name,
            window_config: self.window_config,
            ipc: IpcBridge::new(),
        })
    }
}

pub struct App {
    pub name: String,
    window_config: WindowConfig,
    pub ipc: IpcBridge,
}

impl App {
    pub fn builder(name: &str) -> AppBuilder {
        AppBuilder {
            name: name.into(),
            window_config: WindowConfig::default(),
        }
    }

    pub async fn run(self) -> Result<()> {
        println!("[basiraui] Starting {}...", self.name);
        // In production: bootstraps native runtime, creates window, enters event loop
        Err(BasiraError::Init(
            "The BasiraUI runtime is required. This crate provides API definitions only.".into()
        ))
    }
}

// ── Prelude ─────────────────────────────────────────────────────────────────

pub mod prelude {
    pub use crate::{App, AppBuilder, Window, WindowConfig, IpcBridge, BasiraError, Result};
}
