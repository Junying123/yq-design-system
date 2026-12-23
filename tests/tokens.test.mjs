// Guards for the design tokens in tokens/tokens.json. `npm test` first checks the generated files are current.
import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync, readdirSync} from "node:fs";

const tokens = JSON.parse(readFileSync("tokens/dist/tokens.json", "utf8"));

test("components.css and the components use tokens instead of raw hex colours", () => {
  const files = [...readdirSync("components").filter((f) => f.endsWith(".tsx")).map((f) => "components/" + f), "styles/components.css", "styles/blocks.css", ...readdirSync("components/blocks").map((f) => "components/blocks/" + f)];
  for (const file of files) assert.deepEqual(readFileSync(file, "utf8").match(/#[0-9a-f]{3,8}\b/gi) ?? [], [], file);
});

test("every --yq-* variable used in CSS is defined", () => {
  const css = ["styles/components.css", "styles/blocks.css", "docs/docs.css"].map((f) => readFileSync(f, "utf8")).join("");
  const used = [...new Set([...css.matchAll(/var\(--(yq-[a-z0-9-]+)/g)].map((m) => m[1]))];
  assert.deepEqual(used.filter((name) => !(name in tokens)), []);
});

test("logo SVGs use only brand colours, and no fonts or outside links", () => {
  const brand = new Set([tokens["yq-color-navy"], tokens["yq-color-gold"], "#ffffff", "#fff"]);
  for (const file of readdirSync("logos").filter((f) => f.endsWith(".svg"))) {
    const svg = readFileSync("logos/" + file, "utf8");
    const stray = (svg.match(/#[0-9a-f]{3,8}\b/gi) ?? []).filter((h) => !brand.has(h.toLowerCase()));
    assert.deepEqual(stray, [], file);
    assert.doesNotMatch(svg, /<text|href=|<image/, file);
  }
});

const luminance = (hex) => {
  const h = hex.length === 4 ? "#" + [...hex.slice(1)].map((c) => c + c).join("") : hex;
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

test("text and action colour pairs meet WCAG AA contrast (4.5:1)", () => {
  const pairs = [
    ["yq-color-text", "yq-color-surface"], ["yq-color-text", "yq-color-surface-subtle"],
    ["yq-color-text-muted", "yq-color-surface"], ["yq-color-text-muted", "yq-color-surface-subtle"],
    ["yq-color-text-accent", "yq-color-surface"], ["yq-color-text-error", "yq-color-surface"],
    ["yq-color-text-error", "yq-color-surface-error"], ["yq-color-text-success", "yq-color-surface-success"],
    ["yq-color-text-inverse", "yq-color-surface-inverse"], ["yq-color-action-text", "yq-color-action"],
    ["yq-color-action-text", "yq-color-action-hover"],
    ["yq-color-navy-panel", "yq-color-gold-bright"], ["yq-color-text", "yq-color-frost"], ["yq-color-text-inverse", "yq-color-navy-panel"],
  ];
  const failing = pairs.map(([fg, bg]) => [fg, bg, +contrast(tokens[fg], tokens[bg]).toFixed(2)]).filter(([, , ratio]) => ratio < 4.5);
  assert.deepEqual(failing, []);
});

test("focus ring and input borders are visible (3:1 against white)", () => {
  for (const name of ["yq-color-focus-ring", "yq-color-border-input"]) {
    assert.ok(contrast(tokens[name], tokens["yq-color-surface"]) >= 3, name);
  }
});
