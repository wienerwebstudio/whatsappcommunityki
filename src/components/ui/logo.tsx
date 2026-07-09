import { cn } from "@/lib/utils";
import { BRAND } from "@/lib/brand";

/** Nahfunk logo mark: a broadcast/signal glyph inside a rounded blue tile. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center justify-center rounded-[10px] bg-brand-600 text-white shadow-soft",
        className,
      )}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className="size-[62%]"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="2.4" fill="currentColor" />
        <path
          d="M7.4 7.4a6.5 6.5 0 0 0 0 9.2M16.6 16.6a6.5 6.5 0 0 0 0-9.2M4.7 4.7a10.3 10.3 0 0 0 0 14.6M19.3 19.3a10.3 10.3 0 0 0 0-14.6"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}

export function Logo({
  className,
  showText = true,
}: {
  className?: string;
  showText?: boolean;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark className="size-9" />
      {showText && (
        <span className="text-lg font-bold tracking-tight text-foreground">
          {BRAND.name}
        </span>
      )}
    </span>
  );
}
