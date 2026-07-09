"use client";

import * as React from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  BarChart3,
  CheckCheck,
  Euro,
  Loader2,
  MousePointerClick,
  Send,
  Trash2,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { StatusBadge } from "@/components/app/status-badge";
import { WhatsAppPreview } from "@/components/whatsapp-preview";
import { useStore, estimateCampaignCost } from "@/lib/store";
import { TONE_MAP } from "@/lib/tones";
import { formatDateTime, formatEUR, formatNumber } from "@/lib/utils";

export default function CampaignDetailPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const {
    ready,
    getCampaign,
    currentTenant,
    tenantSegments,
    recipientsFor,
    markSent,
    deleteCampaign,
  } = useStore();

  const campaign = getCampaign(params.id);
  const [sending, setSending] = React.useState(false);

  if (!ready) return null;

  if (!campaign || campaign.tenantId !== currentTenant?.id) {
    return (
      <div className="py-16 text-center">
        <p className="text-muted-foreground">Anzeige nicht gefunden.</p>
        <Button asChild variant="outline" className="mt-4">
          <Link href="/app/campaigns">Zurück zu Anzeigen</Link>
        </Button>
      </div>
    );
  }

  const message = campaign.rewrittenText || campaign.originalText;
  const recipients = recipientsFor(campaign.segmentIds).length;
  const segName = (id: string) =>
    tenantSegments.find((s) => s.id === id)?.name ?? id;

  const send = async () => {
    setSending(true);
    try {
      const res = await fetch("/api/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          campaignId: campaign.id,
          recipients,
          message,
          senderName: currentTenant!.senderName,
          imageUrl: campaign.imageUrl,
          tone: campaign.tone,
        }),
      });
      const data = await res.json();
      if (res.ok) markSent(campaign.id, data.report);
    } finally {
      setSending(false);
    }
  };

  const isSent = campaign.status === "sent";
  const readRate =
    campaign.stats.delivered > 0
      ? Math.round((campaign.stats.read / campaign.stats.delivered) * 100)
      : 0;

  return (
    <div>
      <Link
        href="/app/campaigns"
        className="mb-4 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-4" /> Zurück zu Anzeigen
      </Link>

      <div className="mb-6 flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-2xl font-bold tracking-tight">
              {campaign.title || "Ohne Titel"}
            </h1>
            <StatusBadge status={campaign.status} />
          </div>
          <p className="mt-1 text-sm text-muted-foreground">
            {isSent && campaign.sentAt
              ? `Versendet am ${formatDateTime(campaign.sentAt)}`
              : `Entwurf · erstellt am ${formatDateTime(campaign.createdAt)}`}{" "}
            · Ton {TONE_MAP[campaign.tone].emoji} {TONE_MAP[campaign.tone].label}
          </p>
        </div>
        <div className="flex gap-2">
          {!isSent && (
            <Button onClick={send} variant="wa" disabled={sending || recipients === 0}>
              {sending ? (
                <>
                  <Loader2 className="size-4 animate-spin" /> Sendet …
                </>
              ) : (
                <>
                  <Send className="size-4" /> An {formatNumber(recipients)} senden
                </>
              )}
            </Button>
          )}
          <Button
            variant="outline"
            size="icon"
            onClick={() => {
              deleteCampaign(campaign.id);
              router.push("/app/campaigns");
            }}
            aria-label="Löschen"
          >
            <Trash2 className="size-4 text-danger" />
          </Button>
        </div>
      </div>

      {/* Analytics for sent */}
      {isSent && (
        <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Stat icon={Users} accent="#2b52f0" label="Empfänger" value={formatNumber(campaign.stats.recipients)} />
          <Stat icon={CheckCheck} accent="#25d366" label="Zugestellt" value={formatNumber(campaign.stats.delivered)} />
          <Stat icon={BarChart3} accent="#8b5cf6" label="Gelesen" value={`${formatNumber(campaign.stats.read)} · ${readRate}%`} />
          <Stat icon={MousePointerClick} accent="#f59e0b" label="Klicks" value={formatNumber(campaign.stats.clicks)} />
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
        <div className="space-y-5">
          <Card className="p-5">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
              Nachrichtentext
            </h2>
            <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed">
              {message || "—"}
            </p>
          </Card>

          {campaign.originalText && campaign.rewrittenText && (
            <Card className="p-5">
              <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                Ursprünglicher Text
              </h2>
              <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-muted-foreground">
                {campaign.originalText}
              </p>
            </Card>
          )}

          <Card className="p-5">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
              Zielgruppe & Kosten
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {campaign.segmentIds.length === 0 ? (
                <Badge variant="brand">Alle aktiven Kontakte</Badge>
              ) : (
                campaign.segmentIds.map((id) => (
                  <Badge key={id} variant="outline">
                    {segName(id)}
                  </Badge>
                ))
              )}
            </div>
            <div className="mt-4 flex items-center gap-6 text-sm">
              <span className="flex items-center gap-1.5 text-muted-foreground">
                <Users className="size-4" /> {formatNumber(recipients)} Empfänger
              </span>
              <span className="flex items-center gap-1.5 text-muted-foreground">
                <Euro className="size-4" />{" "}
                {formatEUR(
                  isSent ? campaign.estimatedCost : estimateCampaignCost(recipients),
                )}{" "}
                {isSent ? "abgerechnet" : "geschätzt"}
              </span>
            </div>
          </Card>
        </div>

        <div className="lg:sticky lg:top-8 lg:h-fit">
          <WhatsAppPreview
            senderName={currentTenant!.senderName}
            brandColor={currentTenant!.brandColor}
            message={message}
            imageUrl={campaign.imageUrl}
          />
        </div>
      </div>
    </div>
  );
}

function Stat({
  icon: Icon,
  label,
  value,
  accent,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
  accent: string;
}) {
  return (
    <Card className="p-4">
      <div className="flex items-center gap-2">
        <span
          className="inline-flex size-7 items-center justify-center rounded-md"
          style={{ backgroundColor: accent + "14", color: accent }}
        >
          <Icon className="size-4" />
        </span>
        <span className="text-xs font-medium text-muted-foreground">{label}</span>
      </div>
      <div className="mt-2 text-xl font-bold tracking-tight">{value}</div>
    </Card>
  );
}
