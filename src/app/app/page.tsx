"use client";

import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Euro,
  Megaphone,
  MousePointerClick,
  PlusCircle,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { PageHeader } from "@/components/app/page-header";
import { StatusBadge } from "@/components/app/status-badge";
import { useStore } from "@/lib/store";
import { formatDate, formatEUR, formatNumber } from "@/lib/utils";

function StatTile({
  icon: Icon,
  label,
  value,
  hint,
  accent,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
  hint?: string;
  accent?: string;
}) {
  return (
    <Card className="p-5">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-muted-foreground">
          {label}
        </span>
        <span
          className="inline-flex size-8 items-center justify-center rounded-lg"
          style={{
            backgroundColor: (accent ?? "#2b52f0") + "14",
            color: accent ?? "#2b52f0",
          }}
        >
          <Icon className="size-4" />
        </span>
      </div>
      <div className="mt-3 text-2xl font-bold tracking-tight">{value}</div>
      {hint && <div className="mt-0.5 text-xs text-muted-foreground">{hint}</div>}
    </Card>
  );
}

export default function DashboardPage() {
  const { currentTenant, tenantContacts, tenantCampaigns } = useStore();

  const activeContacts = tenantContacts.filter((c) => c.status === "active");
  const sent = tenantCampaigns.filter((c) => c.status === "sent");
  const totalDelivered = sent.reduce((s, c) => s + c.stats.delivered, 0);
  const totalRead = sent.reduce((s, c) => s + c.stats.read, 0);
  const totalCost = sent.reduce((s, c) => s + c.estimatedCost, 0);
  const openRate =
    totalDelivered > 0 ? Math.round((totalRead / totalDelivered) * 100) : 0;

  const firstName = currentTenant?.name.split(" ")[0] ?? "";

  return (
    <div>
      <PageHeader
        title={`Hallo, ${firstName} 👋`}
        description="Hier ist der Überblick über deine WhatsApp-Anzeigen."
        action={
          <Button asChild>
            <Link href="/app/campaigns/new">
              <PlusCircle className="size-4" /> Neue Anzeige
            </Link>
          </Button>
        }
      />

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatTile
          icon={Users}
          label="Aktive Kontakte"
          value={formatNumber(activeContacts.length)}
          hint="mit gültigem Opt-in"
          accent="#2b52f0"
        />
        <StatTile
          icon={Megaphone}
          label="Versendete Anzeigen"
          value={formatNumber(sent.length)}
          hint={`${formatNumber(totalDelivered)} Nachrichten zugestellt`}
          accent="#25d366"
        />
        <StatTile
          icon={BarChart3}
          label="Ø Öffnungsrate"
          value={`${openRate} %`}
          hint="gelesen / zugestellt"
          accent="#8b5cf6"
        />
        <StatTile
          icon={Euro}
          label="Kosten (versendet)"
          value={formatEUR(totalCost)}
          hint="geschätzte Meta-Gebühren"
          accent="#f59e0b"
        />
      </div>

      {/* Recent campaigns */}
      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-lg font-semibold">Letzte Anzeigen</h2>
            <Button asChild variant="ghost" size="sm">
              <Link href="/app/campaigns">
                Alle ansehen <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>

          {tenantCampaigns.length === 0 ? (
            <Card className="p-10 text-center">
              <Megaphone className="mx-auto mb-3 size-8 text-muted-foreground" />
              <p className="text-sm text-muted-foreground">
                Noch keine Anzeigen. Erstelle deine erste!
              </p>
              <Button asChild className="mt-4">
                <Link href="/app/campaigns/new">
                  <PlusCircle className="size-4" /> Neue Anzeige
                </Link>
              </Button>
            </Card>
          ) : (
            <Card className="divide-y divide-border">
              {tenantCampaigns.slice(0, 5).map((c) => (
                <Link
                  key={c.id}
                  href={`/app/campaigns/${c.id}`}
                  className="flex items-center gap-4 p-4 transition-colors hover:bg-muted/50"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="truncate font-medium">{c.title || "Ohne Titel"}</span>
                      <StatusBadge status={c.status} />
                    </div>
                    <div className="mt-0.5 truncate text-xs text-muted-foreground">
                      {c.status === "sent" && c.sentAt
                        ? `Versendet am ${formatDate(c.sentAt)}`
                        : `Erstellt am ${formatDate(c.createdAt)}`}
                    </div>
                  </div>
                  {c.status === "sent" && (
                    <div className="hidden shrink-0 items-center gap-4 text-right text-xs text-muted-foreground sm:flex">
                      <span>
                        <span className="block font-semibold text-foreground">
                          {formatNumber(c.stats.delivered)}
                        </span>
                        zugestellt
                      </span>
                      <span>
                        <span className="block font-semibold text-foreground">
                          {c.stats.clicks}
                        </span>
                        Klicks
                      </span>
                    </div>
                  )}
                  <ArrowRight className="size-4 shrink-0 text-muted-foreground" />
                </Link>
              ))}
            </Card>
          )}
        </div>

        {/* Quick start */}
        <div>
          <h2 className="mb-3 text-lg font-semibold">Schnellstart</h2>
          <Card className="overflow-hidden">
            <div className="bg-brand-600 p-5 text-white">
              <MousePointerClick className="mb-2 size-6" />
              <h3 className="text-base font-semibold">In 3 Schritten zur Anzeige</h3>
            </div>
            <ol className="space-y-3 p-5 text-sm">
              {[
                "Bild hochladen & Angebot eintippen",
                "Ton wählen – KI schreibt es schön",
                "Zielgruppe wählen & senden",
              ].map((t, i) => (
                <li key={t} className="flex items-start gap-3">
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-brand-50 text-xs font-bold text-brand-700">
                    {i + 1}
                  </span>
                  <span className="text-foreground">{t}</span>
                </li>
              ))}
            </ol>
            <div className="px-5 pb-5">
              <Button asChild className="w-full">
                <Link href="/app/campaigns/new">
                  Jetzt starten <ArrowRight className="size-4" />
                </Link>
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
