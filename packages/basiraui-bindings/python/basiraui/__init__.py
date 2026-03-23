"""
BasiraUI Python SDK

A cross-platform desktop UI framework for building native-quality apps
using HTML/CSS frontend with Python backend logic.

Usage:
    import basiraui

    app = basiraui.App("My App")

    @app.ipc.handle("get-data")
    async def get_data(payload):
        return {"message": "Hello from Python!"}

    app.run()
"""

__version__ = "0.1.0"
__all__ = ["App", "IpcBridge", "Window", "load_theme"]


class IpcBridge:
    """
    Handles communication between the Python backend and the HTML/CSS frontend.
    Uses WebSocket or stdio transport.
    """

    def __init__(self):
        self._handlers = {}
        self._transport = None

    def handle(self, channel):
        """
        Decorator to register an IPC handler.

        @app.ipc.handle("channel-name")
        async def handler(data):
            return result
        """
        def decorator(func):
            self._handlers[channel] = func
            return func
        return decorator

    def remove_handler(self, channel):
        """Remove a handler for a channel."""
        self._handlers.pop(channel, None)

    async def invoke(self, channel, *args):
        """Invoke a handler (local or remote)."""
        handler = self._handlers.get(channel)
        if handler:
            import asyncio
            if asyncio.iscoroutinefunction(handler):
                return await handler(*args)
            return handler(*args)
        raise ValueError(f"No handler registered for channel: {channel}")

    def send(self, channel, *args):
        """Send a fire-and-forget message."""
        if self._transport is not None:
            import json
            self._transport.send(json.dumps({
                "type": "send",
                "channel": channel,
                "args": list(args),
            }))

    async def _handle_message(self, raw_message):
        """Process an incoming message from the frontend."""
        import json
        message = json.loads(raw_message)

        if message.get("type") == "invoke":
            channel = message.get("channel")
            args = message.get("args", [])
            handler = self._handlers.get(channel)

            if handler:
                try:
                    import asyncio
                    if asyncio.iscoroutinefunction(handler):
                        result = await handler(*args)
                    else:
                        result = handler(*args)

                    response = {
                        "id": message.get("id"),
                        "type": "response",
                        "result": result,
                    }
                except Exception as e:
                    response = {
                        "id": message.get("id"),
                        "type": "error",
                        "error": str(e),
                    }
            else:
                response = {
                    "id": message.get("id"),
                    "type": "error",
                    "error": f"No handler for channel: {channel}",
                }

            if self._transport is not None:
                self._transport.send(json.dumps(response))


class Window:
    """
    Represents a native window.
    """

    def __init__(self, title="BasiraUI", width=1024, height=768, **kwargs):
        self.title = title
        self.width = width
        self.height = height
        self._visible = True
        self._fullscreen = False
        
        # OS-specific flags
        self.windows = {
            "mica": kwargs.get("windows_mica", False),
            "acrylic": kwargs.get("windows_acrylic", False),
        }
        self.macos = {
            "titleBarStyle": kwargs.get("macos_titleBarStyle", "default"),
            "trafficLightPosition": kwargs.get("macos_trafficLightPosition", None),
        }
        self.linux = {
            "gtkTheme": kwargs.get("linux_gtkTheme", None),
        }

    def set_title(self, title):
        self.title = title

    def set_size(self, width, height):
        self.width = width
        self.height = height

    def set_fullscreen(self, flag):
        self._fullscreen = flag

    def minimize(self):
        pass  # Native implementation

    def maximize(self):
        pass  # Native implementation

    def close(self):
        pass  # Native implementation

    def show(self):
        self._visible = True

    def hide(self):
        self._visible = False


class App:
    """
    Main BasiraUI application class.

    Usage:
        app = basiraui.App("My App")
        app.run()
    """

    def __init__(self, name, **kwargs):
        self.name = name
        self.ipc = IpcBridge()
        self.window = Window(
            title=kwargs.get("title", name),
            width=kwargs.get("width", 1024),
            height=kwargs.get("height", 768),
            windows_mica=kwargs.get("windows_mica", False),
            windows_acrylic=kwargs.get("windows_acrylic", False),
            macos_titleBarStyle=kwargs.get("macos_titleBarStyle", "default"),
            macos_trafficLightPosition=kwargs.get("macos_trafficLightPosition", None),
            linux_gtkTheme=kwargs.get("linux_gtkTheme", None),
        )
        self._entry = kwargs.get("entry", "./dist/index.html")
        self._theme = kwargs.get("theme", None)
        self._debug = kwargs.get("debug", False)

    def load_theme(self, path):
        """Load a .bss theme file."""
        self._theme = path

    def run(self, entry=None):
        """
        Start the application.

        This launches the BasiraUI runtime (Node.js + native webview)
        and connects the Python backend via IPC.
        """
        if entry:
            self._entry = entry

        print(f"[basiraui] Starting app: {self.name}")
        print(f"[basiraui] Entry: {self._entry}")
        if self._theme:
            print(f"[basiraui] Theme: {self._theme}")

        # In production:
        # 1. Spawn the BasiraUI runtime (Node.js process)
        # 2. Connect IPC bridge via WebSocket/stdio
        # 3. Runtime creates the native webview window
        # 4. Python backend handles IPC messages

        import subprocess
        import sys
        import os

        runtime_path = os.path.join(
            os.path.dirname(__file__), "..", "basiraui-runtime"
        )

        cmd = [
            "node",
            os.path.join(runtime_path, "src", "index.js"),
            "--app-name", self.name,
            "--entry", self._entry,
            "--ipc-transport", "websocket",
        ]

        if self._theme:
            cmd.extend(["--theme", self._theme])
        if self._debug:
            cmd.append("--debug")

        try:
            process = subprocess.Popen(
                cmd,
                stdout=subprocess.PIPE,
                stderr=subprocess.PIPE,
            )
            print(f"[basiraui] Runtime started (PID: {process.pid})")
            process.wait()
        except FileNotFoundError:
            print("[basiraui] Error: Node.js not found. Please install Node.js 18+.")
            sys.exit(1)
        except KeyboardInterrupt:
            print("\n[basiraui] Shutting down...")
            process.terminate()


def load_theme(path):
    """
    Standalone function to load a .bss theme file.

    Usage:
        import basiraui
        basiraui.load_theme("./mytheme.bss")
    """
    print(f"[basiraui] Loading theme: {path}")
