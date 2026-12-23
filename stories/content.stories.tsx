import type { Meta, StoryObj } from "@storybook/react-vite"
import { Ship } from "lucide-react"
import {
  Accordion, AccordionContent, AccordionItem, AccordionTrigger, Alert, AlertDescription, AlertTitle, Badge, Breadcrumb, BreadcrumbItem,
  BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator, Card, CardContent, CardHeader, CardTitle, Separator, ToggleGroup, ToggleGroupItem,
} from "../components"

const meta = { title: "Components/Content" } satisfies Meta
export default meta
type Story = StoryObj<typeof meta>

export const Cards: Story = {
  render: () => (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 24, padding: 32, background: "var(--yq-color-cream)" }}>
      <Card><CardHeader><CardTitle>Metals</CardTitle></CardHeader><CardContent>Aluminium ingots and copper cathodes.</CardContent></Card>
      <Card><CardHeader><CardTitle>Agriculture</CardTitle></CardHeader><CardContent>Sugar, coffee, soybeans, corn and wheat.</CardContent></Card>
    </div>
  ),
}
export const Badges: Story = {
  render: () => <div style={{ display: "flex", gap: 12 }}><Badge>Metals</Badge><Badge variant="secondary">Agriculture</Badge><Badge variant="outline">Buying guide</Badge></div>,
}
export const Alerts: Story = {
  render: () => (
    <div style={{ display: "grid", gap: 16, maxWidth: 520 }}>
      <Alert><Ship aria-hidden="true" /><AlertTitle>Your enquiry was sent</AlertTitle><AlertDescription>We will reply with questions or an offer.</AlertDescription></Alert>
      <Alert variant="destructive"><AlertTitle>Your enquiry was not sent</AlertTitle><AlertDescription>Check your connection and send it again.</AlertDescription></Alert>
    </div>
  ),
}
export const Questions: Story = {
  render: () => (
    <Accordion>
      <AccordionItem open><AccordionTrigger>What should an enquiry include?</AccordionTrigger><AccordionContent>The product, specification, quantity and destination port.</AccordionContent></AccordionItem>
      <AccordionItem><AccordionTrigger>When are commercial terms confirmed?</AccordionTrigger><AccordionContent>In the formal offer and signed contract.</AccordionContent></AccordionItem>
    </Accordion>
  ),
}
export const Filter: Story = {
  render: () => (
    <ToggleGroup type="single" defaultValue="all" variant="outline" aria-label="Product category">
      <ToggleGroupItem value="all">All</ToggleGroupItem><ToggleGroupItem value="metals">Metals</ToggleGroupItem><ToggleGroupItem value="agriculture">Agriculture</ToggleGroupItem>
    </ToggleGroup>
  ),
}
export const Navigation: Story = {
  render: () => (
    <div style={{ display: "grid", gap: 16 }}>
      <Breadcrumb><BreadcrumbList><BreadcrumbItem><BreadcrumbLink href="#">Products</BreadcrumbLink></BreadcrumbItem><BreadcrumbSeparator /><BreadcrumbItem><BreadcrumbPage>Copper cathodes</BreadcrumbPage></BreadcrumbItem></BreadcrumbList></Breadcrumb>
      <Separator />
    </div>
  ),
}
