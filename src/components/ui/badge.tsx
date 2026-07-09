import * as React from "react";
import { cn } from "@/lib/utils";

type Variant =
  | "default"
  | "brand"
  | "success"
  | "warning"
  | "danger"
  | "muted"
  | "outline";

const variants: Record<Variant, string> = {
  default: "bg-foreground text-background",
  brand: "bg-brand-50 text-brand-700 ring-1 ring-inset ring-brand-100",
  success: "bg-green-50 text-green-700 ring-1 ring-inset ring-green-100",
  warning: "bg-amber-50 text-amber-700 ring-1 ring-inset ring-amber-100",
  danger: "bg-rose-50 text-rose-700 ring-1 ring-inset ring-rose-100",
  muted: "bg-muted text-muted-foreground ring-1 ring-inset ring-border",
  outline: "text-foreground ring-1 ring-inset ring-border",
};

export function Badge({
  className,
  variant = "default",
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & { variant?: Variant }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium",
        variants[variant],
        className,
      )}
      {...props}
    />
  );
}
