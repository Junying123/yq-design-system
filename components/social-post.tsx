import * as React from "react"
import logoColor from "../logos/yq-logo-color.svg"
import logoOnNavy from "../logos/yq-logo-on-navy.svg"
import { cn } from "./utils"

type Props = {
  headline: string
  /** Two to six short lines. */
  points: string[]
  tone?: "navy" | "cream"
  /** Turn off for lists that are not steps. */
  numbered?: boolean
  footer?: string
  className?: string
}

/** A 1080 x 1080px text graphic for LinkedIn and other social channels. */
export function SocialPost({ headline, points, tone = "navy", numbered = true, footer = "yiquantrading.com", className }: Props) {
  const List = numbered ? "ol" : "ul"
  return (
    <article className={cn("yq-post", tone === "cream" && "yq-post-cream", className)}>
      <h2>{headline}</h2>
      <hr />
      <List>
        {points.map((point, i) => (
          <li key={point}>
            <b aria-hidden="true">{numbered ? i + 1 : "–"}</b>
            {point}
          </li>
        ))}
      </List>
      <footer>
        <img src={tone === "cream" ? logoColor : logoOnNavy} alt="Yi Quan Trading Enterprise" />
        <span>{footer}</span>
      </footer>
    </article>
  )
}
