// Builds every output of the design tokens from tokens/tokens.json:
//   tokens/dist/tokens.css   CSS custom properties (--yq-*) for any project
//   tokens/dist/tokens.json  flat, resolved values for scripts, PDFs and emails
//   styles/theme.css         Tailwind @theme for the React components
// `node tokens/build.mjs --check` writes nothing and fails if any output is out of date.
import {readFileSync, writeFileSync, mkdirSync, existsSync} from "node:fs";
import {dirname} from "node:path";

const SOURCE = "tokens/tokens.json";
const check = process.argv.includes("--check");

const source = JSON.parse(readFileSync(SOURCE, "utf8"));

// Shorter CSS names: color.palette.navy -> color-navy, color.text.default -> color-text, font.size.base -> text-base.
const RENAME = [["font.family.", "font."], ["font.size.", "text."], ["font.weight.", "weight."], ["font.line-height.", "leading."],
  ["font.tracking.", "tracking."], ["motion.duration.", "duration."], ["motion.ease.", "ease."], ["color.palette.", "color."]];
const cssName = (path) => {
  let p = path;
  for (const [from, to] of RENAME) if (p.startsWith(from)) { p = to + p.slice(from.length); break; }
  return "--yq-" + p.split(".").filter((s) => s !== "default").join("-");
};

// Flatten to [{path, type, value, description, lang}] in source order.
const tokens = [];
(function walk(node, path, type) {
  if (node && typeof node === "object" && "$value" in node) {
    tokens.push({path: path.join("."), type, value: node.$value, description: node.$description ?? "", lang: node.$extensions?.["yq.lang"] ?? {}});
    return;
  }
  for (const [key, child] of Object.entries(node)) {
    if (key.startsWith("$")) continue;
    walk(child, [...path, key], child.$type ?? type);
  }
})(source, [], undefined);

const byPath = new Map(tokens.map((t) => [t.path, t]));
const names = new Map();
for (const t of tokens) {
  t.name = cssName(t.path);
  if (names.has(t.name)) throw new Error(`${t.path} and ${names.get(t.name)} both become ${t.name}`);
  names.set(t.name, t.path);
}
const REF = /^\{([^}]+)\}$/;
const resolve = (value, seen = []) => {
  const m = typeof value === "string" && value.match(REF);
  if (!m) return String(value);
  if (seen.includes(m[1])) throw new Error(`Circular reference: ${[...seen, m[1]].join(" -> ")}`);
  const target = byPath.get(m[1]);
  if (!target) throw new Error(`Unknown reference {${m[1]}}`);
  return resolve(target.value, [...seen, m[1]]);
};
// In CSS a reference stays a var(), so changing a palette colour flows through at runtime.
const cssValue = (value) => {
  const m = typeof value === "string" && value.match(REF);
  return m ? `var(${byPath.get(m[1]).name})` : String(value);
};
for (const t of tokens) t.resolved = resolve(t.value);

// Per-language overrides, e.g. Chinese pages use Noto Sans SC for body and headings.
const langBlocks = {};
for (const t of tokens) for (const [lang, value] of Object.entries(t.lang)) (langBlocks[lang] ??= []).push(`${t.name}:${cssValue(value)}`);

const cssBlock = [
  `:root{${tokens.map((t) => `${t.name}:${cssValue(t.value)}`).join(";")}}`,
  ...Object.entries(langBlocks).map(([lang, decls]) => `html[lang="${lang}"]{${decls.join(";")}}`),
].join("\n");

const header = "/* Yi Quan design tokens. Generated from tokens/tokens.json by `npm run tokens`; do not edit. */\n";
const flat = Object.fromEntries(tokens.map((t) => [t.name.slice(2), t.resolved]));

// Tailwind: shadcn names the components already use, plus namespaced yq-* utilities.
// Radius and shadow use yq-* names so Tailwind's own rounded-md, shadow-sm etc. keep their defaults.
const v = (path) => byPath.get(path).resolved;
const theme = {
  "--color-background": v("color.surface.default"),
  "--color-foreground": v("color.text.default"),
  "--color-card": v("color.surface.default"),
  "--color-card-foreground": v("color.text.default"),
  "--color-primary": v("color.action.default"),
  "--color-primary-foreground": v("color.action.text"),
  "--color-secondary": v("color.surface.subtle"),
  "--color-secondary-foreground": v("color.text.default"),
  "--color-muted": v("color.surface.subtle"),
  "--color-muted-foreground": v("color.text.muted"),
  "--color-accent": v("color.surface.subtle"),
  "--color-accent-foreground": v("color.text.default"),
  "--color-destructive": v("color.text.error"),
  "--color-border": v("color.border.default"),
  "--color-input": v("color.border.input"),
  "--color-ring": v("color.focus.ring"),
};
for (const t of tokens) {
  if (t.path.startsWith("color.palette.")) theme[`--color-yq-${t.path.slice(14)}`] = t.resolved;
  else if (t.path.startsWith("radius.")) theme[`--radius-yq-${t.path.slice(7)}`] = t.resolved;
  else if (t.path.startsWith("shadow.")) theme[`--shadow-yq-${t.path.slice(7)}`] = t.resolved;
  else if (t.path.startsWith("font.family.")) theme[`--font-yq-${t.path.slice(12)}`] = t.resolved;
}
const themeCss = header + "@theme {\n" + Object.entries(theme).map(([k, val]) => `  ${k}: ${val};`).join("\n") + "\n}\n";

const outputs = {
  "tokens/dist/tokens.css": header + cssBlock + "\n",
  "tokens/dist/tokens.json": JSON.stringify(flat, null, 2) + "\n",
  "styles/theme.css": themeCss,
};
const stale = [];
for (const [file, content] of Object.entries(outputs)) {
  const current = existsSync(file) ? readFileSync(file, "utf8") : null;
  if (current === content) continue;
  if (check) { stale.push(file); continue; }
  mkdirSync(dirname(file), {recursive: true});
  writeFileSync(file, content);
  console.log("tokens: wrote " + file);
}
if (stale.length) {
  console.error("Out of date with tokens/tokens.json: " + stale.join(", ") + ". Run npm run tokens.");
  process.exit(1);
}
