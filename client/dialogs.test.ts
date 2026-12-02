import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";

const clientDir = import.meta.dirname;
const clientSources = readdirSync(clientDir)
  .filter((name) => name.endsWith(".tsx"))
  .map((name) => readFileSync(join(clientDir, name), "utf8"))
  .join("\n");

test("leaves the modal body to the host so the desktop card hugs its content", () => {
  assert.doesNotMatch(clientSources, /scrollable\s*=\s*\{\s*false\s*\}/);
});
