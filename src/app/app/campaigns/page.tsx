"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, Megaphone, PlusCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/app/page-header";
import { StatusBadge } from "@/components/app/status-badge";
import { useStore } from "@/lib/store";
import { TONE_MAP } from "@/lib/tones";
import { cn, formatDate, formatNumber } from "@/lib/utils";
import type { CampaignStatus } from "@/lib/types";

const FILTERS: { id: "all" | CampaignStatus; label: string }[] = [
  { id: "all", label: "Alle" },
  { id: "sent", label: "Versendet" },
  { id: "draft", label: "Entwürfe" },
];

export default function CampaignsPage() {
  const { tenantCampaigns, tenantSegments } = useStore();
  const [filter, setFilter] = React.useState<"all" | CampaignStatus>("all");

  const segName = (id: string) =>
    tenantSegments.find((s) => s.id === id)?.name ?? id;

  const list = tenantCampaigns.filter((c) =>
    filter === "all" ? true : c.status === filter,
  );

  return (
    <div>
      <PageHeader
        title="Anzeigen"
        description="Alle erstellten und versendeten WhatsApp-Anzeigen."
        action={
          <Button asChild>
            <Link href="/app/campaigns/new">
              <PlusCircle className="size-4" /> Neue Anzeige
            </Link>
          </Button>
        }
      />

      {/* Filter tabs */}
      <div className="mb-4 inline-flex rounded-lg border border-border bg-card p-1">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            onClick={() => setFilter(f.id)}
            className={cn(
              "rounded-md px-3.5 py-1.5 text-sm font-medium transition-colors",
              filter === f.id
                ? "bg-brand-600 text-white"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            {f.label}
          </button>
        ))}
      </div>

      {list.length === 0 ? (
        <Card className="p-12 text-center">
          <Megaphone className="mx-auto mb-3 size-8 text-muted-foreground" />
          <p className="text-sm text-muted-foreground">
            Keine Anzeigen in dieser Ansicht.
          </p>
          <Button asChild className="mt-4">
            <Link href="/app/campaigns/new">
              <PlusCircle className="size-4" /> Neue Anzeige erstellen
            </Link>
          </Button>
        </Card>
      ) : (
        <Card className="divide-y divide-border">
          {list.map((c) => (
            <Link
              key={c.id}
              href={`/app/campaigns/${c.id}`}
              className="flex flex-col gap-3 p-4 transition-colors hover:bg-muted/50 sm:flex-row sm:items-center"
            >
              <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-xl">
                {TONE_MAP[c.tone].emoji}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="truncate font-semibold">
                    {c.title || "Ohne Titel"}
                  </span>
                  <StatusBadge status={c.status} />
                </div>
                <div className="mt-1 flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
                  <span>
                    {c.status === "sent" && c.sentAt
                      ? `Versendet ${formatDate(c.sentAt)}`
                      : `Erstellt ${formatDate(c.createdAt)}`}
                  </span>
                  <span>·</span>
                  {c.segmentIds.length === 0 ? (
                    <Badge variant="muted">Alle Kontakte</Badge>
                  ) : (
                    c.segmentIds.slice(0, 2).map((id) => (
                      <Badge key={id} variant="outline">
                        {segName(id)}
                      </Badge>
                    ))
                  )}
                  {c.segmentIds.length > 2 && (
                    <Badge variant="outline">+{c.segmentIds.length - 2}</Badge>
                  )}
                </div>
              </div>

              {c.status === "sent" && (
                <div className="flex shrink-0 items-center gap-5 text-right text-xs text-muted-foreground">
                  <Metric value={formatNumber(c.stats.delivered)} label="zugestellt" />
                  <Metric value={formatNumber(c.stats.read)} label="gelesen" />
                  <Metric value={formatNumber(c.stats.clicks)} label="Klicks" />
                </div>
              )}
              <ArrowRight className="hidden size-4 shrink-0 text-muted-foreground sm:block" />
            </Link>
          ))}
        </Card>
      )}
    </div>
  );
}

function Metric({ value, label }: { value: string; label: string }) {
  return (
    <span>
      <span className="block text-sm font-semibold text-foreground">{value}</span>
      {label}
    </span>
  );
}
