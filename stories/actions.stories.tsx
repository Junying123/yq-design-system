import type { Meta, StoryObj } from "@storybook/react-vite"
import { ButtonWithIcon, WhatsAppIcon } from "../components"

const meta = {
  title: "Components/Button",
  component: ButtonWithIcon,
  args: { children: "Send enquiry" },
  parameters: { docs: { description: { component: "The main action, a pill with a round icon. Start the label with a verb, and use one main button in each section." } } },
} satisfies Meta<typeof ButtonWithIcon>
export default meta
type Story = StoryObj<typeof meta>

export const Main: Story = {}
export const OnNavy: Story = {
  args: { children: "Request a quote", variant: "secondary" },
  decorators: [(Story) => <div className="on-navy" style={{ padding: 32, background: "var(--yq-color-navy)" }}><Story /></div>],
}
export const WhatsApp: Story = { name: "WhatsApp", args: { children: "Chat on WhatsApp", variant: "secondary", icon: WhatsAppIcon } }
export const Disabled: Story = { args: { disabled: true } }
