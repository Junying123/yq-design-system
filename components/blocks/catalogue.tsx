import * as React from "react"
import { Card } from "../card"
import { ToggleGroup, ToggleGroupItem } from "../toggle-group"
import { ActionLink, Arrow, CATEGORY_ICONS, GhostLink, Icon, type Category, type Image, type Link } from "./shared"

export function SectionTitle({ title, link }: { title: string; link?: Link }) {
  return <div className="section-title"><h2>{title}</h2>{link && <GhostLink className="inline-link" label={link.label} href={link.href}><Arrow className="section-link-icon" /></GhostLink>}</div>
}

export type CategoryItem = { category: Category; title: string; intro: string; includes: string; href: string; image: Image }
export function CategoryGrid({ items, action = "View products" }: { items: CategoryItem[]; action?: string }) {
  return (
    <div className="category-grid">
      {items.map((c) => (
        <Card as="a" key={c.title} className={`category-card ${c.category}`} {...{ href: c.href }}>
          <div className="image-frame"><img src={c.image.src} alt={c.image.alt} /></div>
          <Icon of={CATEGORY_ICONS[c.category]} className="category-icon" />
          <div className="category-body"><h3>{c.title}</h3><p>{c.intro}</p><span className="category-products">{c.includes}</span><span className="category-action"><span>{action}</span><Arrow className="category-action-icon" /></span></div>
        </Card>
      ))}
    </div>
  )
}

export type ProductItem = { category: Category; title: string; intro: string; href: string; image: Image }
export function ProductGrid({ items, action = "View product" }: { items: ProductItem[]; action?: string }) {
  return (
    <div className="product-grid">
      {items.map((p) => (
        <Card as="a" key={p.title} className={`product-card ${p.category}`} {...{ href: p.href }}>
          <div className="image-frame"><img src={p.image.src} alt={p.image.alt} /></div>
          <Icon of={CATEGORY_ICONS[p.category]} className="product-icon" />
          <div className="product-card-body"><h3>{p.title}</h3><p>{p.intro}</p><span className="product-action"><span>{action}</span><Arrow className="product-action-icon" /></span></div>
        </Card>
      ))}
    </div>
  )
}

export function ProductIndex({ groups }: { groups: (Link & { items: Link[] })[] }) {
  return (
    <nav className="product-index" aria-label="Product index">
      {groups.map((g) => <div key={g.label}><h3><a href={g.href}>{g.label}</a></h3><ul>{g.items.map((l) => <li key={l.label}><a href={l.href}>{l.label}</a></li>)}</ul></div>)}
    </nav>
  )
}

export function ProductFilters({ options, onChange }: { options: { value: string; label: string }[]; onChange?: (value: string) => void }) {
  const [value, setValue] = React.useState(options[0]?.value)
  return (
    <nav className="product-filters" aria-label="Filter products">
      <ToggleGroup type="single" value={value} onValueChange={(v) => { if (v) { setValue(v); onChange?.(v) } }} aria-label="Filter products">
        {options.map((o) => <ToggleGroupItem key={o.value} value={o.value} className="filter-tab">{o.label}</ToggleGroupItem>)}
      </ToggleGroup>
    </nav>
  )
}

export type Row = [label: string, value: string]
const Rows = ({ rows }: { rows: Row[] }) => <>{rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</>

/** Specification table beside notes on the product's form and use. */
export function ProductDetail({ title, rows, notice, children }: { title: string; rows: Row[]; notice: string; children: React.ReactNode }) {
  return (
    <section className="wrap product-detail">
      <Card as="div" className="spec-panel"><h2>{title}</h2><dl><Rows rows={rows} /></dl><p className="notice">{notice}</p></Card>
      <div className="product-use">{children}</div>
    </section>
  )
}

export function ElementGrid({ title, intro, elements, note }: { title: string; intro: string; elements: { symbol: string; name: string; limit: string }[]; note: string }) {
  return (
    <section className="product-chemistry">
      <div className="wrap">
        <div className="chemistry-head"><h2>{title}</h2><p>{intro}</p></div>
        <dl className="element-grid">{elements.map((e) => <div className="element" key={e.symbol}><dt><span className="element-symbol">{e.symbol}</span> <span className="element-name">{e.name}</span></dt><dd>{e.limit}</dd></div>)}</dl>
        <p className="notice">{note}</p>
      </div>
    </section>
  )
}

export function Figure({ image, caption }: { image: Image; caption: React.ReactNode }) {
  return <figure className="application-photo"><img src={image.src} alt={image.alt} /><figcaption>{caption}</figcaption></figure>
}

export type Note = { title: string; children: React.ReactNode; checks?: Row[]; image?: Image & { caption: string }; half?: boolean }
export function ProductNotes({ notes }: { notes: Note[] }) {
  return (
    <div className="wrap product-notes">
      {notes.map((n) => (
        <section key={n.title} className={n.image ? "note-photo" : n.half ? "note-half" : undefined}>
          {n.image ? <div><h2>{n.title}</h2><Figure image={n.image} caption={n.image.caption} /></div> : <h2>{n.title}</h2>}
          <div>{n.checks && <dl className="purchase-checks"><Rows rows={n.checks} /></dl>}{n.children}</div>
        </section>
      ))}
    </div>
  )
}

export function References({ title, intro, items }: { title: string; intro: string; items: (Link & { description: string })[] }) {
  return (
    <section className="wrap product-references">
      <div><h2>{title}</h2><p>{intro}</p></div>
      <ol>{items.map((r) => <li key={r.label}><a href={r.href}>{r.label}</a><p>{r.description}</p></li>)}</ol>
    </section>
  )
}

export function SupplierInvite({ title, children, action }: { title: string; children: React.ReactNode; action: Link }) {
  return <section className="product-supplier"><div className="wrap"><h2>{title}</h2><div>{children}<ActionLink {...action} /></div></div></section>
}
