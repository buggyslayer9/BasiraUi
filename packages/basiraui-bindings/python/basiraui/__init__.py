"""
BasiraUI Python SDK
===================

Provides a Pythonic interface to the BasiraUI runtime.

Usage:
    import basiraui

    app = basiraui.App("My App")

    @app.on_ready
    async def on_ready():
        win = app.get_main_window()
        win.set_title("Hello from Python!")

    app.run()
"""

from __future__ import annotations
from typing import Any, Callable, Optional, Dict, List
from dataclasses import dataclass, field
import asyncio


# ── IPC Bridge ──────────────────────────────────────────────────────────────

class IpcBridge:
    """Type-safe IPC bridge for Python ↔ Node.js communication."""

    def __init__(self):
        self._handlers: Dict[str, Callable] = {}

    def handle(self, channel: str):
        """Decorator to register an IPC handler.

        @ipc.handle("read-file")
        async def read_file(path: str) -> str:
            ...
        """
        def decorator(fn: Callable) -> Callable:
            self._handlers[channel] = fn
            return fn
        return decorator

    def remove_handler(self, channel: str) -> None:
        self._handlers.pop(channel, None)

    async def invoke(self, channel: str, *args: Any) -> Any:
        """Invoke a handler on the Node.js backend."""
        # In production: serializes args, sends over IPC transport, awaits response
        raise NotImplementedError("Requires BasiraUI runtime")

    def send(self, channel: str, *args: Any) -> None:
        """Fire-and-forget message to the backend."""
        raise NotImplementedError("Requires BasiraUI runtime")


# ── Window ──────────────────────────────────────────────────────────────────

@dataclass
class WindowConfig:
    title: str = "BasiraUI App"
    width: int = 1024
    height: int = 768
    min_width: int = 200
    min_height: int = 200
    resizable: bool = True
    fullscreen: bool = False
    always_on_top: bool = False
    decorations: bool = True
    transparent: bool = False


class Window:
    """Represents a native window."""

    def __init__(self, window_id: str, config: WindowConfig):
        self.id = window_id
        self._config = config

    async def set_title(self, title: str) -> None: ...
    async def set_size(self, width: int, height: int) -> None: ...
    async def get_size(self) -> tuple[int, int]: ...
    async def minimize(self) -> None: ...
    async def maximize(self) -> None: ...
    async def close(self) -> None: ...
    async def show(self) -> None: ...
    async def hide(self) -> None: ...
    async def focus(self) -> None: ...


# ── App ─────────────────────────────────────────────────────────────────────

class App:
    """Main BasiraUI application class."""

    def __init__(self, name: str, **kwargs):
        self.name = name
        self.ipc = IpcBridge()
        self._config = WindowConfig(**kwargs) if kwargs else WindowConfig()
        self._on_ready: Optional[Callable] = None
        self._main_window: Optional[Window] = None

    def on_ready(self, fn: Callable) -> Callable:
        """Decorator to register the app ready handler."""
        self._on_ready = fn
        return fn

    def get_main_window(self) -> Optional[Window]:
        return self._main_window

    def run(self) -> None:
        """Start the application event loop."""
        print(f"[basiraui] Starting {self.name}...")
        # In production: bootstraps the native runtime, creates window, starts event loop
        raise NotImplementedError(
            "The BasiraUI runtime is required to run desktop apps. "
            "This SDK provides type definitions and API stubs for development."
        )


# ── File System ─────────────────────────────────────────────────────────────

class FileSystem:
    """Cross-platform file system operations."""

    @staticmethod
    async def read_text(path: str) -> str: ...

    @staticmethod
    async def write_text(path: str, content: str) -> None: ...

    @staticmethod
    async def exists(path: str) -> bool: ...

    @staticmethod
    async def read_dir(path: str) -> List[Dict[str, Any]]: ...

    @staticmethod
    async def mkdir(path: str, recursive: bool = False) -> None: ...

    @staticmethod
    async def remove(path: str) -> None: ...


# ── Dialog ──────────────────────────────────────────────────────────────────

class Dialog:
    """Native OS dialogs."""

    @staticmethod
    async def open_file(
        title: str = "Open File",
        filters: Optional[List[Dict[str, Any]]] = None,
        multiple: bool = False,
    ) -> Optional[List[str]]: ...

    @staticmethod
    async def save_file(
        title: str = "Save File",
        filters: Optional[List[Dict[str, Any]]] = None,
    ) -> Optional[str]: ...

    @staticmethod
    async def message(
        message: str,
        title: str = "",
        type: str = "info",
    ) -> None: ...

    @staticmethod
    async def confirm(message: str, title: str = "") -> bool: ...


# ── Module-level convenience ────────────────────────────────────────────────

fs = FileSystem()
dialog = Dialog()
