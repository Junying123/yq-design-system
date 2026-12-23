import type { Meta, StoryObj } from "@storybook/react-vite"
import { Breadcrumbs, ConsentBanner, SiteFooter, SiteHeader, WhatsAppFloat } from "../components"
import { footer, languages, link, nav, page } from "./sample"

const meta = { title: "Blocks/Header and footer", tags: ["!autodocs"], parameters: { layout: "fullscreen" }, decorators: [page] } satisfies Meta
export default meta
type Story = StoryObj<typeof meta>

export const Header: Story = { render: () => <div style={{ minHeight: 340 }}><SiteHeader nav={nav} languages={languages} action={link("Request a Quote")} current="Buying Guides" /></div> }
export const Breadcrumb: Story = { render: () => <Breadcrumbs items={[link("Home"), link("Products"), link("Metals"), { label: "A7 aluminium ingots" }]} /> }
export const Footer: Story = { render: () => <SiteFooter {...footer} /> }
export const FloatingWhatsApp: Story = { name: "Floating WhatsApp button", render: () => <div style={{ minHeight: 200 }}><WhatsAppFloat href="#" /></div> }
export const Consent: Story = { name: "Cookie consent", render: () => <div style={{ minHeight: 200 }}><ConsentBanner message="We use analytics and advertising cookies only if you accept." privacy={link("Privacy statement")} /></div> }
