#!/usr/bin/env node

/**
 * basiraui — CLI entry point
 *
 * Usage:
 *   basiraui create <app-name> [--lang <language>] [--template <template>]
 *   basiraui dev
 *   basiraui build
 *   basiraui package [--target <platform>] [--format <format>]
 *   basiraui add <component-or-library>
 */

import { Command } from "commander";
import { createCommand } from "../src/commands/create.js";
import { devCommand } from "../src/commands/dev.js";
import { buildCommand } from "../src/commands/build.js";
import { addCommand } from "../src/commands/add.js";
import { packageCommand } from "../src/commands/package.js";

const program = new Command();

program
  .name("basiraui")
  .description("BasiraUI CLI — Build beautiful cross-platform desktop apps")
  .version("0.1.0");

// ── basiraui create ─────────────────────────────────────────────────────────
program
  .command("create <app-name>")
  .description("Create a new BasiraUI project")
  .option("-l, --lang <language>", "Host language: javascript, python, rust, c", "javascript")
  .option("-t, --template <template>", "Project template: blank, dashboard, file-manager, text-editor, database-viewer, system-monitor, media-player", "blank")
  .option("--no-git", "Skip git initialization")
  .option("--no-install", "Skip dependency installation")
  .action(createCommand);

// ── basiraui dev ────────────────────────────────────────────────────────────
program
  .command("dev")
  .description("Start the development server with hot reload")
  .option("-p, --port <port>", "Dev server port", "3000")
  .action(devCommand);

// ── basiraui build ──────────────────────────────────────────────────────────
program
  .command("build")
  .description("Build the app for production")
  .option("--minify", "Minify the output", true)
  .action(buildCommand);

// ── basiraui package ────────────────────────────────────────────────────────
program
  .command("package")
  .description("Package the app for distribution")
  .option("--target <platform>", "Target platform: windows, macos, linux")
  .option("--format <format>", "Output format: exe, msi, dmg, deb, rpm, flatpak, appimage")
  .option("--all", "Package for all platforms")
  .action(packageCommand);

// ── basiraui add ────────────────────────────────────────────────────────────
program
  .command("add <name>")
  .description("Add a component or library to the project")
  .action(addCommand);

program.parse();
