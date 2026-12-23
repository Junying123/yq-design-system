import * as React from "react"
import { ActionLink, Arrow, type Image, type Link } from "./shared"

export type Post = { category: string; title: string; summary?: string; date: string; readTime: string; href: string; image: Image }

export function BlogTabs({ tabs, current }: { tabs: Link[]; current: string }) {
  return <nav className="wrap blog-tabs" aria-label="Blog categories">{tabs.map((t) => <a className="blog-tab" key={t.label} href={t.href} aria-current={t.label === current ? "page" : undefined}>{t.label}</a>)}</nav>
}

export function FeaturedArticle({ post, label = "Featured" }: { post: Post; label?: string }) {
  return (
    <section className="blog-featured">
      <div className="wrap">
        <h2 className="blog-section-label">{label}</h2>
        <article className="blog-lead">
          <a className="blog-lead-image" href={post.href} aria-label={post.title}><img src={post.image.src} alt={post.image.alt} /></a>
          <div className="blog-lead-copy"><span className="blog-eyebrow">{post.category}</span><h3><a href={post.href}>{post.title}</a></h3><p>{post.summary}</p><p className="blog-card-meta">{post.date} · {post.readTime}</p><a className="blog-readlink" href={post.href}>Read article</a></div>
        </article>
      </div>
    </section>
  )
}

export function ArticleRows({ posts, label = "More articles" }: { posts: Post[]; label?: string }) {
  return (
    <section className="section wrap blog-more">
      <h2 className="blog-section-label">{label}</h2>
      <div className="blog-rows">
        {posts.map((p) => (
          <article className="blog-row" key={p.title}>
            <p className="blog-row-meta">{p.date}<br />{p.readTime}</p>
            <div className="blog-row-copy"><span className="blog-eyebrow">{p.category}</span><h3><a href={p.href}>{p.title}</a></h3><p>{p.summary}</p></div>
            <a className="blog-row-image" href={p.href} tabIndex={-1} aria-hidden="true"><img src={p.image.src} alt="" /></a>
          </article>
        ))}
      </div>
    </section>
  )
}

export function RelatedArticles({ posts, label = "Keep reading" }: { posts: Post[]; label?: string }) {
  return (
    <section className="wrap blog-related">
      <h2 className="blog-section-label">{label}</h2>
      <div className="blog-related-grid">
        {posts.map((p) => (
          <a className="blog-card" key={p.title} href={p.href}>
            <span className="blog-card-image"><img src={p.image.src} alt={p.image.alt} /><Arrow className="blog-arrow" /></span>
            <span className="blog-eyebrow">{p.category}</span><span className="blog-card-title">{p.title}</span><span className="blog-card-meta">{p.date} · {p.readTime}</span>
          </a>
        ))}
      </div>
    </section>
  )
}

export function ArticleHeader({ category, title, lead, author, meta, image, caption }: {
  category: string; title: string; lead: string; author: Link; meta: string[]; image: Image; caption: string
}) {
  return (
    <>
      <header className="wrap blog-post-head">
        <span className="blog-eyebrow">{category}</span><h1>{title}</h1><p className="lead">{lead}</p>
        <div className="blog-meta"><span>By <a className="blog-byline-link" href={author.href}><strong>{author.label}</strong></a></span>{meta.map((m) => <span key={m}>{m}</span>)}</div>
      </header>
      <figure className="wrap blog-hero"><img src={image.src} alt={image.alt} /><figcaption>{caption}</figcaption></figure>
    </>
  )
}

export function ShareLinks({ links, className = "blog-share-aside" }: { links: Link[]; className?: "blog-share-aside" | "blog-share-end" }) {
  return <div className={`blog-share ${className}`}><span className="blog-share-label">Share</span>{links.map((l) => <a className="blog-share-link" key={l.label} href={l.href}>{l.label}</a>)}</div>
}

/** Article body with the table of contents and share links beside it. */
export function ArticleLayout({ contents, share, children }: { contents: Link[]; share: Link[]; children: React.ReactNode }) {
  return (
    <div className="blog-post">
      <div className="wrap blog-layout">
        <aside className="blog-toc-wrap">
          <details className="blog-toc" open><summary>On this page</summary><nav aria-label="Table of contents"><ol>{contents.map((c) => <li key={c.label}><a href={c.href}>{c.label}</a></li>)}</ol></nav></details>
          <ShareLinks links={share} />
        </aside>
        <div className="blog-body">{children}</div>
      </div>
    </div>
  )
}

export function Takeaways({ title = "In short", items }: { title?: string; items: string[] }) {
  return <section className="blog-takeaways"><h2>{title}</h2><ol>{items.map((i) => <li key={i}>{i}</li>)}</ol></section>
}

export function ArticleTable({ label, head, rows }: { label: string; head: string[]; rows: string[][] }) {
  return (
    <div className="blog-table" tabIndex={0} role="region" aria-label={label}>
      <table><thead><tr>{head.map((h) => <th scope="col" key={h}>{h}</th>)}</tr></thead><tbody>{rows.map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={i}>{c}</td>)}</tr>)}</tbody></table>
    </div>
  )
}

export function InlineCta({ text, link }: { text: string; link: Link }) {
  return <p className="blog-inline-cta">{text} <a className="blog-cta-link" href={link.href}>{link.label}</a></p>
}

export function AuthorBox({ label = "Published by", name, text, link }: { label?: string; name: string; text: string; link: Link }) {
  return <div className="blog-author"><span className="blog-author-label">{label}</span><p className="blog-author-name">{name}</p><p>{text}</p><a className="blog-author-link" href={link.href}><span>{link.label}</span></a></div>
}

/** Cream band that closes an article. */
export function EndCta({ title, text, action, chat }: { title: string; text: string; action: Link; chat: Link }) {
  return <section className="blog-endcta"><div className="wrap blog-endcta-row"><div><h2>{title}</h2><p>{text}</p></div><div className="blog-endcta-actions"><ActionLink {...action} /><ActionLink {...chat} whatsapp /></div></div></section>
}

/** Phone-only bar fixed to the bottom of an article. */
export function StickyEnquiryBar({ action, chat }: { action: Link; chat: Link }) {
  return <div className="blog-sticky-bar"><a className="blog-sticky-primary" href={action.href}>{action.label}</a><a className="blog-sticky-secondary" href={chat.href}>{chat.label}</a></div>
}

/** Bar at the top of an article that fills as the reader scrolls. `value` is 0 to 1. */
export function ReadingProgress({ value }: { value: number }) {
  return <div className="blog-progress" aria-hidden="true"><span style={{ width: `${value * 100}%` }} /></div>
}
