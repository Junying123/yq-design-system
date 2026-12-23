import * as React from "react"
import { ChevronDown } from "lucide-react"
import { cn } from "./utils"

// Collapse/expand list for FAQs. Built on native <details>/<summary> so every answer stays
// in the static HTML (searchable and readable without JavaScript), unlike a Radix
// Collapsible, which unmounts closed content.
function Accordion({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="accordion" className={cn("accordion", className)} {...props} />
}

function AccordionItem({ className, ...props }: React.ComponentProps<"details">) {
  return <details data-slot="accordion-item" className={cn("accordion-item", className)} {...props} />
}

function AccordionTrigger({ className, children, ...props }: React.ComponentProps<"summary">) {
  return (
    <summary data-slot="accordion-trigger" className={cn("accordion-trigger", className)} {...props}>
      <span>{children}</span>
      <ChevronDown className="accordion-chevron" size={20} strokeWidth={1.8} aria-hidden="true" />
    </summary>
  )
}

function AccordionContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="accordion-content" className={cn("accordion-content", className)} {...props} />
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent }
