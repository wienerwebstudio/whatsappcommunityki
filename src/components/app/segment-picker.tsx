"use client";

import { Check, Store, Tag, Users } from "lucide-react";
import type { Segment } from "@/lib/types";
import { cn, formatNumber } from "@/lib/utils";

export function SegmentPicker({
  segments,
  value,
  onChange,
  countFor,
}: {
  segments: Segment[];
  value: string[];
  onChange: (ids: string[]) => void;
  countFor: (ids: string[]) => number;
}) {
  const filialen = segments.filter((s) => s.type === "filiale");
  const interessen = segments.filter((s) => s.type === "interesse");
  const allActive = value.length === 0;

  const toggle = (id: string) => {
    onChange(
      value.includes(id) ? value.filter((v) => v !== id) : [...value, id],
    );
  };

  const Chip = ({ segment }: { segment: Segment }) => {
    const active = value.includes(segment.id);
    return (
      <button
        type="button"
        onClick={() => toggle(segment.id)}
        className={cn(
          "inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm transition-all",
          active
            ? "border-transparent text-white shadow-soft"
            : "border-border bg-card text-foreground hover:bg-muted",
        )}
        style={active ? { backgroundColor: segment.color } : undefined}
      >
        {active && <Check className="size-3.5" />}
        {segment.name}
        <span className={cn("text-xs", active ? "text-white/80" : "text-muted-foreground")}>
          {formatNumber(countFor([segment.id]))}
        </span>
      </button>
    );
  };

  return (
    <div className="space-y-4">
      <button
        type="button"
        onClick={() => onChange([])}
        className={cn(
          "flex w-full items-center gap-3 rounded-lg border p-3 text-left transition-all",
          allActive
            ? "border-brand-500 bg-brand-50 ring-2 ring-brand-200"
            : "border-border bg-card hover:bg-muted/50",
        )}
      >
        <span className="flex size-9 items-center justify-center rounded-lg bg-brand-600 text-white">
          <Users className="size-4" />
        </span>
        <span className="flex-1">
          <span className="block text-sm font-semibold">Alle Kontakte</span>
          <span className="block text-xs text-muted-foreground">
            Ganze aktive Liste ansprechen
          </span>
        </span>
        <span className="text-sm font-semibold text-brand-700">
          {formatNumber(countFor([]))}
        </span>
      </button>

      {filialen.length > 0 && (
        <div>
          <div className="mb-2 flex items-center gap-1.5 text-xs font-medium uppercase tracking-wide text-muted-foreground">
            <Store className="size-3.5" /> Filialen
          </div>
          <div className="flex flex-wrap gap-2">
            {filialen.map((s) => (
              <Chip key={s.id} segment={s} />
            ))}
          </div>
        </div>
      )}

      {interessen.length > 0 && (
        <div>
          <div className="mb-2 flex items-center gap-1.5 text-xs font-medium uppercase tracking-wide text-muted-foreground">
            <Tag className="size-3.5" /> Interessen
          </div>
          <div className="flex flex-wrap gap-2">
            {interessen.map((s) => (
              <Chip key={s.id} segment={s} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
