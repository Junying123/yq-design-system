import type { Meta, StoryObj } from "@storybook/react-vite"
import {
  AboutFeature, Breadcrumbs, CategoryGrid, ContactDetails, ContactSection, CtaSection, ElementGrid, EnquiryForm, FaqSection, HomeHero, LinkList,
  ProcessSteps, ProductDetail, ProductGrid, ProductHero, ProductIndex, SectionTitle, Site, SiteFooter, SiteHeader, SupplierBand, WhatsAppFloat,
} from "../components"
import { categories, contact, elements, faq, fields, footer, languages, link, nav, picture, productGroups, products, specs, steps } from "./sample"

const meta = { title: "Pages", tags: ["!autodocs"], parameters: { layout: "fullscreen" } } satisfies Meta
export default meta
type Story = StoryObj<typeof meta>

const header = <SiteHeader nav={nav} languages={languages} action={link("Request a Quote")} />
const end = <><SiteFooter {...footer} /><WhatsAppFloat href="#" /></>

export const Home: Story = {
  render: () => (
    <Site home>
      {header}
      <main>
        <HomeHero kicker="YI QUAN / SINGAPORE" title={<>Commodity Trading<br />Built Around Your Grade and Port</>} lead="Tell us the grade, quantity and destination port, and we will send a formal offer." action={link("Chat on WhatsApp")} more={link("See all products")} image={picture("", 1600, 900)} />
        <section className="section portfolio wrap"><SectionTitle title="What we trade" link={link("All products")} /><CategoryGrid items={categories} /><ProductIndex groups={productGroups} /></section>
        <LinkList title="Buying guides" links={["FOB, CFR or CIF", "What to include in an enquiry"].map(link)} />
        <AboutFeature title="About Us" text="Yi Quan is a Singapore-incorporated commodity trader, established in 2013." action={link("More about Yi Quan")} map={picture("Network map", 1200, 560)} />
        <ProcessSteps kicker="FROM ENQUIRY TO TERMS" title="How an enquiry becomes an offer" lead="Send us your requirements and we will issue a formal offer." action={link("Start on WhatsApp")} steps={steps} />
        <SupplierBand title="Do you supply these commodities?" text="Share your company details, product range and origin." action={link("Submit supplier details")} />
      </main>
      {end}
    </Site>
  ),
}

export const Product: Story = {
  render: () => (
    <Site>
      {header}
      <main>
        <Breadcrumbs items={[link("Home"), link("Products"), link("Metals"), { label: "ADC12 alloy ingots" }]} />
        <ProductHero title="ADC12 Aluminium Alloy Ingots" lead="Alloy ingots for die casting. Send your chemistry, tonnage and destination port." action={link("Enquire about ADC12")} chat={link("WhatsApp us")} image={picture("Aluminium ingots")} caption="Reference image." />
        <ProductDetail title="Reference specifications" rows={specs} notice="Reference specifications are indicative."><h2>Why ADC12 for die casting?</h2><p>ADC12 is an aluminium-silicon-copper alloy used in die casting.</p></ProductDetail>
        <ElementGrid title="ADC12 ingot composition" intro="Values are weight %." elements={elements} note="Reference limits, not a lot analysis." />
        <FaqSection title="Frequently asked questions" items={faq} />
        <section className="section wrap"><SectionTitle title="Related products" /><ProductGrid items={products.slice(0, 2)} /></section>
        <CtaSection title="Tell us what you need" text="Give us the product, specification, quantity and destination port." action={link("Request a Quote")} />
      </main>
      {end}
    </Site>
  ),
}

export const Quote: Story = {
  name: "Request a quote",
  render: () => (
    <Site>
      {header}
      <main>
        <Breadcrumbs items={[link("Home"), { label: "Request a Quote" }]} />
        <ContactSection pill="Contact" title="Request a Quote" lead="Give us the product, specification, quantity and destination port." details={<ContactDetails {...contact} />} form={<EnquiryForm title="Send an enquiry" fields={fields} submit="Send an enquiry" privacy={link("Privacy statement")} />} />
      </main>
      {end}
    </Site>
  ),
}
