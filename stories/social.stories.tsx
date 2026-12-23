import type { Meta, StoryObj } from "@storybook/react-vite"
import { SocialPost } from "../components"

const meta = {
  title: "Social/Social post",
  component: SocialPost,
  args: {
    headline: "How an enquiry works",
    points: ["You share grade, quantity, port and timing.", "We send you a formal offer.", "Both sides confirm and sign a contract."],
  },
  parameters: { layout: "fullscreen", docs: { description: { component: "A 1080 × 1080px text graphic. Change the words in the controls below." }, story: { inline: true } } },
  decorators: [(Story, context) => (context.viewMode === "docs" ? <div style={{ zoom: 0.45, width: 1080, margin: "0 auto" }}><Story /></div> : <Story />)],
} satisfies Meta<typeof SocialPost>
export default meta
type Story = StoryObj<typeof meta>

export const Navy: Story = {}
export const Cream: Story = { args: { tone: "cream" } }
export const NotNumbered: Story = { name: "Without numbers", args: { headline: "What to include in an enquiry", points: ["Product and grade", "Quantity", "Destination port", "Timing"], numbered: false } }
