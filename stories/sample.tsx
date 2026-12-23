// Sample content for the block stories. Images are drawn placeholders and contact details are made up,
// because this repository is public.
import * as React from "react"
import { Site, type Image, type Link } from "../components"
import tokens from "../tokens/dist/tokens.json"

const t = tokens as Record<string, string>
export const picture = (alt: string, width = 1200, height = 900): Image => ({
  alt,
  src: "data:image/svg+xml," + encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${t["yq-color-steel"]}"/><stop offset="1" stop-color="${t["yq-color-navy-deep"]}"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#g)"/><path d="M0 ${height} L${width * 0.38} ${height * 0.46} L${width * 0.56} ${height * 0.7} L${width * 0.72} ${height * 0.55} L${width} ${height}Z" fill="${t["yq-color-gold"]}" fill-opacity=".35"/></svg>`,
  ),
})
export const link = (label: string): Link => ({ label, href: "#" })
export const page = (Story: React.ComponentType) => <Site><main><Story /></main></Site>

export const nav = [
  { ...link("Products"), items: ["All products", "Metals", "Industrial materials", "Agricultural commodities"].map(link) },
  link("About Us"), link("For Suppliers"), link("Buying Guides"), link("Request a Quote"),
]
export const languages = [
  { short: "EN", name: "English", flag: "🇬🇧", href: "#", current: true },
  { short: "中文", name: "简体中文", flag: "🇨🇳", href: "#" },
  { short: "ID", name: "Bahasa Indonesia", flag: "🇮🇩", href: "#" },
]
export const footer = {
  tagline: "Singapore commodity trading since 2013.",
  legal: "YI QUAN TRADING ENTERPRISE PTE. LTD.",
  columns: [
    { title: "Sitemap", links: ["Products", "Metals", "Industrial materials", "Agriculture", "Request a Quote"].map(link) },
    { title: "Other pages", links: ["About Us", "For Suppliers", "Buying Guides", "Privacy"].map(link) },
  ],
  address: ["1 Example Street, #01-01", "Singapore 000000"],
  email: "name@example.com",
  phone: "+65 0000 0000",
  whatsapp: "#",
  notice: "Reference specifications are indicative. Terms are confirmed in the formal offer and signed contract.",
  copyright: "© YI QUAN TRADING ENTERPRISE PTE. LTD.",
}
export const categories = [
  { category: "metals" as const, title: "Metals", intro: "Primary aluminium, aluminium alloys and copper cathodes.", includes: "Includes: A7 ingots, ADC12 ingots, copper cathodes", href: "#", image: picture("Metals") },
  { category: "industrial-raw-materials" as const, title: "Industrial raw materials", intro: "Granular sulphur and soap noodles for industrial buyers.", includes: "Includes: sulphur, soap noodles", href: "#", image: picture("Industrial raw materials") },
  { category: "agricultural-commodities" as const, title: "Agricultural commodities", intro: "Sugar, coffee, soybeans, corn and wheat.", includes: "Includes: sugar, coffee, soybeans", href: "#", image: picture("Agricultural commodities") },
]
export const products = [
  { category: "metals" as const, title: "A7 aluminium ingots", intro: "Tell us the grade, chemistry, origin and packing.", href: "#", image: picture("A7 aluminium ingots") },
  { category: "metals" as const, title: "Copper cathodes", intro: "Send your specification, quantity and destination.", href: "#", image: picture("Copper cathodes") },
  { category: "agricultural-commodities" as const, title: "Green coffee beans", intro: "Tell us the variety, grade and quantity.", href: "#", image: picture("Green coffee beans") },
]
export const productGroups = [
  { ...link("Metals"), items: ["A7 aluminium ingots", "ADC12 alloy ingots", "Copper cathodes"].map(link) },
  { ...link("Industrial raw materials"), items: ["Granular sulphur", "Soap noodles"].map(link) },
  { ...link("Agricultural commodities"), items: ["Cane sugar", "Green coffee beans", "Soybeans", "Corn", "Wheat"].map(link) },
]
export const steps = [
  { title: "Send your requirements", text: "Product, grade, quantity, destination port and timing.", image: picture("") },
  { title: "Agree the specification", text: "We review the specification and terms with you.", image: picture("") },
  { title: "Sign the contract", text: "Trade proceeds under the formal offer and signed contract.", image: picture("") },
]
export const faq = [
  { question: "What should an enquiry include?", answer: "The product, specification, quantity and destination port." },
  { question: "When are commercial terms confirmed?", answer: "In the formal offer and signed contract." },
  { question: "Can I request a certificate of analysis?", answer: "Ask for it in your enquiry, so it can be agreed with the terms." },
]
export const fields = [
  { name: "company", label: "Company name", required: true },
  { name: "name", label: "Contact name", required: true },
  { name: "email", label: "Email address", type: "email" as const, required: true, wide: true },
  { name: "product", label: "Product", type: "select" as const, required: true, options: ["A7 aluminium ingots", "Copper cathodes", "Green coffee beans"] },
  { name: "quantity", label: "Quantity and unit", required: true },
  { name: "destination", label: "Destination port and country", required: true },
  { name: "delivery", label: "Required delivery date", type: "date" as const },
  { name: "message", label: "Specifications, packing or other requirements", type: "textarea" as const },
]
export const contact = { name: "Contact name", role: "Director", email: footer.email, phone: footer.phone, address: footer.address, whatsapp: "#" }
export const posts = [
  { category: "Enquiry guides", title: "What to include in a commodity enquiry", summary: "A clear enquiry helps both sides discuss the right product and terms.", date: "26 Nov 2026", readTime: "1 min read", href: "#", image: picture("Enquiry desk", 1200, 800) },
  { category: "Trade and shipping", title: "FOB, CFR or CIF: which term to name", summary: "The shipping term decides who arranges freight and insurance.", date: "28 Nov 2026", readTime: "2 min read", href: "#", image: picture("Container port", 1200, 800) },
  { category: "Metals", title: "How to specify aluminium ingots: A7 and P1020A", summary: "They are different grades. Say which one you need.", date: "27 Nov 2026", readTime: "1 min read", href: "#", image: picture("Aluminium ingots", 1200, 800) },
]
export const elements = [["Si", "Silicon", "9.6–12.0"], ["Cu", "Copper", "1.5–3.5"], ["Fe", "Iron", "0.6–1.0"], ["Zn", "Zinc", "≤ 1.0"], ["Mn", "Manganese", "≤ 0.5"], ["Ni", "Nickel", "≤ 0.5"], ["Mg", "Magnesium", "≤ 0.3"], ["Ti", "Titanium", "≤ 0.30"], ["Pb", "Lead", "≤ 0.2"], ["Sn", "Tin", "≤ 0.2"]]
  .map(([symbol, name, limit]) => ({ symbol, name, limit }))
export const specs: [string, string][] = [["Grade", "ADC12 die-casting alloy"], ["Form", "Ingots for remelting"], ["Standard", "JIS H 2118:2006"], ["Price basis", "USD per metric tonne"]]
