export default function LanguageGuidesPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-10">
      <div>
        <h1 className="text-4xl font-bold mb-3">Language Guides</h1>
        <p className="text-lg text-muted-foreground">
          BasiraUI provides first-class SDKs for four languages. Choose your guide:
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <LanguageCard
          name="JavaScript / TypeScript"
          icon="🟨"
          pkg="npm install basiraui"
          features={[
            "Full TypeScript types included",
            "npm package: basiraui",
            "Works with Node.js v18+",
            "Supports CommonJS and ESM",
            "React 18+ with JSX/TSX",
          ]}
          example={`import { invoke } from 'basiraui';
import { useState } from 'react';

export default function App() {
  const [data, setData] = useState(null);

  return (
    <Button onClick={async () => {
      const result = await invoke('fetch-data');
      setData(result);
    }}>
      Load Data
    </Button>
  );
}`}
        />

        <LanguageCard
          name="Python"
          icon="🐍"
          pkg="pip install basiraui"
          features={[
            "Pythonic API (snake_case, decorators)",
            "Python 3.10+ supported",
            "Async/await with asyncio",
            "Integrates with NumPy, pandas, etc.",
            "Ideal for ML/AI desktop tools",
          ]}
          example={`import basiraui

app = basiraui.App("ML Analyzer")

@app.ipc.handle("analyze")
async def analyze(data_path: str):
    import pandas as pd
    df = pd.read_csv(data_path)
    return {
        "rows": len(df),
        "columns": list(df.columns),
        "summary": df.describe().to_dict()
    }

app.run()`}
        />

        <LanguageCard
          name="Rust"
          icon="🦀"
          pkg="cargo add basiraui"
          features={[
            "Idiomatic Rust (traits, Result, async)",
            "Zero unsafe code in user API",
            "Builder pattern for configuration",
            "crates.io package: basiraui",
            "Cargo integration for build/package",
          ]}
          example={`use basiraui::prelude::*;

#[tokio::main]
async fn main() -> Result<()> {
    let app = App::builder("System Monitor")
        .window(WindowConfig::default()
            .title("System Monitor")
            .size(800, 600))
        .build()?;

    app.ipc.handle("cpu-usage", |_args| async {
        serde_json::json!({ "usage": 42.5 })
    });

    app.run().await
}`}
        />

        <LanguageCard
          name="C"
          icon="⚙️"
          pkg="pkg-config --libs basiraui"
          features={[
            "C99 compatible header (basiraui.h)",
            "Clear ownership / memory rules",
            "Shared or static library linking",
            "pkg-config support",
            "Manual memory management",
          ]}
          example={`#include <basiraui.h>
#include <stdio.h>

void on_data(const char* channel,
             const void* data, size_t len,
             void* user_data) {
    printf("Received: %.*s\\n", (int)len, (char*)data);
}

int main() {
    basiraui_app_t* app;
    basiraui_config_t cfg = basiraui_config_default();
    cfg.app_name = "Sensor Dashboard";
    cfg.window_width = 800;

    basiraui_init(&app, &cfg);
    basiraui_ipc_handle(app, "sensor", on_data, NULL);
    basiraui_run(app);
    basiraui_destroy(app);
    return 0;
}`}
        />
      </div>

      {/* ── Feature Matrix ──────────────────────────────────────────── */}
      <section>
        <h2 className="text-2xl font-semibold mb-4">Feature Matrix</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-border rounded-lg overflow-hidden">
            <thead className="bg-muted">
              <tr>
                <th className="px-4 py-2 text-left font-medium">Feature</th>
                <th className="px-4 py-2 text-center font-medium">JavaScript</th>
                <th className="px-4 py-2 text-center font-medium">Python</th>
                <th className="px-4 py-2 text-center font-medium">C</th>
                <th className="px-4 py-2 text-center font-medium">Rust</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {features.map(({ feature, js, py, c, rs }) => (
                <tr key={feature} className="hover:bg-muted/40 transition-colors">
                  <td className="px-4 py-2">{feature}</td>
                  <td className="px-4 py-2 text-center">{js}</td>
                  <td className="px-4 py-2 text-center">{py}</td>
                  <td className="px-4 py-2 text-center">{c}</td>
                  <td className="px-4 py-2 text-center">{rs}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

function LanguageCard({
  name,
  icon,
  pkg,
  features,
  example,
}: {
  name: string;
  icon: string;
  pkg: string;
  features: string[];
  example: string;
}) {
  return (
    <div className="border border-border rounded-xl p-6 hover:border-primary/50 transition-colors">
      <div className="flex items-center gap-3 mb-3">
        <span className="text-3xl">{icon}</span>
        <h3 className="text-xl font-semibold">{name}</h3>
      </div>
      <code className="text-xs bg-muted px-2 py-1 rounded">{pkg}</code>
      <ul className="mt-4 space-y-1 text-sm text-muted-foreground">
        {features.map((f) => (
          <li key={f}>✓ {f}</li>
        ))}
      </ul>
      <pre className="mt-4 bg-muted rounded-lg p-3 overflow-x-auto text-xs">{example}</pre>
    </div>
  );
}

const features = [
  { feature: "Component rendering", js: "✅", py: "✅", c: "✅", rs: "✅" },
  { feature: "IPC Bridge", js: "✅", py: "✅", c: "✅", rs: "✅" },
  { feature: "File system access", js: "✅", py: "✅", c: "✅", rs: "✅" },
  { feature: "Native OS dialogs", js: "✅", py: "✅", c: "✅", rs: "✅" },
  { feature: "System tray", js: "✅", py: "✅", c: "✅", rs: "✅" },
  { feature: "Multi-window", js: "✅", py: "✅", c: "✅", rs: "✅" },
  { feature: "Auto-updater", js: "✅", py: "✅", c: "✅", rs: "✅" },
  { feature: "TypeScript types", js: "✅", py: "via stub", c: "❌", rs: "❌" },
];
