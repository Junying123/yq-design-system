import type { Meta, StoryObj } from "@storybook/react-vite"
import { CategoryGrid, ElementGrid, ProductDetail, ProductFilters, ProductGrid, ProductIndex, ProductNotes, References, SectionTitle, SupplierInvite } from "../components"
import { categories, elements, link, page, picture, productGroups, products, specs } from "./sample"

const meta = { title: "Blocks/Products", tags: ["!autodocs"], parameters: { layout: "fullscreen" }, decorators: [page] } satisfies Meta
export default meta
type Story = StoryObj<typeof meta>

export const Categories: Story = { name: "Category cards", render: () => <section className="section portfolio wrap"><SectionTitle title="What we trade" link={link("All products")} /><CategoryGrid items={categories} /></section> }
export const Cards: Story = { name: "Product cards", render: () => <section className="section wrap"><SectionTitle title="Related products" /><ProductGrid items={products} /></section> }
export const Filters: Story = { render: () => <div className="wrap section"><ProductFilters options={["All products", "Metals", "Industrial materials", "Agriculture"].map((label) => ({ value: label, label }))} /></div> }
export const Index: Story = { name: "Product index", render: () => <div className="wrap section"><ProductIndex groups={productGroups} /></div> }
export const Specifications: Story = {
  render: () => <ProductDetail title="Reference specifications" rows={specs} notice="Reference specifications are indicative."><h2>Why ADC12 for die casting?</h2><p>ADC12 is an aluminium-silicon-copper alloy used in die casting.</p></ProductDetail>,
}
export const Composition: Story = { name: "Element composition", render: () => <ElementGrid title="ADC12 ingot composition" intro="Values are weight %, and aluminium is the balance." elements={elements} note="Reference limits from the standard, not a lot analysis." /> }
export const Notes: Story = {
  name: "Product notes",
  render: () => <ProductNotes notes={[
    { title: "Where ADC12 ingots are used", image: { ...picture("Foundry", 1200, 960), caption: "Illustrative photograph." }, children: <><h3>Automotive housings</h3><p>Transmission cases, housings and covers are typical ADC12 castings.</p></> },
    { title: "What to check before you buy", checks: [["Grade", "Confirm the ingot designation and standard."], ["Chemistry", "Compare each element with your specification."], ["Inspection", "Agree the scope and acceptance criteria."]], children: <p>A specification states the requirement. A lot analysis reports the results.</p> },
  ]} />,
}
export const Sources: Story = { name: "References", render: () => <References title="References and further reading" intro="Standards and independent research." items={[{ ...link("JIS H 2118:2006, Aluminium alloy ingots for die castings"), description: "The standard behind the composition limits." }, { ...link("A study of ADC12 casting processes"), description: "How casting conditions affect the material." }]} /> }
export const Supplier: Story = { name: "Supplier invitation", render: () => <SupplierInvite title="Supply ADC12 with Yi Quan Trading" action={link("Become a supplier")}><p>Tell us the grade, origin, available quantity and packing.</p></SupplierInvite> }
