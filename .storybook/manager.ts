import { addons } from "storybook/manager-api"
import { manager } from "./theme"

addons.setConfig({
  theme: manager,
  sidebar: { showRoots: true },
})
