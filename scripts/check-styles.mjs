import { globSync, readFileSync, existsSync, readdirSync } from "node:fs";
import { resolve, relative, dirname } from "node:path";
import ts from "typescript";
import postcss from "postcss";
import { __unstable__loadDesignSystem as load } from "@tailwindcss/node";
import { THEME_IDS } from "../src/theme/themes.ts";
import { palette } from "./check-tokens.mjs";

const read = (p) => readFileSync(p, "utf8");
const design = await load(read("src/styles/globals.css"), {
  base: resolve("src/styles"),
});
const banned = new RegExp(
  "\\b(" +
    [...THEME_IDS, "zenui", "codezeniths", "nexync", "vererafy"].join("|") +
    ")\\b",
  "i",
);
const variables = new Set();
for (const path of globSync("src/styles/*.css"))
  postcss.parse(read(path)).walkDecls(/^--/, (d) => {
    variables.add(d.prop);
  });
const SEMANTIC_HTML_RULES = {
  h1: {
    use: "Typography (H1 / Display)",
    allow: /^src\/components\/primitives\/typography\//,
  },
  h2: {
    use: "Typography (H2)",
    allow: /^src\/components\/primitives\/typography\//,
  },
  h3: {
    use: "Typography (H3)",
    allow: /^src\/components\/primitives\/typography\//,
  },
  h4: {
    use: "Typography (H4)",
    allow: /^src\/components\/primitives\/typography\//,
  },
  h5: {
    use: "Typography (H5)",
    allow: /^src\/components\/primitives\/typography\//,
  },
  h6: {
    use: "Typography (H6)",
    allow: /^src\/components\/primitives\/typography\//,
  },
  p: {
    use: "Typography (Paragraph / Lead)",
    allow: /^src\/components\/primitives\/typography\//,
  },
  small: {
    use: "Typography (Fineprint)",
    allow: /^src\/components\/primitives\/typography\//,
  },
  code: {
    use: "Typography (Code)",
    allow: /^src\/components\/primitives\/typography\//,
  },
  kbd: {
    use: "Typography (Kbd)",
    allow: /^src\/components\/primitives\/typography\//,
  },
  blockquote: {
    use: "Typography (Blockquote)",
    allow: /^src\/components\/primitives\/typography\//,
  },
  strong: {
    use: "Typography (weight='bold')",
    allow: /^src\/components\/primitives\/typography\//,
  },
  b: {
    use: "Typography (weight='bold')",
    allow: /^src\/components\/primitives\/typography\//,
  },
  em: {
    use: "Typography (italic)",
    allow: /^src\/components\/primitives\/typography\//,
  },
  i: {
    use: "Typography (italic)",
    allow: /^src\/components\/primitives\/typography\//,
  },
  u: {
    use: "Typography (underline='always')",
    allow: /^src\/components\/primitives\/typography\//,
  },
  s: {
    use: "Typography (as='s')",
    allow: /^src\/components\/primitives\/typography\/(?!widgets\/|stories\/)/,
  },
  mark: {
    use: "Typography (as='mark')",
    allow: /^src\/components\/primitives\/typography\/(?!widgets\/|stories\/)/,
  },
  del: {
    use: "Typography",
    allow: /^src\/components\/primitives\/typography\//,
  },
  ins: {
    use: "Typography",
    allow: /^src\/components\/primitives\/typography\//,
  },
  cite: {
    use: "Typography",
    allow: /^src\/components\/primitives\/typography\//,
  },
  q: {
    use: "Typography (Blockquote)",
    allow: /^src\/components\/primitives\/typography\//,
  },
  sub: {
    use: "Typography",
    allow: /^src\/components\/primitives\/typography\//,
  },
  sup: {
    use: "Typography",
    allow: /^src\/components\/primitives\/typography\//,
  },
  span: {
    use: "Typography (Text / Subtext / Caption)",
    allow: /^src\/components\/primitives\/typography\//,
  },
  label: {
    use: "Label (@/components/fields/label)",
    allow:
      /^src\/components\/(?:fields\/(?:label|field)|primitives\/typography)\//,
  },
  button: {
    use: "Button (@/components/primitives/button)",
    allow: /^src\/components\/(?:primitives\/button|controls\/toggle)\//,
  },
  input: {
    use: "Input / Checkbox / RadioGroup / Slider / UploadInput",
    allow:
      /^src\/components\/(?:fields\/(?:input|upload-input|search-input|phone-input|otp-input)|controls\/(?:checkbox|radio|slider))\//,
  },
  textarea: {
    use: "Textarea (@/components/fields/textarea)",
    allow: /^src\/components\/fields\/textarea\//,
  },
  select: {
    use: "Select (@/components/controls/select)",
    allow: /^src\/components\/controls\/select\//,
  },
  option: {
    use: "Select (@/components/controls/select)",
    allow: /^src\/components\/controls\/select\//,
  },
  optgroup: {
    use: "Select (@/components/controls/select)",
    allow: /^src\/components\/controls\/select\//,
  },
  form: {
    use: "Form (@/components/fields/form)",
    allow: /^src\/components\/fields\/form\//,
  },
  fieldset: {
    use: "FieldSet (@/components/fields/field)",
    allow: /^src\/components\/fields\/field\//,
  },
  legend: {
    use: "FieldLegend or Typography",
    allow: /^src\/components\/(?:fields\/field|primitives\/typography)\//,
  },
  output: {
    use: "Typography (variant='data')",
    allow: /^src\/components\/primitives\/typography\//,
  },
  hr: {
    use: "Separator (@/components/primitives/separator)",
    allow: /^src\/components\/primitives\/separator\//,
  },
  progress: {
    use: "Progress (@/components/feedback/progress)",
    allow: /^src\/components\/feedback\/(?:progress|circular-progress)\//,
  },
  meter: {
    use: "Progress (@/components/feedback/progress)",
    allow: /^src\/components\/feedback\/(?:progress|circular-progress)\//,
  },
  table: {
    use: "Table (@/components/panels/table)",
    allow: /^src\/components\/panels\/table\//,
  },
  thead: {
    use: "Table (@/components/panels/table)",
    allow: /^src\/components\/panels\/table\//,
  },
  tbody: {
    use: "Table (@/components/panels/table)",
    allow: /^src\/components\/panels\/table\//,
  },
  tfoot: {
    use: "Table (@/components/panels/table)",
    allow: /^src\/components\/panels\/table\//,
  },
  tr: {
    use: "Table (@/components/panels/table)",
    allow: /^src\/components\/panels\/table\//,
  },
  th: {
    use: "Table (@/components/panels/table)",
    allow: /^src\/components\/panels\/table\//,
  },
  td: {
    use: "Table (@/components/panels/table)",
    allow: /^src\/components\/panels\/table\//,
  },
  caption: {
    use: "Table (@/components/panels/table)",
    allow: /^src\/components\/panels\/table\//,
  },
  details: {
    use: "Collapsible / Accordion",
    allow: /^src\/components\/panels\/(?:collapsible|accordion)\//,
  },
  summary: {
    use: "Collapsible / Accordion",
    allow: /^src\/components\/panels\/(?:collapsible|accordion)\//,
  },
  dialog: {
    use: "Dialog / AlertDialog",
    allow: /^src\/components\/overlay\/(?:dialog|alert-dialog)\//,
  },
  nav: {
    use: "Nav / NavigationMenu / Breadcrumb / Pagination",
    allow:
      /^src\/components\/navigation\/(?:nav|navigation-menu|breadcrumb|pagination)\//,
  },
  a: {
    use: "Typography or Button with asChild",
    allow:
      /^src\/components\/navigation\/(?:nav|navigation-menu|breadcrumb|pagination)\/(?!widgets\/|effects\/|stories\/)/,
  },
  img: {
    use: "Avatar (@/components/primitives/avatar)",
    allow:
      /^src\/components\/(?:primitives\/avatar|layout\/aspect-ratio|panels\/carousel)\//,
  },
};

