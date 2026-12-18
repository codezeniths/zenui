import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";

const git = (...args) => execFileSync("git", args, { encoding: "utf8" }).trim();
const { version } = JSON.parse(readFileSync("package.json", "utf8"));
const tag = "v" + version;
function check() {
  if (git("status", "--porcelain")) throw Error("Working tree is dirty");
  if (
    (process.env.GITHUB_REF && process.env.GITHUB_REF !== "refs/tags/" + tag) ||
    !git("tag", "--points-at", "HEAD").split(/\r?\n/).includes(tag)
  ) {
    throw Error("Expected HEAD tagged " + tag);
  }
}
check();
execFileSync(process.execPath, ["run", "verify"], { stdio: "inherit" });
check();
