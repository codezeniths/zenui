import assert from "node:assert/strict";
import { existsSync, globSync, readFileSync } from "node:fs";
import { resolve, relative } from "node:path";

const read = (file) => readFileSync(file, "utf8");
const client = (text) =>
  /^\s*["']use client["']/.test(
    text.replace(/\/\*[^]*?\*\/|^\s*\/\/.*$/gm, ""),
  );
const checked = new Set();
for (const file of globSync("dist/**/*.mjs")) {
  const code = read(file);
  // Rolldown can omit source maps for pure re-export entries.
  if (!existsSync(file + ".map")) {
    const entry = resolve("src", relative("dist", file)).replace(
      /\.mjs$/,
      ".ts",
    );
    assert(
      file.endsWith("index.mjs") &&
        existsSync(entry) &&
        !client(code) &&
        !client(read(entry)),
      "Missing source map: " + file,
    );
    continue;
  }
  const map = JSON.parse(read(file + ".map"));
  const sources = map.sources
    .map((s) => relative(".", resolve(file, "..", s)))
    .filter((s) => /^src[\\/]/.test(s));
  assert(
    !map.sources.some((s) => /node_modules[/\\](react|react-dom)[/\\]/.test(s)),
    "Bundled React in " + file,
  );
  for (const src of sources) {
    assert.equal(
      client(code),
      client(read(src)),
      "Client boundary mismatch: " + src + " -> " + file,
    );
    checked.add(src);
  }
}
for (const file of globSync("src/**/*.{ts,tsx}", {
  exclude: [
    "**/stories/**",
    "**/__tests__/**",
    "**/*.test.*",
    "**/*.stories.*",
  ],
})) {
  if (client(read(file)))
    assert(checked.has(file), "Missing client output: " + file);
}
const { exports: entries } = JSON.parse(read("package.json"));
for (const entry of Object.values(entries)) {
  for (const path of typeof entry === "string" ? [entry] : Object.values(entry))
    assert(existsSync(path), "Missing export " + path);
}
for (const path of globSync("dist/**/*.{mjs,d.mts}")) {
  assert(
    !/["'](@\/|@codezeniths\/zenui(?:\/|["']))/.test(read(path)),
    "Unresolved internal import in " + path,
  );
}
assert(client(read(entries["./theme"].import)));
assert(!client(read(entries["./theme/themes"].import)));
assert(!client(read(entries["./theme/script"].import)));
