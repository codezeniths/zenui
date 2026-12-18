import { promisify } from "node:util";
import { execFile, execFileSync } from "node:child_process";
import {
  cpSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { serve, file } from "bun";
import assert from "node:assert/strict";

const root = mkdtempSync(join(tmpdir(), "zenui-"));
const write = (path, text) => {
  const file = join(root, path);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, text);
};
const json = (path, data) =>
  write(path + "/package.json", JSON.stringify(data));
const run = (cwd, ...args) =>
  execFileSync(process.execPath, args, {
    cwd: join(root, cwd),
    stdio: "inherit",
    env: { ...process.env, NEXT_TELEMETRY_DISABLED: "1" },
  });
const peers = { react: "19.3.1", "react-dom": "19.3.1", tailwindcss: "4.3.5" };
const probe = `"use client";
import { useTheme } from "@codezeniths/zenui/theme";
export default function Probe(){
 const {theme,resolvedMode,toggleMode}=useTheme();
 return <button className="bg-primary p-[37px]" onClick={toggleMode}>{theme+" "+resolvedMode}</button>;
}`;
async function check(folder) {
  const server = serve({
    hostname: "127.0.0.1",
    port: 0,
    fetch(request) {
      const path = new URL(request.url).pathname;
      if (path.includes("..")) return new Response(null, { status: 400 });
      return new Response(
        file(join(root, folder, path === "/" ? "index.html" : path)),
      );
    },
  });
  try {
    const result = await promisify(execFile)("node", [
      "scripts/check-browser.mjs",
      server.url.href,
      folder,
    ]);
    console.log(result.stdout);
  } finally {
    server.stop(true);
  }
}
try {
  const pkg = JSON.parse(readFileSync("package.json", "utf8"));
  const archive = join(root, "zenui.tgz");
  execFileSync(process.execPath, ["pm", "pack", "--filename", archive]);
  json("vite-app", {
    private: true,
    type: "module",
    dependencies: {
      ...peers,
      [pkg.name]: "file:../zenui.tgz",
      vite: "8.4.4",
      "@tailwindcss/vite": "4.3.5",
    },
  });
  write(
    "vite-app/vite.config.js",
    'import tailwind from "@tailwindcss/vite"; export default {plugins:[tailwind()],oxc:{jsx:{runtime:"automatic"}}};',
  );
  write(
    "vite-app/index.html",
    '<div id="app"></div><script type="module" src="./main.jsx"></script>',
  );
  write("vite-app/probe.jsx", probe);
  write(
    "vite-app/main.jsx",
    `import {createRoot} from "react-dom/client";
 import {ThemeProvider} from "@codezeniths/zenui/theme";
 import "@codezeniths/zenui/styles/globals.css";
 import Probe from "./probe";
 createRoot(document.getElementById("app")).render(<ThemeProvider><Probe/></ThemeProvider>);`,
  );
  run("vite-app", "install");
  run("vite-app", "run", "vite", "build");
  await check("vite-app/dist");
  json("workspace", { private: true, workspaces: ["ui", "web"] });
  const {
    name,
    version,
    exports,
    dependencies,
    peerDependencies,
    peerDependenciesMeta,
    sideEffects,
  } = pkg;
  json("workspace/ui", {
    name,
    version,
    exports,
    dependencies,
    peerDependencies,
    peerDependenciesMeta,
    sideEffects,
    type: "module",
  });
  cpSync("dist", join(root, "workspace/ui/dist"), { recursive: true });
  json("workspace/web", {
    name: "web",
    private: true,
    dependencies: {
      ...peers,
      [name]: "workspace:*",
      next: "16.5.3",
      "@tailwindcss/postcss": "4.3.5",
      postcss: "8.5.35",
    },
  });
  write("workspace/web/next.config.mjs", 'export default {output:"export"};');
  write(
    "workspace/web/postcss.config.mjs",
    'export default {plugins:{"@tailwindcss/postcss":{}}};',
  );
  write(
    "workspace/web/app/globals.css",
    '@import "@codezeniths/zenui/styles/globals.css";',
  );
  write(
    "workspace/web/app/layout.jsx",
    `import "./globals.css";
 import {ThemeProvider} from "@codezeniths/zenui/theme";
 import {ThemeScript} from "@codezeniths/zenui/theme/script";
 import {DEFAULT_THEME} from "@codezeniths/zenui/theme/themes";
 export default function Layout({children}) {
 return <html lang="en" suppressHydrationWarning><head><ThemeScript/></head>
 <body><ThemeProvider defaultTheme={DEFAULT_THEME}>{children}</ThemeProvider></body></html>
 }`,
  );
  write("workspace/web/app/probe.jsx", probe);
  write(
    "workspace/web/app/page.jsx",
    'import Probe from "./probe";export default function Page(){return <Probe/>}',
  );
  run("workspace", "install");
  run("workspace/web", "run", "next", "build");
  assert.match(
    readFileSync(join(root, "workspace/web/out/index.html"), "utf8"),
    /onyx light/,
  );
  await check("workspace/web/out");
} finally {
  rmSync(root, { recursive: true, force: true, maxRetries: 3 });
}
