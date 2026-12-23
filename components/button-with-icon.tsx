import React from "react";
import { ArrowUpRight } from "lucide-react";
import { Button } from "./button";
import { cn } from "./utils";

// The main YQ action: a pill whose round icon slides across on hover. The look is in styles/components.css.
type Props = React.ComponentProps<typeof Button>;

export function ButtonWithIcon({ asChild = false, children, className, icon: Icon = ArrowUpRight, ...props }: Props & { icon?: React.ComponentType<{ size?: number; strokeWidth?: number }> }) {
  const icon = <span className="button-icon" aria-hidden="true"><Icon size={18} strokeWidth={1.8} /></span>;
  if (asChild) {
    const child = React.Children.only(children) as React.ReactElement<{ children?: React.ReactNode }>;
    return <Button {...props} className={cn("button", className)} asChild>{React.cloneElement(child, undefined, <span className="button-label">{child.props.children}</span>, icon)}</Button>;
  }
  return <Button {...props} className={cn("button", className)}><span className="button-label">{children}</span>{icon}</Button>;
}
