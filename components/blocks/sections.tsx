import * as React from "react"
import { Mail, MapPin, Phone, UserRound } from "lucide-react"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../accordion"
import { Alert } from "../alert"
import { ButtonWithIcon } from "../button-with-icon"
import { Card } from "../card"
import { Input } from "../input"
import { Label } from "../label"
import { NativeSelect, NativeSelectOption } from "../native-select"
import { Textarea } from "../textarea"
import { WhatsAppIcon } from "../whatsapp-icon"
import { ActionLink, Icon, type Image, type Link } from "./shared"

export function ProcessSteps({ kicker, title, lead, action, steps, note }: {
  kicker: string; title: string; lead: string; action: Link; steps: { title: string; text: string; image: Image }[]; note?: string
}) {
  return (
    <section className="section process-section">
      <div className="wrap">
        <div className="process-layout">
          <div className="process-heading"><span className="process-kicker">{kicker}</span><h2>{title}</h2></div>
          <div className="process-intro"><p className="process-lead">{lead}</p><ActionLink {...action} whatsapp /></div>
        </div>
        <div className="process-grid">
          {steps.map((s, i) => (
            <article key={s.title} className={`process-step process-step-${i + 1}`}>
              <img src={s.image.src} alt={s.image.alt} />
              <div className="process-step-content"><span className="process-number">{String(i + 1).padStart(2, "0")} / {String(steps.length).padStart(2, "0")}</span><h3>{s.title}</h3><p>{s.text}</p></div>
            </article>
          ))}
        </div>
        {note && <p className="process-image-note">{note}</p>}
      </div>
    </section>
  )
}

/** Navy band that closes a page. */
export function CtaSection({ title, text, action }: { title: string; text: string; action: Link }) {
  return <section className="section cta-section"><div className="wrap cta-row"><div><h2>{title}</h2><p>{text}</p></div><ActionLink {...action} whatsapp /></div></section>
}

export function SupplierBand({ title, text, action }: { title: React.ReactNode; text: string; action: Link }) {
  return <section className="supplier-section"><div className="wrap supplier-row"><div className="supplier-title"><h2>{title}</h2></div><div><p>{text}</p><ActionLink {...action} /></div></div></section>
}

export function AboutFeature({ title, text, action, map }: { title: string; text: string; action?: Link; map: Image }) {
  return (
    <section className="section about-section">
      <div className="wrap">
        <div className="about-map-feature">
          <header className="about-map-intro"><h2>{title}</h2><p>{text}</p>{action && <ActionLink {...action} />}</header>
          <figure className="about-network-map"><img src={map.src} alt={map.alt} /></figure>
        </div>
      </div>
    </section>
  )
}

