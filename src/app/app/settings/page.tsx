"use client";

import * as React from "react";
import { Check, Plug, RotateCcw, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/app/page-header";
import { useStore } from "@/lib/store";

const COLORS = [
  "#e11d48",
  "#d97706",
  "#16a34a",
  "#2b52f0",
  "#8b5cf6",
  "#0ea5e9",
  "#0f1729",
];

export default function SettingsPage() {
  const { currentTenant, updateTenant, resetDemo } = useStore();
  const [name, setName] = React.useState(currentTenant!.name);
  const [sender, setSender] = React.useState(currentTenant!.senderName);
  const [color, setColor] = React.useState(currentTenant!.brandColor);
  const [saved, setSaved] = React.useState(false);

  const save = () => {
    updateTenant({ name, senderName: sender, brandColor: color });
    setSaved(true);
    setTimeout(() => setSaved(false), 1800);
  };

  return (
    <div>
      <PageHeader
        title="Einstellungen"
        description="Betrieb, Absender und WhatsApp-Anbindung verwalten."
      />

      <div className="space-y-6">
        {/* Betrieb */}
        <Card className="p-5">
          <h2 className="text-base font-semibold">Betrieb</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Diese Angaben erscheinen als Absender in der WhatsApp-Nachricht.
          </p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="name">Name des Betriebs</Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="sender">Absendername (WhatsApp)</Label>
              <Input
                id="sender"
                value={sender}
                onChange={(e) => setSender(e.target.value)}
              />
            </div>
          </div>
          <div className="mt-4 space-y-2">
            <Label>Markenfarbe</Label>
            <div className="flex flex-wrap gap-2">
              {COLORS.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setColor(c)}
                  className="flex size-9 items-center justify-center rounded-full ring-offset-2 transition-all"
                  style={{
                    backgroundColor: c,
                    boxShadow: color === c ? `0 0 0 2px ${c}` : undefined,
                  }}
                  aria-label={c}
                >
                  {color === c && <Check className="size-4 text-white" />}
                </button>
              ))}
            </div>
          </div>
          <div className="mt-5">
            <Button onClick={save}>
              {saved ? (
                <>
                  <Check className="size-4" /> Gespeichert
                </>
              ) : (
                <>
                  <Save className="size-4" /> Speichern
                </>
              )}
            </Button>
          </div>
        </Card>

        {/* WhatsApp connection */}
        <Card className="p-5">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold">WhatsApp-Anbindung</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Verbindung zur offiziellen WhatsApp Business Cloud API (Meta).
              </p>
            </div>
            <Badge variant="warning">
              <Plug className="size-3.5" /> Simuliert (Demo)
            </Badge>
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="pnid">Phone Number ID</Label>
              <Input id="pnid" placeholder="z.B. 123456789012345" disabled />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="token">Access Token</Label>
              <Input id="token" type="password" placeholder="••••••••••••" disabled />
            </div>
          </div>

          <div className="mt-4 rounded-lg border border-border bg-muted/40 p-4 text-sm text-muted-foreground">
            <p className="font-medium text-foreground">Für den Echtbetrieb nötig:</p>
            <ul className="mt-2 list-inside list-disc space-y-1">
              <li>Meta Business Account + verifizierte Absendernummer</li>
              <li>Von Meta genehmigte Marketing-Vorlagen (Templates)</li>
              <li>Dokumentiertes Opt-in je Kontakt (bereits erfüllt)</li>
            </ul>
            <p className="mt-2">
              Danach werden die Zugangsdaten hier hinterlegt und der Versand
              läuft automatisch über die echte API – die Oberfläche bleibt
              gleich.
            </p>
          </div>
        </Card>

        {/* Demo reset */}
        <Card className="flex flex-col items-start justify-between gap-3 p-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-base font-semibold">Demo-Daten zurücksetzen</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Setzt alle Kontakte, Anzeigen und Einstellungen auf den
              Ausgangszustand zurück.
            </p>
          </div>
          <Button
            variant="outline"
            onClick={() => {
              if (confirm("Alle lokalen Demo-Daten zurücksetzen?")) resetDemo();
            }}
          >
            <RotateCcw className="size-4" /> Zurücksetzen
          </Button>
        </Card>
      </div>
    </div>
  );
}
