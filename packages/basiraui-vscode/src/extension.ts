/**
 * BasiraUI VS Code Extension
 *
 * Provides:
 *   - Component auto-completion
 *   - TailwindCSS class suggestions for BasiraUI tokens
 *   - IPC channel auto-complete
 *   - Snippet library
 *   - Integrated DevTools panel
 *
 * PRD §16.5
 */

import * as vscode from "vscode";

export function activate(context: vscode.ExtensionContext) {
  console.log("[basiraui-vscode] Extension activated");

  // ── Commands ──────────────────────────────────────────────────────────

  context.subscriptions.push(
    vscode.commands.registerCommand("basiraui.openDevTools", () => {
      vscode.window.showInformationMessage(
        "BasiraUI DevTools: Component inspector, IPC logger, and performance profiler. " +
        "(Requires a running BasiraUI dev session)"
      );
    })
  );

  context.subscriptions.push(
    vscode.commands.registerCommand("basiraui.addComponent", async () => {
      const components = [
        "Button", "Input", "Select", "Modal", "Card", "Table", "Tabs",
        "Toast", "Avatar", "Badge", "Calendar", "DataGrid", "Drawer",
        "LineChart", "BarChart", "PieChart", "CodeEditor", "RichTextEditor",
      ];

      const selected = await vscode.window.showQuickPick(components, {
        placeHolder: "Select a BasiraUI component to add",
        canPickMany: true,
      });

      if (selected?.length) {
        const terminal = vscode.window.createTerminal("BasiraUI");
        for (const comp of selected) {
          terminal.sendText(`basiraui add ${comp}`);
        }
        terminal.show();
      }
    })
  );

  context.subscriptions.push(
    vscode.commands.registerCommand("basiraui.showIpcLog", () => {
      const panel = vscode.window.createWebviewPanel(
        "basiraui.ipcLog",
        "BasiraUI IPC Log",
        vscode.ViewColumn.Two,
        {}
      );
      panel.webview.html = getIpcLogHtml();
    })
  );

  context.subscriptions.push(
    vscode.commands.registerCommand("basiraui.showPerformance", () => {
      const panel = vscode.window.createWebviewPanel(
        "basiraui.performance",
        "BasiraUI Performance",
        vscode.ViewColumn.Two,
        {}
      );
      panel.webview.html = getPerformanceHtml();
    })
  );

  // ── Component Auto-Complete ───────────────────────────────────────────

  const componentProvider = vscode.languages.registerCompletionItemProvider(
    ["typescriptreact", "javascriptreact"],
    {
      provideCompletionItems(document, position) {
        const linePrefix = document.linePresent(position).text.slice(0, position.character);
        if (!linePrefix.endsWith("<")) return undefined;

        const components = [
          { label: "Button", detail: "BasiraUI Button component" },
          { label: "Input", detail: "BasiraUI text input" },
          { label: "Select", detail: "BasiraUI dropdown select" },
          { label: "Modal", detail: "BasiraUI modal dialog" },
          { label: "Card", detail: "BasiraUI content card" },
          { label: "Table", detail: "BasiraUI data table" },
          { label: "Tabs", detail: "BasiraUI tabbed navigation" },
          { label: "Toast", detail: "BasiraUI notification toast" },
          { label: "LineChart", detail: "BasiraUI line chart" },
          { label: "DataGrid", detail: "BasiraUI spreadsheet-style grid" },
        ];

        return components.map((c) => {
          const item = new vscode.CompletionItem(c.label, vscode.CompletionItemKind.Class);
          item.detail = c.detail;
          item.insertText = new vscode.SnippetString(`${c.label} $0 />`);
          return item;
        });
      },
    },
    "<"
  );

  context.subscriptions.push(componentProvider);
}

export function deactivate() {
  console.log("[basiraui-vscode] Extension deactivated");
}

// ── Webview HTML ────────────────────────────────────────────────────────────

function getIpcLogHtml() {
  return `<!DOCTYPE html>
<html>
<head><style>body{font-family:system-ui;padding:16px;color:#e0e0e0;background:#1e1e2e}
table{width:100%;border-collapse:collapse}th,td{padding:8px;border-bottom:1px solid #333;text-align:left}
th{color:#cba6f7}td.channel{color:#89b4fa}td.time{color:#6c7086}</style></head>
<body>
  <h2>📡 IPC Message Log</h2>
  <p style="color:#6c7086">Connect to a running BasiraUI dev session to see IPC messages in real-time.</p>
  <table>
    <tr><th>Time</th><th>Direction</th><th>Channel</th><th>Data</th></tr>
    <tr><td class="time">—</td><td>—</td><td class="channel">Waiting for connection…</td><td>—</td></tr>
  </table>
</body></html>`;
}

function getPerformanceHtml() {
  return `<!DOCTYPE html>
<html>
<head><style>body{font-family:system-ui;padding:16px;color:#e0e0e0;background:#1e1e2e}
.metric{display:inline-block;margin:12px;padding:16px 24px;background:#2a2a3e;border-radius:12px;text-align:center}
.value{font-size:2em;font-weight:bold;color:#a6e3a1}.label{color:#6c7086;font-size:0.85em}</style></head>
<body>
  <h2>⚡ Performance Profiler</h2>
  <p style="color:#6c7086">Connect to a running BasiraUI dev session to see performance metrics.</p>
  <div>
    <div class="metric"><div class="value">—</div><div class="label">FPS</div></div>
    <div class="metric"><div class="value">—</div><div class="label">RAM (MB)</div></div>
    <div class="metric"><div class="value">—</div><div class="label">IPC Latency (ms)</div></div>
    <div class="metric"><div class="value">—</div><div class="label">Render Time (ms)</div></div>
  </div>
</body></html>`;
}
