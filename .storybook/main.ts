import type { StorybookConfig } from "@storybook/react-vite"
import tailwindcss from "@tailwindcss/vite"

const config: StorybookConfig = {
  stories: ["../docs/*.mdx", "../stories/*.stories.tsx"],
  addons: ["@storybook/addon-docs", "@storybook/addon-a11y"],
  framework: "@storybook/react-vite",
  staticDirs: [{ from: "../logos", to: "/logos" }, { from: "../fonts", to: "/fonts" }],
  storySorts: [{ order: ["Start here", "Logo", "Colour", "Type and space", "Writing and pictures", "Components", "Blocks", "Pages", "Social"] }],
  core: { disableTelemetry: true },
  viteFinal: (config) => ({ ...config, plugins: [...(config.plugins ?? []), tailwindcss()] }),
}
export default config