function hasAttr(opening, attrName, literalValue) {
  return opening.attributes.properties.some((prop) => {
    if (!ts.isJsxAttribute(prop) || prop.name.getText() !== attrName)
      return false;
    if (literalValue === undefined) return true;
    if (!prop.initializer) return literalValue === true;
    if (ts.isStringLiteral(prop.initializer))
      return prop.initializer.text === String(literalValue);
    if (ts.isJsxExpression(prop.initializer) && prop.initializer.expression)
      return (
        prop.initializer.expression.kind ===
        (literalValue ? ts.SyntaxKind.TrueKeyword : ts.SyntaxKind.FalseKeyword)
      );
    return false;
  });
}

function insideAsChild(node) {
  let curr = ts.isJsxOpeningElement(node) ? node.parent?.parent : node.parent;
  while (curr) {
    if (ts.isJsxElement(curr)) {
      return hasAttr(curr.openingElement, "asChild", true);
    }
    if (ts.isJsxExpression(curr) || ts.isParenthesizedExpression(curr)) {
      curr = curr.parent;
      continue;
    }
    return false;
  }
  return false;
}

function insideCva(node, source) {
  let curr = node.parent;
  while (curr) {
    if (ts.isCallExpression(curr) && curr.expression.getText(source) === "cva")
      return true;
    curr = curr.parent;
  }
  return false;
}

