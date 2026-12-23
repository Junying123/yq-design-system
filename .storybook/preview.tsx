import type { Preview } from "@storybook/react-vite"
import "@fontsource-variable/noto-sans-sc"
import "../styles/index.css"
import "../docs/docs.css"
import theme from "./theme"

const preview: Preview = {
  tags: ["autodocs"],
  parameters: {
    docs: { theme },
    a11y: { test: "error" },
  },
}
export default preview
