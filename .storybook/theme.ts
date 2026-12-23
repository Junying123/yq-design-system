import { create } from "storybook/theming"
import tokens from "../tokens/dist/tokens.json"

export default create({
  base: "light",
  brandTitle: "YQ design system",
  brandImage: "./logos/yq-logo-color.svg",
  brandUrl: "./",
  fontBase: tokens["yq-font-body"],
  colorPrimary: tokens["yq-color-navy"],
  colorSecondary: tokens["yq-color-navy"],
  appBg: tokens["yq-color-frost"],
  appBorderColor: tokens["yq-color-line"],
  textColor: tokens["yq-color-navy"],
})
