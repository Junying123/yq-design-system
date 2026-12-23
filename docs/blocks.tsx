import * as React from "react"
import { ArrowUpRight, Check, Copy, Download, FileText, Globe, Mail, Megaphone, X } from "lucide-react"
import source from "../tokens/tokens.json"
import flat from "../tokens/dist/tokens.json"
import mark from "../logos/yq-mark-on-navy.svg?url"

type Node = { $value?: string | number; $description?: string; [key: string]: unknown }
const values = flat as Record<string, string>
const entries = (group: string) =>
  Object.entries(group.split(".").reduce((n, key) => n[key] as Node, source as unknown as Node)).filter(([key]) => !key.startsWith("$")) as [string, Node][]

export function Hero() {
  return (
    <header className="yq-hero sb-unstyled">
      <img className="yq-hero-mark" src={mark} alt="" />
      <p className="yq-eyebrow">Yi Quan Trading Enterprise</p>
      <h1>One look for everything we show a buyer.</h1>
      <p className="yq-hero-lead">The logo, colours, type, components and rules for our website, social media, documents, decks and email.</p>
      <div className="yq-strip" aria-hidden="true">
        {["navy-hover", "gold", "gold-light", "cream", "frost", "forest", "orange"].map((c) => <span key={c} style={{ background: values[`yq-color-${c}`] }} />)}
      </div>
    </header>
  )
}

export function PageHeader({ eyebrow, title, children }: { eyebrow: string; title: string; children: React.ReactNode }) {
  return (
    <header className="yq-page-header sb-unstyled">
      <p className="yq-eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      <p>{children}</p>
    </header>
  )
}

export function Section({ title, note, children }: { title: string; note?: string; children: React.ReactNode }) {
  return (
    <section className="yq-section sb-unstyled">
      <h2>{title}</h2>
      {note && <p className="yq-note">{note}</p>}
      {children}
    </section>
  )
}

const pages = [
  ["Logo", "logo", "Which file to use, and where"],
  ["Colour", "colour", "Navy, gold and their companions"],
  ["Type and space", "type-and-space", "Outfit, Noto Sans SC and the 8px rhythm"],
  ["Writing and pictures", "writing-and-pictures", "How we sound and what we show"],
  ["Components", "components-button", "Buttons, fields, cards and more"],
  ["Social post", "social-social-post", "A square graphic you can edit"],
  ["Page blocks", "blocks-header-and-footer--header", "Header, heroes, cards, forms and blog blocks"],
  ["Whole pages", "pages--home", "Home, product and quote pages put together"],
]

export function PageCards() {
  return (
    <nav className="yq-grid" aria-label="Sections">
      {pages.map(([title, id, text], i) => (
        <a key={id} className="yq-tile yq-link" href={id.includes("--") ? `./?path=/story/${id}` : `./?path=/docs/${id}--docs`} target="_top">
          <span className="yq-number">{String(i + 1).padStart(2, "0")}</span>
          <strong>{title}</strong>
          <span>{text}</span>
          <ArrowUpRight aria-hidden="true" size={20} />
        </a>
      ))}
    </nav>
  )
}

const uses = [
  [Globe, "A web page", "styles/index.css, then the components and page blocks in components/."],
  [FileText, "A page in another tool", "The CSS variables in tokens/dist/tokens.css."],
  [Mail, "A PDF, email or script", "The plain values in tokens/dist/tokens.json."],
  [Megaphone, "A social post", "The Social post component, or its colours, type and logo in your design tool."],
  [FileText, "A document or deck", "The formal logo, Outfit, navy headings and one gold rule."],
] as const

export function UseCards() {
  return (
    <div className="yq-grid">
      {uses.map(([Icon, title, text]) => (
        <div key={title} className="yq-tile">
          <span className="yq-icon"><Icon aria-hidden="true" size={20} strokeWidth={1.8} /></span>
          <strong>{title}</strong>
          <span>{text}</span>
        </div>
      ))}
    </div>
  )
}

export function Steps({ items }: { items: [title: string, text: string][] }) {
  return (
    <ol className="yq-grid yq-steps">
      {items.map(([title, text], i) => (
        <li key={title} className="yq-tile"><span className="yq-number">{i + 1}</span><strong>{title}</strong><span>{text}</span></li>
      ))}
    </ol>
  )
}

const families: [string, string, (key: string) => boolean][] = [
  ["Navy", "Leads every page: headings, text, buttons and dark sections.", (k) => /^(navy|slate)/.test(k)],
  ["Gold and warm", "A small accent. Gold is too pale for words on white, so use gold-dark for those.", (k) => /^(gold|cream)/.test(k)],
  ["Neutrals", "Backgrounds, borders and secondary text.", (k) => /^(muted|steel|line|mist|white|frost)$/.test(k)],
]