const failures = [];
const slash = (p) => p.replaceAll("\\", "/");
const componentVarsCache = new Map();
function getComponentVars(compDir) {
  let cached = componentVarsCache.get(compDir);
  if (cached) return cached;
  cached = new Set();
  if (existsSync(compDir)) {
    for (const file of globSync(`${compDir}/**/*.{ts,tsx}`)) {
      const normalized = slash(file);
      if (
        normalized.includes("/stories/") ||
        normalized.includes("/__tests__/") ||
        normalized.includes("/_shared/")
      )
        continue;
      for (const m of read(file).matchAll(/["'](--[\w-]+)["']\s*:/g)) {
        cached.add(m[1]);
      }
    }
  }
  componentVarsCache.set(compDir, cached);
  return cached;
}
const role =
  /^(?:bg|text|border|ring|outline|fill|stroke|from|via|to|placeholder|accent|caret|decoration)-/;
const raw =
  /(?:#[a-f\d]{3,8}\b|\b(?:rgba?|hsla?|oklch|oklab|lab|lch|hwb|color|(?:linear|conic|radial)-gradient)\s*\()/i;
export function audit(path, text) {
  const failures = [];
  const normalizedPath = slash(path);
  const report = (msg) => failures.push(normalizedPath + " " + msg);
  const css = path.endsWith(".css");
  const ownClasses = new Set(
    [...text.matchAll(/["']?(--[\w-]+)["']?\s*:/g)].map((m) => m[1]),
  );
  if (css && !normalizedPath.includes("/_shared/")) {
    const match = normalizedPath.match(
      /^(src\/components\/[a-z0-9-]+\/[a-z0-9-]+)\//,
    );
    if (match) {
      for (const v of getComponentVars(match[1])) ownClasses.add(v);
    }
  }
  const literal = (value) => {
    if (raw.test(value) || banned.test(value) || /data-theme/.test(value))
      report("forbidden literal " + value.slice(0, 90));
    for (const [, v] of value.matchAll(/var\(\s*(--[\w-]+)/g))
      if (!variables.has(v) && !ownClasses.has(v) && !/^--radix-/.test(v))
        report("unknown token " + v);
  };
  function classes(value, strict) {
    const tokens = value.trim().split(/\s+/);
    for (const candidate of tokens) {
      const name = candidate.split(":").pop().replace(/^!|!$/g, "");
      if (
        !name ||
        /^(group|peer)(\/[-\w]+)?$/.test(name) ||
        /^zen-[\w-]+$/.test(name)
      )
        continue;
      if (
        !strict &&
        !role.test(name) &&
        !/^(?:z-|font-|shadow-|rounded-|typography-|[mp][xytrbl]?-[\d[])/.test(
          name,
        )
      )
        continue;
      const output = design.candidatesToCss([candidate])[0];
      if (
        !output ||
        /\[|\(--/.test(name) ||
        /var\(--color-/.test(output) ||
        /(?:^|-)gradient|^bg-(linear|radial|conic)/.test(name) ||
        /^(-?z-\d|shadow(?!-(float|dialog|none)$)|bg-gradient)/.test(name) ||
        (role.test(name) &&
          (/\bdark:/.test(candidate) ||
            name.includes("/") ||
            /-(black|white)$/.test(name))) ||
        (/font-family:/.test(output) &&
          !/^(font-(sans|serif|mono)|typography-[a-z0-9-]+)$/.test(name))
      )
        report("unknown or prohibited utility " + candidate);
    }
    const bg = tokens.find((t) => t.startsWith("bg-"))?.slice(3);
    if (bg && palette.has(bg)) {
      const fg = tokens.filter(
        (t) => t.startsWith("text-") && palette.has(t.slice(5)),
      );
      const expected =
        bg === "background"
          ? "foreground"
          : bg.endsWith("-subtle") || bg.endsWith("-muted")
            ? bg.replace(/-(subtle|muted)$/, "-ink")
            : bg.replace(/-emphasis$/, "") + "-foreground";
      for (const c of fg)
        if (
          !c.startsWith("text-" + expected) &&
          !/(inset|highlight|scrim)$/.test(bg)
        )
          report("check foreground " + c + " on " + bg);
    }
  }
  if (css) {
    const root = postcss.parse(text);
    root.walkRules((r) => literal(r.selector));
    root.walkAtRules("apply", (r) => classes(r.params, true));
    root.walkDecls((d) => {
      literal(d.value);
      if (
        /^border(?:-(top|bottom|left|right))?$/.test(d.prop) &&
        /\b(?:black|white|red|blue|green|gray|grey|orange|purple|pink|yellow)\b/i.test(
          d.value,
        )
      )
        report("raw border color");
      if (
        /^(color|background.*|border.*color|fill|stroke|box-shadow|text-shadow|font-family|z-index)$/.test(
          d.prop,
        ) &&
        !/^var\(|^(none|inherit|currentColor|transparent)$/.test(d.value)
      )
        report("use tokens for " + d.prop);
    });
    return failures;
  }
  const source = ts.createSourceFile(path, text, ts.ScriptTarget.Latest, true);
  const scanner = ts.createScanner(
    ts.ScriptTarget.Latest,
    false,
    ts.LanguageVariant.TSX,
    text,
  );
  for (
    let tok = scanner.scan();
    tok !== ts.SyntaxKind.EndOfFileToken;
    tok = scanner.scan()
  ) {
    if (
      tok === ts.SyntaxKind.SingleLineCommentTrivia ||
      tok === ts.SyntaxKind.MultiLineCommentTrivia
    ) {
      const comment = scanner.getTokenText();
      if (banned.test(comment))
        report("forbidden literal in comment " + comment.slice(0, 90));
    }
  }
  const scene = normalizedPath.startsWith("src/storybook/scenes/");
  const story = normalizedPath.includes("/stories/");
  const effect = !story && /\/effects\/[^/]+$/.test(normalizedPath);
  const base = /src\/components\/[^/]+\/[^/]+\/[^/]+$/.test(normalizedPath);
  const componentFile = normalizedPath.startsWith("src/components/");
  const isStageFile =
    normalizedPath.startsWith("src/components/_shared/stage/") ||
    normalizedPath === "src/storybook/scenes/presentation-stage.stories.tsx";
  const parts = normalizedPath.split("/");
  let titled = false;
  let hasHelper = false;
  const topLevelStory =
    /\/stories\/(base|effects|widgets|showcase)\.stories\.tsx$/.test(
      normalizedPath,
    );
  const nestedStory =
    /\/stories\/(effects|widgets)\/[a-z0-9-]+\.stories\.tsx$/.test(
      normalizedPath,
    );
  if (
    story &&
    /\.stories\./.test(normalizedPath) &&
    !topLevelStory &&
    !nestedStory
  )
    report("invalid story file name");

  function visit(node) {
    if (componentFile && !story && !isStageFile) {
      if (ts.isExportDeclaration(node) && !node.exportClause) {
        report("forbidden wildcard export; use explicit named exports");
      }
      if (
        ts.isCallExpression(node) &&
        node.expression.getText(source) === "Object.assign" &&
        node.arguments.length >= 2 &&
        /^[A-Z]/.test(node.arguments[0].getText(source))
      ) {
        report("forbidden composite Object.assign pattern");
      }
      if (
        ts.isBinaryExpression(node) &&
        node.operatorToken.kind === ts.SyntaxKind.EqualsToken &&
        ts.isPropertyAccessExpression(node.left) &&
        /^[A-Z]/.test(node.left.expression.getText(source))
      ) {
        report(
          "forbidden composite property attachment " +
            node.left.getText(source),
        );
      }
    }
    if (
      !isStageFile &&
      (ts.isJsxOpeningElement(node) || ts.isJsxSelfClosingElement(node))
    ) {
      const rawTag = node.tagName.getText(source);
      const tag = rawTag.startsWith("motion.") ? rawTag.slice(7) : rawTag;
      const semanticRule = SEMANTIC_HTML_RULES[tag];
      if (semanticRule) {
        const isOwner =
          !story && !scene && semanticRule.allow.test(normalizedPath);
        const isDecorativeSpan =
          tag === "span" &&
          !story &&
          !scene &&
          hasAttr(node, "aria-hidden", true);
        const isAsChildAnchor = tag === "a" && insideAsChild(node);
        if (!isOwner && !isDecorativeSpan && !isAsChildAnchor) {
          report(
            "forbidden raw HTML <" + rawTag + ">; use " + semanticRule.use,
          );
        }
      }
    }
    if (ts.isJsxAttribute(node) && node.name.getText(source) === "data-theme")
      report("theme-specific selector");
    if (
      ts.isPropertyAssignment(node) &&
      /^(color|backgroundColor|background|borderColor|fill|stroke|boxShadow|fontFamily|zIndex)$/.test(
        node.name.getText(source),
      ) &&
      ts.isStringLiteral(node.initializer) &&
      !/^(var\(|currentColor$|inherit$|none$|transparent$)/.test(
        node.initializer.text,
      ) &&
      !insideCva(node, source)
    )
      report("inline design value");

    if (ts.isStringLiteralLike(node)) {
      const p = node.parent;
      if (
        ts.isImportDeclaration(p) ||
        ts.isExportDeclaration(p) ||
        (ts.isCallExpression(p) &&
          (p.expression.kind === ts.SyntaxKind.ImportKeyword ||
            p.expression.getText(source) === "require"))
      ) {
        if (!node.text.startsWith(".") && !node.text.startsWith("#")) return;
        const target = slash(
          relative(
            ".",
            resolve(
              node.text.startsWith("#components/")
                ? "src/components"
                : node.text.startsWith("#lib/")
                  ? "src/lib"
                  : node.text.startsWith("#theme/")
                    ? "src/theme"
                    : node.text.startsWith("#storybook/")
                      ? "src/storybook"
                      : node.text.startsWith("#.storybook/")
                        ? ".storybook"
                        : dirname(path),
              node.text
                .replace(/^#(?:components|lib|theme|storybook)\//, "")
                .replace(/^#\.storybook\//, ""),
            ),
          ),
        );
        if (
          ts.isImportDeclaration(p) &&
          /^src\/storybook\/title(?:\.[jt]s)?$/.test(target)
        ) {
          const imports = p.importClause?.namedBindings;
          hasHelper =
            !!imports &&
            ts.isNamedImports(imports) &&
            imports.elements.some(
              (i) => i.name.text === "title" && !i.propertyName,
            );
        }
        if (
          (!story && /\/stories(\/|$)/.test(target)) ||
          (base && /\/(effects|widgets)(\/|$)/.test(target)) ||
          (effect && /\/(effects|widgets)\/(?!_shared\/)/.test(target)) ||
          (!story &&
            !scene &&
            (target.startsWith("src/storybook/") ||
              (/^src\/components\/_shared\/stage(\/|$)/.test(target) &&
                !path.startsWith("src/components/_shared/stage/"))))
        )
          report("invalid dependency " + node.text);
      } else {
        literal(node.text);
        const isTitleArg =
          story &&
          ts.isCallExpression(p) &&
          p.expression.getText(source) === "title";
        const explicit =
          (ts.isJsxAttribute(p) && p.name.getText(source) === "className") ||
          (ts.isCallExpression(p) &&
            ["cn", "clsx", "cva"].includes(p.expression.getText(source))) ||
          (ts.isJsxExpression(p) &&
            p.parent?.name?.getText(source) === "className");
        if (!isTitleArg && (!ts.isJsxAttribute(p) || explicit))
          classes(node.text, explicit);
      }
    }
    if (ts.isJsxText(node)) literal(node.text);
    if (
      ts.isTemplateExpression(node) &&
      /(className|cn\(|clsx\()/.test(
        node.parent.parent.getText(source).slice(0, 100),
      )
    )
      report("use static class maps");
    if (
      story &&
      ts.isPropertyAssignment(node) &&
      node.name.getText(source) === "title" &&
      ts.isObjectLiteralExpression(node.parent) &&
      (ts.isExportAssignment(node.parent.parent) ||
        (ts.isCallExpression(node.parent.parent) &&
          node.parent.parent.expression.getText(source).endsWith(".meta")))
    )
      report("handwritten title");
    if (
      story &&
      ts.isCallExpression(node) &&
      node.expression.getText(source) === "title" &&
      ts.isSpreadAssignment(node.parent)
    ) {
      const args = node.arguments.map((arg) =>
        ts.isStringLiteral(arg) ? arg.text : "",
      );
      if (nestedStory) {
        const [d, c, k, s] = args;
        const folder = parts.at(-2);
        const expectedKind = folder === "effects" ? "Effects" : "Widgets";
        const stem = parts.at(-1).replace(/\.stories\.tsx$/, "");
        titled =
          args.length === 4 &&
          d === parts[2] &&
          c === parts[3] &&
          k === expectedKind &&
          s === stem;
      } else if (topLevelStory) {
        const [d, c, k] = args;
        const kind = parts.at(-1).split(".")[0];
        titled =
          args.length === 3 &&
          d === parts[2] &&
          c === parts[3] &&
          k === kind[0].toUpperCase() + kind.slice(1);
      }
    }
    ts.forEachChild(node, visit);
  }
  visit(source);
  if (story && path.endsWith(".stories.tsx") && (!titled || !hasHelper))
    report("use ...title(domain, component, kind) matching the story path");
  return failures;
}
for (const path of globSync("src/**/*.{ts,tsx,js,jsx,css}")) {
  const p = slash(path);
  if (
    !p.includes("/stories/") &&
    /\b(?:from|import)\s*[( ]?["'][^"']*\/stories\//.test(read(p))
  )
    failures.push(p + " imports a story");
  if (
    (p.startsWith("src/components/") ||
      p.startsWith("src/storybook/scenes/")) &&
    !p.includes("/__tests__/")
  )
    failures.push(...audit(p, read(p)));
}
const requireBaseStories =
  process.argv.includes("--require-base-stories") ||
  process.env.ZENUI_REQUIRE_BASE_STORIES === "1";
const requireShowcase =
  process.argv.includes("--require-showcase") ||
  process.env.ZENUI_REQUIRE_SHOWCASE === "1";

for (const path of globSync("src/components/*/*/index.ts")) {
  if (/[/\\]_shared[/\\]/.test(path)) continue;
  const dir = dirname(path);
  for (const kind of ["base", "showcase"]) {
    const folder = dir + "/" + kind;
    const required =
      (kind === "base" && requireBaseStories) ||
      (kind === "showcase" && requireShowcase) ||
      (existsSync(folder) &&
        readdirSync(folder).some((f) => /^[^_].*\.tsx$/.test(f)));
    if (
      (required || (kind !== "base" && kind !== "showcase")) &&
      required !== existsSync(dir + "/stories/" + kind + ".stories.tsx")
    )
      failures.push(dir + " check stories for " + kind);
  }
}
if (failures.length) throw Error(failures.join("\n"));
console.log("Component rules passed");
