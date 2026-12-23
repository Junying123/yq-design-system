import { create } from "storybook/theming"
import t from "../tokens/dist/tokens.json"

const shared = {
  brandTitle: "YQ design system",
  brandUrl: "./",
  fontBase: t["yq-font-body"],
  appBorderRadius: 12,
  inputBorderRadius: 8,
}

/** The Storybook frame: navy sidebar and toolbar around a light page. */
export const manager = create({
  ...shared,
  base: "dark",
  brandImage: "./logos/yq-logo-on-navy.svg",
  colorPrimary: t["yq-color-gold"],
  colorSecondary: t["yq-color-gold"],
  appBg: t["yq-color-navy-deep"],
  appContentBg: t["yq-color-navy-deep"],
  appPreviewBg: t["yq-color-white"],
  appBorderColor: "rgba(255,255,255,0.10)",
  barBg: t["yq-color-navy-deep"],
  barTextColor: t["yq-color-mist"],
  barSelectedColor: t["yq-color-gold"],
  barHoverColor: t["yq-color-white"],
  textColor: t["yq-color-white"],
  textMutedColor: "#a9b8d0",
  inputBg: "rgba(255,255,255,0.06)",
  inputBorder: "rgba(255,255,255,0.14)",
  inputTextColor: t["yq-color-white"],
})

/** The documentation pages. */
export const docs = create({
  ...shared,
  base: "light",
  colorPrimary: t["yq-color-navy"],
  colorSecondary: t["yq-color-navy"],
  appBg: t["yq-color-white"],
  appContentBg: t["yq-color-white"],
  appPreviewBg: t["yq-color-white"],
  appBorderColor: t["yq-color-line"],
  textColor: t["yq-color-navy"],
})