export function CompanyFacts({ title, facts }: { title: string; facts: [label: string, value: string][] }) {
  return <section className="section wrap about-company-section"><h2>{title}</h2><dl className="about-company-facts">{facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></section>
}

export function FaqSection({ title, items }: { title: string; items: { question: string; answer: string }[] }) {
  return (
    <section className="section wrap qa-section">
      <h2>{title}</h2>
      <Accordion className="accordion">
        {items.map((q, i) => <AccordionItem className="accordion-item" key={q.question} open={i === 0}><AccordionTrigger className="accordion-trigger">{q.question}</AccordionTrigger><AccordionContent className="accordion-content">{q.answer}</AccordionContent></AccordionItem>)}
      </Accordion>
    </section>
  )
}

/** A short row of related links, such as buying guides. */
export function LinkList({ title, links }: { title: string; links: Link[] }) {
  return <section className="section wrap guide-links"><h2>{title}</h2><ul>{links.map((l) => <li key={l.label}><a href={l.href}>{l.label}</a></li>)}</ul></section>
}

/** Long plain text, such as a product guide or the privacy statement. */
export function Prose({ children }: { children: React.ReactNode }) {
  return <section className="wrap prose section">{children}</section>
}

export function ContactDetails({ name, role, email, phone, address, whatsapp }: { name: string; role: string; email: string; phone: string; address: string[]; whatsapp: string }) {
  const label = (of: React.ComponentType<any>, text: string) => <span className="contact-label"><Icon of={of} className="contact-icon" />{text}</span>
  return (
    <div className="contact-details">
      <div>{label(UserRound, "Your contact")}<p>{name}<br /><small>{role}</small></p></div>
      <div>{label(Mail, "Email")}<a href={`mailto:${email}`}>{email}</a></div>
      <div>{label(Phone, "Telephone")}<a href={`tel:${phone.replace(/\s/g, "")}`}>{phone}</a></div>
      <div>{label(MapPin, "Registered office")}<address>{address.map((line) => <React.Fragment key={line}>{line}<br /></React.Fragment>)}</address></div>
      <a className="inline-link" href={whatsapp}><span className="contact-icon" aria-hidden="true"><WhatsAppIcon /></span>WhatsApp</a>
    </div>
  )
}

export type Field = { name: string; label: string; type?: "text" | "email" | "date" | "select" | "textarea"; required?: boolean; wide?: boolean; options?: string[] }

const FormCard = Card as React.ElementType

/** The enquiry form. It checks required fields and hands the values to onSend. */
export function EnquiryForm({ title, fields, submit, privacy, onSend }: {
  title: string; fields: Field[]; submit: string; privacy: Link; onSend?: (values: Record<string, FormDataEntryValue>) => void
}) {
  const [errors, setErrors] = React.useState<Record<string, string>>({})
  const [sent, setSent] = React.useState(false)
  const id = React.useId()
  return (
    <FormCard as="form" className="enquiry-form" noValidate onSubmit={(e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault()
      const data = Object.fromEntries(new FormData(e.currentTarget))
      const found: Record<string, string> = {}
      for (const f of fields) {
        const value = String(data[f.name] ?? "").trim()
        if (f.required && !value) found[f.name] = "Please complete this field."
        else if (f.type === "email" && value && !/^\S+@\S+\.\S+$/.test(value)) found[f.name] = "Enter a valid email address."
      }
      setErrors(found); setSent(!Object.keys(found).length)
      if (!Object.keys(found).length) onSend?.(data)
    }}>
      <h2>{title}</h2>
      <p>Fields marked * are required.</p>
      <div className="form-grid">
        {fields.map((f) => {
          const props = { id: id + f.name, name: f.name, required: f.required, "aria-invalid": errors[f.name] ? true : undefined, "aria-describedby": id + f.name + "-error" }
          return (
            <div key={f.name} className={`field ${f.wide || f.type === "textarea" || f.type === "select" ? "full" : ""}`}>
              <Label htmlFor={props.id}>{f.label}{f.required && <span aria-hidden="true"> *</span>}</Label>
              {f.type === "select" ? <NativeSelect {...props}><NativeSelectOption value="">Select a product</NativeSelectOption>{f.options?.map((o) => <NativeSelectOption key={o}>{o}</NativeSelectOption>)}</NativeSelect>
                : f.type === "textarea" ? <Textarea {...props} rows={4} /> : <Input {...props} type={f.type ?? "text"} />}
              <span className="error" id={props.id + "-error"}>{errors[f.name]}</span>
            </div>
          )
        })}
      </div>
      <p className="form-privacy">Your details are used to respond to your enquiry. <a href={privacy.href}>{privacy.label}</a></p>
      <ButtonWithIcon className="button" type="submit">{submit}</ButtonWithIcon>
      {sent && <Alert className="form-status" data-state="success" role="status"><span>Your enquiry is ready to send.</span></Alert>}
    </FormCard>
  )
}

/** Request-a-quote section: contact details on the left, the form on the right. */
export function ContactSection({ pill, title, lead, details, form, art }: { pill: string; title: string; lead: string; details: React.ReactNode; form: React.ReactNode; art?: React.ReactNode }) {
  return (
    <section className="contact-globe">
      <div className="wrap">
        <div className="contact-globe-head"><span className="contact-pill">{pill}</span><h1>{title}</h1><p className="lead">{lead}</p></div>
        <div className="contact-globe-grid"><div className="contact-globe-info"><div className="direct-contacts">{details}</div>{art && <div className="globe-frame" aria-hidden="true">{art}</div>}</div>{form}</div>
      </div>
    </section>
  )
}
