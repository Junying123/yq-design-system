import * as React from "react"
import { ButtonWithIcon } from "../button-with-icon"
import { Button } from "../button"
import { Card } from "../card"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "../collapsible"
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "../breadcrumb"
import { WhatsAppIcon } from "../whatsapp-icon"
import { Chevron, type Link } from "./shared"

export type NavItem = Link & { items?: Link[] }
export type Language = { short: string; name: string; flag: string; href: string; current?: boolean }

const logo = new URL("../../logos/yq-logo-on-navy.svg", import.meta.url).href
const Brand = ({ href }: { href: string }) => <a className="brand" href={href}><img src={logo} alt="Yi Quan Trading Enterprise" width={1052} height={237} /></a>

/** The floating navy pill. On a phone it folds into a Menu button. */
export function SiteHeader({ nav, languages = [], action, current, home = "#" }: {
  nav: NavItem[]; languages?: Language[]; action: Link; current?: string; home?: string
}) {
  const [open, setOpen] = React.useState(false)
  const language = languages.find((l) => l.current) ?? languages[0]
  return (
    <header className="header">
      <div className="wrap header-inner">
        <Collapsible className="nav-shell" open={open} onOpenChange={setOpen}>
          <span><Brand href={home} /></span>
          {language && (
            <span className="language-mobile-slot">
              <details className="language-mobile">
                <summary aria-label={`${language.short}, ${language.name}`}><span aria-hidden="true">{language.flag}</span><span>{language.short}</span><Chevron /></summary>
                <div className="language-mobile-panel">{languages.map((l) => <a className="language-option language-option-mobile" key={l.short} href={l.href} aria-current={l === language ? "page" : undefined}><span className="language-flag" aria-hidden="true">{l.flag}</span><span>{l.short}</span></a>)}</div>
              </details>
            </span>
          )}
          <CollapsibleTrigger className="menu-toggle">Menu</CollapsibleTrigger>
          <CollapsibleContent forceMount asChild>
            <nav id="navigation" className={open ? "is-open" : undefined} aria-label="Main navigation">
              <div className="nav-tabs">
                {nav.map((item) => item.items ? (
                  <details className="nav-group" key={item.label}>
                    <Button asChild variant="ghost"><summary className="nav-trigger">{item.label}<Chevron /></summary></Button>
                    <Card className="nav-panel">{item.items.map((l) => <a key={l.label} href={l.href}>{l.label}</a>)}</Card>
                  </details>
                ) : (
                  <Button asChild variant="ghost" key={item.label}><a className="nav-link" href={item.href} aria-current={current === item.label ? "page" : undefined}>{item.label}</a></Button>
                ))}
              </div>
              {language && (
                <details className="nav-group language-switch">
                  <Button asChild variant="ghost"><summary className="nav-trigger language-trigger" aria-label={`${language.short}, ${language.name}`}><span className="language-flag" aria-hidden="true">{language.flag}</span><span>{language.short}</span><Chevron /></summary></Button>
                  <Card className="nav-panel language-panel">{languages.map((l) => <a className="language-option" key={l.short} href={l.href} aria-current={l === language ? "page" : undefined}><span className="language-flag" aria-hidden="true">{l.flag}</span><span>{l.short}</span></a>)}</Card>
                </details>
              )}
              <ButtonWithIcon asChild icon={WhatsAppIcon}><a className="button whatsapp-button" href={action.href}>{action.label}</a></ButtonWithIcon>
            </nav>
          </CollapsibleContent>
        </Collapsible>
      </div>
    </header>
  )
}

/** The last item is the current page. */
export function Breadcrumbs({ items }: { items: (Link | { label: string; href?: undefined })[] }) {
  return (
    <Breadcrumb className="breadcrumbs wrap">
      <BreadcrumbList>
        {items.map((item, i) => (
          <React.Fragment key={item.label}>
            {i > 0 && <BreadcrumbSeparator />}
            <BreadcrumbItem>{item.href ? <BreadcrumbLink href={item.href}>{item.label}</BreadcrumbLink> : <BreadcrumbPage>{item.label}</BreadcrumbPage>}</BreadcrumbItem>
          </React.Fragment>
        ))}
      </BreadcrumbList>
    </Breadcrumb>
  )
}

export function SiteFooter({ tagline, legal, columns, address, email, phone, whatsapp, notice, copyright, home = "#" }: {
  tagline: string; legal: string; columns: { title: string; links: Link[] }[]
  address: string[]; email: string; phone: string; whatsapp: string; notice: string; copyright: string; home?: string
}) {
  return (
    <footer className="footer">
      <div className="wrap footer-top">
        <div className="footer-brand">
          <Brand href={home} />
          <p className="footer-tagline">{tagline}</p>
          <div className="footer-socials"><a className="footer-social" href={whatsapp} aria-label="WhatsApp"><WhatsAppIcon /></a></div>
          <p className="legal-name">{legal}</p>
        </div>
        {columns.map((column) => <div className="footer-links" key={column.title}><h2>{column.title}</h2>{column.links.map((l) => <a key={l.label} href={l.href}>{l.label}</a>)}</div>)}
        <div className="footer-contact">
          <h2>Contact details</h2>
          <address>{address.map((line) => <React.Fragment key={line}>{line}<br /></React.Fragment>)}</address>
          <a href={`mailto:${email}`}>{email}</a>
          <a href={`tel:${phone.replace(/\s/g, "")}`}>{phone}</a>
          <a className="footer-whatsapp" href={whatsapp}><span className="contact-icon" aria-hidden="true"><WhatsAppIcon /></span>WhatsApp</a>
        </div>
      </div>
      <div className="wrap footer-bottom"><p className="footer-notice">{notice}</p><p className="footer-copyright">{copyright}</p></div>
    </footer>
  )
}

export function WhatsAppFloat({ href, label = "Chat with us on WhatsApp" }: { href: string; label?: string }) {
  return <a className="wa-float" href={href} aria-label={label} title={label}><span className="contact-icon" aria-hidden="true"><WhatsAppIcon /></span></a>
}

export function ConsentBanner({ message, privacy, onChoose }: { message: string; privacy: Link; onChoose?: (granted: boolean) => void }) {
  const [open, setOpen] = React.useState(true)
  const choose = (granted: boolean) => { setOpen(false); onChoose?.(granted) }
  if (!open) return null
  return (
    <div className="consent-banner" role="region" aria-label="Cookie consent">
      <p><span className="consent-long">{message}</span><span className="consent-short">{message}</span> <a href={privacy.href}>{privacy.label}</a></p>
      <div className="consent-actions">
        <button type="button" className="consent-btn consent-accept" onClick={() => choose(true)}>Accept</button>
        <button type="button" className="consent-btn" onClick={() => choose(false)}>Decline</button>
      </div>
    </div>
  )
}
