import * as React from "react";
import { cn } from "@/lib/utils";

export const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...props }, ref) => {
  return (
    <textarea
      ref={ref}
      className={cn(
        "flex min-h-[110px] w-full rounded-lg border border-input bg-card px-3.5 py-2.5 text-sm leading-relaxed",
        "placeholder:text-muted-foreground",
        "focus-visible:outline-none focus-visible:border-brand-400 focus-visible:ring-2 focus-visible:ring-brand-200",
        "disabled:cursor-not-allowed disabled:opacity-50",
        "transition-colors resize-y",
        className,
      )}
      {...props}
    />
  );
});
Textarea.displayName = "Textarea";
