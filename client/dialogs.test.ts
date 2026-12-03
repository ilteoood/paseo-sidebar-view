import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";

const clientDir = import.meta.dirname;
const clientSources = readdirSync(clientDir)
  .filter((name) => name.endsWith(".tsx"))
  .map((name) => readFileSync(join(clientDir, name), "utf8"))
  .join("\n");
const dialogsSource = readFileSync(join(clientDir, "dialogs.tsx"), "utf8");
const rowsSource = readFileSync(join(clientDir, "rows.tsx"), "utf8");

test("leaves the modal body to the host so the desktop card hugs its content", () => {
  assert.doesNotMatch(clientSources, /scrollable\s*=\s*\{\s*false\s*\}/);
});

test("renders the removal confirmation in a plugin-owned modal", () => {
  assert.match(dialogsSource, /<NativeModal[\s\S]*?\btransparent\b/);
  assert.doesNotMatch(dialogsSource, /<Modal[\s>]/);
});

test("closes the removal confirmation with the hardware back button or escape", () => {
  assert.match(dialogsSource, /onRequestClose=\{onCancel\}/);
});

test("opens the removal confirmation without the host sheet", () => {
  assert.match(rowsSource, /<RemoveProjectDialog/);
  assert.doesNotMatch(rowsSource, /title="Remove project\?"/);
});

test("tints the dialog buttons on hover and press", () => {
  assert.match(dialogsSource, /pressed \? pressedTint : hovered \? hoverTint/);
});
