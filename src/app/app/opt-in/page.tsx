"use client";

import * as React from "react";
import {
  Check,
  Copy,
  ExternalLink,
  QrCode as QrIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/app/page-header";
import { QrCodeImage } from "@/components/app/qr-code";
import { useStore } from "@/lib/store";

export default function OptInPage() {
  const { currentTenant } = useStore();
  const [origin, setOrigin] = React.useState("");
  const [copied, setCopied] = React.useState(false);

  React.useEffect(() => {
    setOrigin(window.location.origin);
  }, []);

  const link = `${origin}/join/${currentTenant!.slug}`;

  const copy = async () => {
    await navigator.clipboard.writeText(link);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div>
      <PageHeader
        title="Anmeldeseite"
        description="So sammelst du neue Kontakte – DSGVO-konform mit ausdrücklicher Zustimmung."
      />

      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <div className="space-y-5">
          <Card className="p-5">
            <h2 className="text-base font-semibold">Dein Anmelde-Link</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Teile diesen Link oder den QR-Code – z.B. auf Kassenbons,
              Aufstellern, in Social Media oder auf deiner Website.
            </p>
            <div className="mt-4 flex flex-col gap-2 sm:flex-row">
              <div className="flex flex-1 items-center rounded-lg border border-border bg-muted/50 px-3 py-2.5 text-sm">
                <span className="truncate">{link}</span>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" onClick={copy}>
                  {copied ? (
                    <>
                      <Check className="size-4 text-wa-dark" /> Kopiert
                    </>
                  ) : (
                    <>
                      <Copy className="size-4" /> Kopieren
                    </>
                  )}
                </Button>
                <Button asChild variant="outline">
                  <a href={link} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="size-4" /> Öffnen
                  </a>
                </Button>
              </div>
            </div>
          </Card>

          <Card className="p-5">
            <h2 className="text-base font-semibold">So funktioniert Opt-in</h2>
            <ol className="mt-3 space-y-3 text-sm">
              {[
                "Kunde scannt den QR-Code oder öffnet den Link.",
                "Er trägt Name & WhatsApp-Nummer ein und stimmt aktiv zu.",
                "Der Kontakt landet automatisch in deiner Liste – ab dann darfst du ihm Angebote schicken.",
                "Abmelden ist jederzeit mit einer kurzen Nachricht möglich.",
              ].map((t, i) => (
                <li key={t} className="flex items-start gap-3">
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-brand-50 text-xs font-bold text-brand-700">
                    {i + 1}
                  </span>
                  <span>{t}</span>
                </li>
              ))}
            </ol>
            <div className="mt-4 rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-800">
              <strong>Rechtlicher Hinweis:</strong> Für WhatsApp-Marketing ist
              ein dokumentiertes Opt-in Pflicht (DSGVO). Nahfunk speichert
              Zeitpunkt und Zustimmung für jeden Kontakt.
            </div>
          </Card>
        </div>

        {/* QR card */}
        <div className="lg:sticky lg:top-8 lg:h-fit">
          <Card className="p-6 text-center">
            <Badge variant="brand" className="mx-auto mb-4">
              <QrIcon className="size-3.5" /> Zum Aufstellen
            </Badge>
            <div className="flex justify-center">
              {origin && (
                <div className="rounded-xl border border-border p-3">
                  <QrCodeImage value={link} size={200} />
                </div>
              )}
            </div>
            <p className="mt-4 text-sm font-semibold">
              {currentTenant!.name}
            </p>
            <p className="text-xs text-muted-foreground">
              Jetzt für WhatsApp-Angebote anmelden
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
}
