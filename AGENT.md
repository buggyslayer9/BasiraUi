# BasiraUI Agent Guide

## Repo Shape
- `packages/basiraui`: public JS package surface and type declarations.
- `packages/basiraui-runtime`: runtime primitives for IPC, windowing, styling, and rendering.
- `packages/basiraui-cli`: scaffolding and developer workflow commands.
- `packages/basiraui-bindings`: Rust, Python, and C bindings.
- `packages/basiraui-vscode`: VS Code extension.
- `website`: Next.js documentation and component showcase.
- `examples/system-monitor`: Vite example app built from the shared BasiraUI-style components.

## Working Rules
- Check `git status` before editing because this repo is often dirty.
- Prefer small, surgical fixes over wide rewrites, especially in `website/` and `examples/` where files are actively evolving.
- Keep implementation claims aligned with the actual code. If a feature is still a stub or preview, document it that way.
- When touching the example app, avoid importing Next.js-only modules into the Vite project.
- When touching the VS Code extension, make sure manifest assets and TypeScript config exist together.

## Validation
- Website: `npm.cmd run lint --workspace=website`
- Runtime: `npm.cmd test --workspace=@basiraui/runtime`
- Example app: run from `examples/system-monitor` with `npm.cmd run build`
- VS Code extension: run from `packages/basiraui-vscode` with `npm.cmd run compile`

## Current Known Gaps
- CLI `dev`, `build`, and `package` are still preview/stub workflows.
- Runtime renderer/webview layers are scaffold implementations, not full native integrations.
- Docs and marketing copy still describe some features more ambitiously than the current code supports.
