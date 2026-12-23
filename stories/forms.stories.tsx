import type { Meta, StoryObj } from "@storybook/react-vite"
import { Input, Label, NativeSelect, NativeSelectOption, Textarea } from "../components"

const meta = {
  title: "Components/Form fields",
  component: Input,
  argTypes: { type: { control: "text" }, placeholder: { control: "text" }, disabled: { control: "boolean" } },
  parameters: { docs: { description: { component: "Fields for enquiries. Always show the label, and say how to fix an error." } } },
  decorators: [(Story) => <div style={{ display: "grid", gap: 8, maxWidth: 420 }}><Story /></div>],
} satisfies Meta<typeof Input>
export default meta
type Story = StoryObj<typeof meta>

export const Text: Story = { args: { defaultValue: "Singapore" }, render: (args) => <><Label htmlFor="port">Destination port</Label><Input id="port" {...args} /></> }
export const Select: Story = {
  render: () => (
    <>
      <Label htmlFor="product">Product</Label>
      <NativeSelect id="product">
        <NativeSelectOption>Aluminium ingots</NativeSelectOption>
        <NativeSelectOption>Copper cathodes</NativeSelectOption>
      </NativeSelect>
    </>
  ),
}
export const LongText: Story = { name: "Long text", args: { defaultValue: "Singapore" }, render: (args) => <><Label htmlFor="notes">Specification</Label><Textarea id="notes" /></> }
export const Error: Story = {
  render: () => (
    <>
      <Label htmlFor="quantity">Quantity</Label>
      <Input id="quantity" aria-invalid aria-describedby="quantity-error" />
      <p id="quantity-error" style={{ margin: 0, font: "14px/1.5 var(--yq-font-body)", color: "var(--yq-color-text-error)" }}>Enter the quantity in tonnes.</p>
    </>
  ),
}
