import type { Meta, StoryObj } from "@storybook/react-vite"
import { AboutFeature, CompanyFacts, ContactDetails, ContactSection, CtaSection, EnquiryForm, FaqSection, LinkList, ProcessSteps, Prose, SupplierBand } from "../components"
import { contact, faq, fields, link, page, picture, steps } from "./sample"

const meta = { title: "Blocks/Page sections", tags: ["!autodocs"], parameters: { layout: "fullscreen" }, decorators: [page] } satisfies Meta
export default meta
type Story = StoryObj<typeof meta>

export const Process: Story = { name: "Process steps", render: () => <ProcessSteps kicker="FROM ENQUIRY TO TERMS" title="How an enquiry becomes an offer" lead="Send us the product, grade, quantity and destination. We then issue a formal offer." action={link("Start on WhatsApp")} steps={steps} note="Illustrative process imagery." /> }
export const CallToAction: Story = { name: "Call to action", render: () => <CtaSection title="Tell us what you need" text="Give us the product, specification, quantity and destination port." action={link("Request a Quote")} /> }
export const Suppliers: Story = { name: "Supplier band", render: () => <SupplierBand title={<>Do you supply these commodities?<br />Introduce your company.</>} text="Share your company details, product range and origin." action={link("Submit supplier details")} /> }
export const About: Story = { name: "About with map", render: () => <AboutFeature title="About Us" text="Yi Quan is a Singapore-incorporated commodity trader, established in 2013." action={link("More about Yi Quan")} map={picture("Network map", 1200, 560)} /> }
export const Facts: Story = { name: "Company facts", render: () => <CompanyFacts title="Company details" facts={[["Legal company name", "YI QUAN TRADING ENTERPRISE PTE. LTD."], ["Incorporated", "2013"], ["Registered office", "1 Example Street, Singapore 000000"]]} /> }
export const Questions: Story = { name: "Common questions", render: () => <FaqSection title="Common questions" items={faq} /> }
export const Links: Story = { name: "Link list", render: () => <LinkList title="Buying guides" links={["FOB, CFR or CIF", "How to specify aluminium ingots", "What to include in an enquiry"].map(link)} /> }
export const LongText: Story = { name: "Long text", render: () => <Prose><h2>Information you provide</h2><p>We collect the company and contact details you send through our enquiry forms.</p><h2>How we use it</h2><p>We use it to reply to your enquiry and discuss product requirements.</p></Prose> }
const form = <EnquiryForm title="Send an enquiry" fields={fields} submit="Send an enquiry" privacy={link("Privacy statement")} />
export const Contact: Story = { name: "Contact and enquiry form", render: () => <ContactSection pill="Contact" title="Request a Quote" lead="Give us the product, specification, quantity and destination port." details={<ContactDetails {...contact} />} form={form} /> }
