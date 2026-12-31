import { existsSync, globSync, readFileSync, writeFileSync } from "node:fs";
import { format, resolveConfig } from "prettier";

const reserved = new Set(["theme", "hooks", "utils", "styles", "package.json"]);

const entries = {
  "./package.json": "./package.json",
};

const componentFiles = globSync("src/components/*/*/index.ts")
  .map((p) => p.replaceAll("\\", "/"))
  .filter((p) => !p.includes("/_shared/"))
  .sort();

for (const file of componentFiles) {
  const match = /^src\/components\/([^/]+)\/([^/]+)\/index\.ts$/.exec(file);
  if (!match) continue;
  const [, domain, slug] = match;
  if (!slug || reserved.has(slug) || !/^[a-z][a-z0-9-]*$/.test(slug)) {
    throw new Error("Invalid or reserved component name: " + slug);
  }
  const key = "./" + slug;
  if (key in entries) {
    throw new Error("Duplicate public entry: " + key);
  }
  entries[key] = "./" + file;

  const extraFiles = globSync(
    `src/components/${domain}/${slug}/{effects,widgets}/*.tsx`,
  )
    .map((p) => p.replaceAll("\\", "/"))
    .filter((p) => {
      const base = p.split("/").at(-1) ?? "";
      return !base.startsWith("_") && base !== "index.tsx";
    })
    .sort();

  for (const extra of extraFiles) {
    const extraMatch =
      /^src\/components\/[^/]+\/[^/]+\/(?:effects|widgets)\/([^/]+)\.tsx$/.exec(
        extra,
      );
    if (!extraMatch) continue;
    const name = extraMatch[1];
    if (!name || !/^[a-z][a-z0-9-]*$/.test(name)) {
      throw new Error("Invalid effect or widget name: " + extra);
    }
    const flatKey = `./${slug}/${name}`;
    if (flatKey in entries) {
      throw new Error("Duplicate public entry: " + flatKey);
    }
    entries[flatKey] = "./" + extra;
  }
}

entries["./theme"] = "./src/theme/theme-provider.tsx";
entries["./theme/script"] = "./src/theme/theme-script.tsx";
entries["./theme/themes"] = "./src/theme/themes.ts";
entries["./styles/globals.css"] = "./src/styles/globals.css";
entries["./styles/fonts.css"] = "./src/styles/fonts.css";

for (const target of Object.values(entries)) {
  if (!existsSync(target)) {
    throw new Error("Missing export target: " + target);
  }
}

const pkgPath = "package.json";
const raw = readFileSync(pkgPath, "utf8");
const pkg = JSON.parse(raw);
pkg.exports = entries;

const formatted = await format(JSON.stringify(pkg, null, 2) + "\n", {
  ...(await resolveConfig(pkgPath)),
  filepath: pkgPath,
});

if (process.argv.includes("--check")) {
  if (formatted !== raw.replaceAll("\r\n", "\n")) {
    throw new Error(
      "package.json exports are out of date. Run bun run generate:exports.",
    );
  }
} else {
  writeFileSync(pkgPath, formatted);
}
