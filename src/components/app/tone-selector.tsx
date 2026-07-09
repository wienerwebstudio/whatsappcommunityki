"use client";

import { TONES } from "@/lib/tones";
import type { ToneId } from "@/lib/types";
import { cn } from "@/lib/utils";

export function ToneSelector({
  value,
  onChange,
}: {
  value: ToneId;
  onChange: (t: ToneId) => void;
}) {
  return (
    <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
      {TONES.map((tone) => {
        const active = value === tone.id;
        return (
          <button
            key={tone.id}
            type="button"
            onClick={() => onChange(tone.id)}
            className={cn(
              "flex flex-col items-start gap-0.5 rounded-lg border p-3 text-left transition-all",
              active
                ? "border-brand-500 bg-brand-50 ring-2 ring-brand-200"
                : "border-border bg-card hover:border-brand-200 hover:bg-muted/50",
            )}
          >
            <span className="text-lg leading-none">{tone.emoji}</span>
            <span className="mt-1 text-sm font-semibold">{tone.label}</span>
            <span className="text-[11px] leading-tight text-muted-foreground">
              {tone.description}
            </span>
          </button>
        );
      })}
    </div>
  );
}
