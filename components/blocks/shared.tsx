import * as React from "react"
import { ArrowUpRight, ChevronDown, Factory, Layers3, Wheat } from "lucide-react"
import { ButtonWithIcon } from "../button-with-icon"
import { Button } from "../button"
import { WhatsAppIcon } from "../whatsapp-icon"
import { cn } from "../utils"

export type Link = { label: string; href: string }
export type Image = { src: string; alt: string }

/** Wrap a page, or a single block, so the website styles apply. */
export function Site({ home = false, className, children, ...props }: React.ComponentProps<"div"> & { home?: boolean }) {
  return <div className={cn("yq-site", home && "home-page", className)} {...props}>{children}</div>
}

export const CATEGORY_ICONS = { metals: Layers3, "industrial-raw-materials": Factory, "agricultural-commodities": Wheat }
export type Category = keyof typeof CATEGORY_ICONS

export function Icon({ of: Of, className }: { of: React.ComponentType<any>; className: string }) {
  return <span className={className} aria-hidden="true"><Of size={20} strokeWidth={1.8} aria-hidden="true" /></span>
}
export const Chevron = () => <Icon of={ChevronDown} className="nav-chevron" />
export const Arrow = ({ className }: { className: string }) => <Icon of={ArrowUpRight} className={className} />

/** A link drawn as the main pill button. */
export function ActionLink({ label, href, whatsapp = false, ...props }: Omit<React.ComponentProps<"a">, "children"> & Link & { whatsapp?: boolean }) {
  return (
    <ButtonWithIcon asChild icon={whatsapp ? WhatsAppIcon : undefined}>
      <a className={cn("button", whatsapp && "whatsapp-button")} href={href} {...props}>{label}</a>
    </ButtonWithIcon>
  )
}
export function GhostLink({ label, className, children, ...props }: Omit<React.ComponentProps<"a">, "children"> & { label: string; children?: React.ReactNode }) {
  return <Button asChild variant="ghost"><a className={className} {...props}>{label}{children}</a></Button>
}
