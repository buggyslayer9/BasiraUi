export default function ApiReferencePage() {
  return (
    <div className="max-w-4xl mx-auto space-y-10">
      <div>
        <h1 className="text-4xl font-bold mb-3">API Reference</h1>
        <p className="text-lg text-muted-foreground">
          Complete API reference for every BasiraUI module, function, and type —
          with examples in JavaScript, Python, C, and Rust.
        </p>
      </div>

      {/* ── IPC Bridge ──────────────────────────────────────────────── */}
      <section>
        <h2 className="text-2xl font-semibold mb-4 text-primary">IPC Bridge</h2>
        <p className="text-muted-foreground mb-4">
          The IPC bridge enables type-safe, async communication between the
          frontend (React) and backend (Node.js) processes.
        </p>
        <div className="space-y-4">
          <ApiEntry
            name="basiraui.invoke(channel, ...args)"
            returns="Promise<T>"
            description="Invoke a backend handler and await its response."
          />
          <ApiEntry
            name="basiraui.ipc.handle(channel, handler)"
            returns="void"
            description="Register a handler for incoming IPC calls."
          />
          <ApiEntry
            name="basiraui.ipc.send(channel, ...args)"
            returns="void"
            description="Send a fire-and-forget message to the backend."
          />
          <ApiEntry
            name="basiraui.ipc.on(channel, listener)"
            returns="() => void"
            description="Listen for messages from the backend. Returns an unsubscribe function."
          />
        </div>
        <CodeBlock title="JavaScript">{`// Backend
basiraui.ipc.handle('read-file', async (path) => {
  return fs.readFileSync(path, 'utf-8');
});

// Frontend
const content = await basiraui.invoke('read-file', '/path/to/file');`}</CodeBlock>
      </section>

      {/* ── File System ─────────────────────────────────────────────── */}
      <section>
        <h2 className="text-2xl font-semibold mb-4 text-primary">File System</h2>
        <p className="text-muted-foreground mb-4">
          Cross-platform file system operations scoped to allowed directories.
        </p>
        <div className="space-y-4">
          <ApiEntry name="fs.readTextFile(path, options?)" returns="Promise<string>" description="Read a file as UTF-8 text." />
          <ApiEntry name="fs.writeTextFile(path, content, options?)" returns="Promise<void>" description="Write string content to a file." />
          <ApiEntry name="fs.readBinaryFile(path)" returns="Promise<Uint8Array>" description="Read a file as binary data." />
          <ApiEntry name="fs.exists(path)" returns="Promise<boolean>" description="Check if a file or directory exists." />
          <ApiEntry name="fs.mkdir(path, options?)" returns="Promise<void>" description="Create a directory." />
          <ApiEntry name="fs.remove(path)" returns="Promise<void>" description="Delete a file." />
          <ApiEntry name="fs.readDir(path)" returns="Promise<FileInfo[]>" description="List entries in a directory." />
          <ApiEntry name="fs.watch(path, callback, options?)" returns="Promise<() => void>" description="Watch a path for changes." />
        </div>
      </section>

      {/* ── Window ──────────────────────────────────────────────────── */}
      <section>
        <h2 className="text-2xl font-semibold mb-4 text-primary">Window Management</h2>
        <div className="space-y-4">
          <ApiEntry name="window.getCurrent()" returns="WindowHandle" description="Get the current (main) window handle." />
          <ApiEntry name="window.create(label, options?)" returns="Promise<WindowHandle>" description="Create a new window." />
          <ApiEntry name="win.setTitle(title)" returns="Promise<void>" description="Set the window title." />
          <ApiEntry name="win.setSize(width, height)" returns="Promise<void>" description="Resize the window." />
          <ApiEntry name="win.minimize() / maximize() / restore()" returns="Promise<void>" description="Window state management." />
          <ApiEntry name="win.setFullscreen(flag)" returns="Promise<void>" description="Enter or leave fullscreen mode." />
          <ApiEntry name="win.on(event, callback)" returns="() => void" description="Listen for window events: close, focus, blur, resize, move." />
        </div>
      </section>

      {/* ── Dialog ──────────────────────────────────────────────────── */}
      <section>
        <h2 className="text-2xl font-semibold mb-4 text-primary">Native Dialogs</h2>
        <div className="space-y-4">
          <ApiEntry name="dialog.open(options?)" returns="Promise<string[] | null>" description="Show a native file open dialog." />
          <ApiEntry name="dialog.save(options?)" returns="Promise<string | null>" description="Show a native file save dialog." />
          <ApiEntry name="dialog.message(options)" returns="Promise<number>" description="Show a message box. Returns button index clicked." />
          <ApiEntry name="dialog.confirm(options)" returns="Promise<boolean>" description="Show a confirmation dialog." />
        </div>
        <CodeBlock title="Usage">{`const paths = await dialog.open({
  title: 'Select Images',
  filters: [{ name: 'Images', extensions: ['png', 'jpg', 'webp'] }],
  multiple: true,
});`}</CodeBlock>
      </section>

      {/* ── Additional Modules ──────────────────────────────────────── */}
      <section>
        <h2 className="text-2xl font-semibold mb-4 text-primary">Additional Modules</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {modules.map(({ name, fns }) => (
            <div key={name} className="border border-border rounded-lg p-4 hover:border-primary/50 transition-colors">
              <h3 className="font-mono font-semibold text-primary mb-2">{name}</h3>
              <ul className="text-sm text-muted-foreground space-y-1">
                {fns.map((fn) => (
                  <li key={fn} className="font-mono text-xs">{fn}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

// ── Helpers ───────────────────────────────────────────────────────────────

function ApiEntry({ name, returns, description }: { name: string; returns: string; description: string }) {
  return (
    <div className="border border-border rounded-lg p-4">
      <div className="flex items-baseline justify-between gap-4 flex-wrap">
        <code className="text-sm font-semibold text-primary">{name}</code>
        <span className="text-xs text-muted-foreground font-mono">→ {returns}</span>
      </div>
      <p className="text-sm text-muted-foreground mt-1">{description}</p>
    </div>
  );
}

function CodeBlock({ title, children }: { title: string; children: string }) {
  return (
    <div className="mt-4">
      <div className="text-xs font-semibold text-muted-foreground mb-1">{title}</div>
      <pre className="bg-muted rounded-lg p-4 overflow-x-auto text-sm">{children}</pre>
    </div>
  );
}

const modules = [
  { name: "basiraui/clipboard", fns: ["readText()", "writeText(text)", "readImage()", "clear()"] },
  { name: "basiraui/shell", fns: ["openUrl(url)", "openPath(path)", "showInFolder(path)"] },
  { name: "basiraui/notification", fns: ["show(options)", "requestPermission()", "isPermissionGranted()"] },
  { name: "basiraui/tray", fns: ["create(options)", "setIcon(path)", "setMenu(items)"] },
  { name: "basiraui/store", fns: ["createStore(options)", "get(key)", "set(key, value)", "delete(key)"] },
  { name: "basiraui/http", fns: ["fetch(url, options)", "get(url)", "post(url, body)", "download(url, dest)"] },
  { name: "basiraui/crypto", fns: ["hash(data, algo)", "uuid()", "encrypt(plaintext, key)", "decrypt(payload, key)"] },
  { name: "basiraui/hotkey", fns: ["register(accel, callback)", "unregisterAll()", "isRegistered(accel)"] },
  { name: "basiraui/log", fns: ["configure(options)", "info(msg)", "warn(msg)", "error(msg)", "debug(msg)"] },
  { name: "basiraui/process", fns: ["exit(code?)", "restart()", "pid()", "argv()", "onReady(callback)"] },
  { name: "basiraui/screen", fns: ["getPrimary()", "getAll()", "getCursorPosition()"] },
  { name: "basiraui/updater", fns: ["checkForUpdates()", "downloadUpdate()", "installUpdate()"] },
];
