/**
 * basiraui add <name> — Add a component or library to the project
 */

import fs from "fs-extra";
import path from "node:path";

/** All available components that can be added. */
const COMPONENTS = [
  // Layout
  "Box", "Flex", "Grid", "Stack", "Divider", "Spacer", "ScrollArea",
  "AspectRatio", "Center", "Container",
  // Typography
  "Text", "Heading", "Code", "Kbd", "Blockquote", "Mark",
  // Form & Input
  "Button", "IconButton", "Input", "Textarea", "Select", "MultiSelect",
  "Checkbox", "CheckboxGroup", "Radio", "RadioGroup", "Switch", "Slider",
  "RangeSlider", "NumberInput", "PinInput", "FileInput", "ColorPicker",
  "DatePicker", "TimePicker", "Form", "FormField",
  // Navigation
  "Tabs", "Breadcrumb", "Pagination", "Sidebar", "Navbar", "Menu",
  "ContextMenu", "CommandPalette", "Steps",
  // Data Display
  "Table", "DataGrid", "List", "Card", "Badge", "Tag", "Avatar",
  "AvatarGroup", "Stat", "Timeline", "Tree", "Calendar", "KanbanBoard",
  // Feedback & Overlays
  "Modal", "Drawer", "Popover", "Tooltip", "Toast", "Alert", "Progress",
  "CircularProgress", "Skeleton", "Spinner", "ConfirmDialog",
  // Charts
  "LineChart", "BarChart", "PieChart", "AreaChart", "ScatterPlot",
  "Sparkline", "Heatmap",
  // Media
  "Image", "Video", "AudioPlayer", "Icon", "RichTextEditor", "CodeEditor",
  "Markdown", "PDFViewer",
  // Windows & System
  "TitleBar", "WindowControls", "SystemTray", "NativeDialog", "Notification",
  "MenuBar", "Splitter",
];

/** Official add-on libraries. */
const LIBRARIES = [
  "@basiraui/sqlite",
  "@basiraui/pdf",
  "@basiraui/charts",
  "@basiraui/maps",
  "@basiraui/ai",
  "@basiraui/camera",
  "@basiraui/serial",
  "@basiraui/printer",
];

export async function addCommand(name) {
  // Check if it's a library
  if (name.startsWith("@basiraui/") || LIBRARIES.includes(name)) {
    console.log(`\n  📦 Adding library ${name}…`);
    console.log(`  Run: npm install ${name}\n`);

    try {
      const { execSync } = await import("node:child_process");
      execSync(`npm install ${name}`, { stdio: "inherit" });
      console.log(`\n  ✅ ${name} added successfully!\n`);
    } catch {
      console.log(`\n  ⚠ Could not install ${name}. Install manually: npm install ${name}\n`);
    }
    return;
  }

  // Check if it's a component
  const match = COMPONENTS.find(
    (c) => c.toLowerCase() === name.toLowerCase()
  );

  if (!match) {
    console.log(`\n  ✖ Unknown component or library: "${name}"`);
    console.log(`  Available components: ${COMPONENTS.slice(0, 10).join(", ")}, …`);
    console.log(`  Available libraries: ${LIBRARIES.join(", ")}\n`);
    process.exit(1);
  }

  console.log(`\n  🧩 Adding component <${match}>…`);

  // In a real implementation this would:
  // 1. Copy the component source from the BasiraUI registry
  // 2. Add any required dependencies
  // 3. Update the project's component manifest

  const destDir = path.resolve(process.cwd(), "src", "components", "basiraui");
  await fs.ensureDir(destDir);

  const stubContent = `/**
 * BasiraUI — <${match}> component
 *
 * This is a placeholder. In a full BasiraUI installation,
 * this file would contain the complete component source.
 *
 * See: https://basiraui.dev/docs/components/${match.toLowerCase()}
 */

export { ${match} } from 'basiraui/components';
`;

  const destFile = path.join(destDir, `${match}.tsx`);
  await fs.writeFile(destFile, stubContent, "utf-8");

  console.log(`  ✔ Created ${path.relative(process.cwd(), destFile)}`);
  console.log(`  ✅ <${match}> added successfully!\n`);
}