function Swatch({ name, token }: { name: string; token: Node }) {
  const [copied, setCopied] = React.useState(false)
  const hex = values[`yq-color-${name}`]
  const copy = () => navigator.clipboard?.writeText(hex).then(() => { setCopied(true); setTimeout(() => setCopied(false), 1200) })
  return (
    <li className="yq-swatch">
      <button type="button" onClick={copy} style={{ background: hex }} aria-label={`Copy ${name} ${hex}`}>
        <span>{copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}{copied ? "Copied" : "Copy"}</span>
      </button>
      <div>
        <strong>{name}</strong>
        <code>{hex}</code>
        {token.$description && <p>{token.$description}</p>}
      </div>
    </li>
  )
}

export function Palette() {
  const all = entries("color.palette")
  const rest: (typeof families)[number] = ["Category and status", "Forest marks agriculture and orange marks sulphur. Red and green mean error and success, always with words.", (k) => !families.some(([, , match]) => match(k))]
  return (
    <>
      {[...families, rest].map(([title, note, match]) => (
        <Section key={title} title={title} note={note}>
          <ul className="yq-swatches">{all.filter(([k]) => match(k)).map(([k, v]) => <Swatch key={k} name={k} token={v} />)}</ul>
        </Section>
      ))}
    </>
  )
}

export function TypeScale() {
  return (
    <ul className="yq-list">
      {entries("font.size").reverse().map(([key, token]) => (
        <li key={key} className="yq-type">
          <div><code>--yq-text-{key}</code><span>{values[`yq-text-${key}`]}</span>{token.$description && <span>{token.$description.replace(/^h(\d)\.$/, "Heading $1")}</span>}</div>
          <p style={{ fontSize: values[`yq-text-${key}`] }}>Commodity trading</p>
        </li>
      ))}
    </ul>
  )
}

export function Specimens() {
  return (
    <div className="yq-grid yq-grid-2">
      <div className="yq-specimen yq-specimen-navy"><b>Aa</b><strong>Outfit</strong><span>English and Indonesian</span><span>ABCDEFGHIJKLMNOPQRSTUVWXYZ 0123456789</span></div>
      <div className="yq-specimen" lang="zh-CN"><b className="yq-zh">奕全</b><strong>Noto Sans SC</strong><span lang="en">Chinese</span><span className="yq-zh">奕全贸易企业有限公司</span></div>
    </div>
  )
}

export function Scale({ group, prefix, kind }: { group: string; prefix: string; kind: "space" | "radius" | "shadow" }) {
  return (
    <ul className={kind === "space" ? "yq-list" : "yq-grid yq-grid-small"}>
      {entries(group).filter(([k]) => !(kind === "space" && k === "0")).map(([key]) => {
        const value = values[`${prefix}-${key}`]
        if (kind === "space") return <li key={key} className="yq-space"><code>--{prefix}-{key}</code><span>{value}</span><i style={{ width: value }} /></li>
        return (
          <li key={key} className="yq-tile">
            <i className="yq-shape" style={kind === "radius" ? { borderRadius: value } : { boxShadow: value }} />
            <code>--{prefix}-{key}</code>
            {kind === "radius" && <span>{value}</span>}
          </li>
        )
      })}
    </ul>
  )
}

const files = import.meta.glob("../logos/*.svg", { eager: true, query: "?url", import: "default" }) as Record<string, string>

export function Logos({ names }: { names: [file: string, use: string][] }) {
  return (
    <div className="yq-grid yq-grid-2">
      {names.map(([file, use]) => (
        <figure key={file} className="yq-logo">
          <div className={/on-navy|white/.test(file) ? "yq-stage yq-stage-navy" : "yq-stage"}>
            <img src={files[`../logos/${file}.svg`]} alt={file} />
          </div>
          <figcaption>
            <span><strong>{use}</strong><code>{file}.svg</code></span>
            <a href={`./logos/${file}.svg`} download aria-label={`Download ${file}.svg`}><Download size={18} aria-hidden="true" /></a>
          </figcaption>
        </figure>
      ))}
    </div>
  )
}

export function DoDont({ yes, no }: { yes: string[]; no: string[] }) {
  return (
    <div className="yq-grid yq-grid-2">
      {([["Do", yes, Check, "yq-do"], ["Do not", no, X, "yq-dont"]] as const).map(([title, list, Icon, cls]) => (
        <div key={title} className={`yq-tile ${cls}`}>
          <strong>{title}</strong>
          <ul>{list.map((item) => <li key={item}><Icon size={18} aria-hidden="true" />{item}</li>)}</ul>
        </div>
      ))}
    </div>
  )
}
