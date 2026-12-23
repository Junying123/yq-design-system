import type { Meta, StoryObj } from "@storybook/react-vite"
import { HomeHero, NotFound, PageIntro, ProductHero, Site } from "../components"
import { link, page, picture } from "./sample"

const meta = { title: "Blocks/Heroes", tags: ["!autodocs"], parameters: { layout: "fullscreen" }, decorators: [page] } satisfies Meta
export default meta
type Story = StoryObj<typeof meta>

export const Home: Story = {
  render: () => <Site home><HomeHero kicker="YI QUAN / SINGAPORE" title={<>Commodity Trading<br />Built Around Your Grade and Port</>} lead="Tell us the grade, quantity and destination port, and we will send a formal offer." action={link("Chat on WhatsApp")} more={link("See all products")} image={{ ...picture("", 1600, 900) }} caption="Reference trade imagery." /></Site>,
}
export const Product: Story = { render: () => <ProductHero title="ADC12 Aluminium Alloy Ingots" lead="Alloy ingots for die casting. Send your chemistry, tonnage and destination port." action={link("Enquire about ADC12")} chat={link("WhatsApp us")} image={picture("Aluminium ingots")} caption="Reference image. Grade and packing are confirmed per offer." /> }
export const Intro: Story = { name: "Page intro", render: () => <PageIntro title="Commodity products" lead="Explore metals, industrial raw materials and agricultural commodities." /> }
export const PageNotFound: Story = { name: "Page not found", render: () => <NotFound title="We can't find that page" lead="The link may be out of date. Pick where to go next." home={link("Go to the homepage")} links={["Browse products", "Read the blog", "Contact us"].map(link)} /> }
