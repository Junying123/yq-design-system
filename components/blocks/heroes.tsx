import * as React from "react"
import { ActionLink, GhostLink, type Image, type Link } from "./shared"

export function HomeHero({ kicker, title, lead, action, more, image, caption }: {
  kicker: string; title: React.ReactNode; lead: string; action: Link; more: Link; image: Image; caption?: string
}) {
  return (
    <section className="hero hero-fullbleed">
      <figure className="hero-backdrop"><img src={image.src} alt={image.alt} /></figure>
      <div className="hero-content">
        <div className="hero-copy"><span className="hero-kicker">{kicker}</span><h1>{title}</h1></div>
        <div className="hero-intro"><p className="lead">{lead}</p><div className="actions"><ActionLink {...action} whatsapp /><GhostLink className="text-button" label={more.label} href={more.href} /></div></div>
      </div>
      {caption && <span className="hero-caption">{caption}</span>}
    </section>
  )
}

export function ProductHero({ title, lead, action, chat, image, caption }: {
  title: string; lead: string; action: Link; chat: Link; image: Image; caption: string
}) {
  return (
    <section className="wrap product-hero">
      <div className="product-summary"><h1>{title}</h1><p className="lead">{lead}</p><div className="actions"><ActionLink {...action} /><ActionLink {...chat} whatsapp /></div></div>
      <figure><img src={image.src} alt={image.alt} /><figcaption>{caption}</figcaption></figure>
    </section>
  )
}

export function PageIntro({ title, lead }: { title: string; lead: string }) {
  return <section className="page-intro wrap"><h1>{title}</h1><p className="lead">{lead}</p></section>
}

export function NotFound({ title, lead, home, links }: { title: string; lead: string; home: Link; links: Link[] }) {
  return (
    <section className="page-intro wrap not-found">
      <p className="error-code" aria-hidden="true">404</p><h1>{title}</h1><p className="lead">{lead}</p>
      <div className="not-found-actions"><ActionLink {...home} />{links.map((l) => <GhostLink key={l.label} label={l.label} href={l.href} />)}</div>
    </section>
  )
}
