import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";

const dir = mkdtempSync(join(tmpdir(), "package-check-"));
const file = join(dir, "package.tgz");
const run = (...args) =>
  execFileSync(process.execPath, args, { stdio: "inherit" });
try {
  run("pm", "pack", "--filename", file);
  run("run", "publint", file, "--strict");
  run("run", "attw", "--profile", "esm-only", file);
} finally {
  rmSync(dir, { recursive: true, force: true });
}
