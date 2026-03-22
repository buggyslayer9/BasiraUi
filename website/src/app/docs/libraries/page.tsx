export default function LibrariesPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-10">
      <div>
        <h1 className="text-4xl font-bold mb-3">Built-in Libraries</h1>
        <p className="text-lg text-muted-foreground">
          BasiraUI ships with a curated set of built-in libraries available without additional
          installation. Import them from <code>basiraui/&lt;module&gt;</code>.
        </p>
      </div>

      {/* ── Core Built-ins ──────────────────────────────────────────── */}
      <section>
        <h2 className="text-2xl font-semibold mb-4">Core Built-ins</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-border rounded-lg overflow-hidden">
            <thead className="bg-muted">
              <tr>
                <th className="px-4 py-2 text-left font-medium">Module</th>
                <th className="px-4 py-2 text-left font-medium">Purpose</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {coreLibs.map(({ mod, desc }) => (
                <tr key={mod} className="hover:bg-muted/40 transition-colors">
                  <td className="px-4 py-2 font-mono text-primary">{mod}</td>
                  <td className="px-4 py-2">{desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ── Usage Example ───────────────────────────────────────────── */}
      <section>
        <h2 className="text-2xl font-semibold mb-4">Quick Example</h2>
        <pre className="bg-muted rounded-lg p-4 overflow-x-auto text-sm">
{`import { fs, dialog, window } from 'basiraui';

// Read a file picked by the user
const paths = await dialog.open({
  filters: [{ name: 'Text', extensions: ['txt', 'md'] }],
});

if (paths) {
  const content = await fs.readTextFile(paths[0]);
  console.log(content);
}

// Resize the current window
const win = window.getCurrent();
await win.setSize(1024, 768);`}
        </pre>
      </section>

      {/* ── Optional Add-ons ────────────────────────────────────────── */}
      <section>
        <h2 className="text-2xl font-semibold mb-4">Optional Add-on Libraries</h2>
        <p className="text-muted-foreground mb-4">
          Install these via <code>basiraui add @basiraui/&lt;name&gt;</code>.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-border rounded-lg overflow-hidden">
            <thead className="bg-muted">
              <tr>
                <th className="px-4 py-2 text-left font-medium">Package</th>
                <th className="px-4 py-2 text-left font-medium">Purpose</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {addons.map(({ pkg, desc }) => (
                <tr key={pkg} className="hover:bg-muted/40 transition-colors">
                  <td className="px-4 py-2 font-mono text-primary">{pkg}</td>
                  <td className="px-4 py-2">{desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

const coreLibs = [
  { mod: "basiraui/fs", desc: "File system operations (read, write, watch)" },
  { mod: "basiraui/path", desc: "Cross-platform path utilities" },
  { mod: "basiraui/os", desc: "OS info, env variables, shell execution" },
  { mod: "basiraui/window", desc: "Window management (size, position, focus)" },
  { mod: "basiraui/dialog", desc: "Native open/save/message dialogs" },
  { mod: "basiraui/clipboard", desc: "Read/write clipboard" },
  { mod: "basiraui/shell", desc: "Open URLs, files, apps in OS default handler" },
  { mod: "basiraui/notification", desc: "OS desktop notifications" },
  { mod: "basiraui/tray", desc: "System tray icon and menu" },
  { mod: "basiraui/updater", desc: "Auto-update logic" },
  { mod: "basiraui/store", desc: "Persistent local key-value storage" },
  { mod: "basiraui/http", desc: "HTTP client" },
  { mod: "basiraui/crypto", desc: "Hashing, encryption utilities" },
  { mod: "basiraui/log", desc: "Structured logging to file + console" },
  { mod: "basiraui/process", desc: "App lifecycle, exit, restart" },
  { mod: "basiraui/screen", desc: "Screen info, multi-monitor support" },
  { mod: "basiraui/hotkey", desc: "Global keyboard shortcut registration" },
  { mod: "basiraui/drag", desc: "Drag-and-drop file handling" },
  { mod: "basiraui/router", desc: "Built-in lightweight router" },
];

const addons = [
  { pkg: "@basiraui/sqlite", desc: "SQLite integration" },
  { pkg: "@basiraui/pdf", desc: "PDF generation and reading" },
  { pkg: "@basiraui/charts", desc: "Extended chart components" },
  { pkg: "@basiraui/maps", desc: "Offline/online map widget" },
  { pkg: "@basiraui/ai", desc: "LLM integration helpers" },
  { pkg: "@basiraui/camera", desc: "Webcam/camera access" },
  { pkg: "@basiraui/serial", desc: "Serial port communication" },
  { pkg: "@basiraui/printer", desc: "Print support" },
];
