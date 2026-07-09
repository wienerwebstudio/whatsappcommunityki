"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Loader2,
  Send,
  Sparkles,
  Wand2,
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { ImageUpload } from "@/components/app/image-upload";
import { ToneSelector } from "@/components/app/tone-selector";
import { SegmentPicker } from "@/components/app/segment-picker";
import { WhatsAppPreview } from "@/components/whatsapp-preview";
import {
  estimateCampaignCost,
  newDraftCampaign,
  useStore,
} from "@/lib/store";
import type { Campaign, SendReport, ToneId } from "@/lib/types";
import { formatEUR, formatNumber } from "@/lib/utils";

type SendState = "idle" | "sending" | "done";

export default function NewCampaignPage() {
  const {
    currentTenant,
    tenantSegments,
    recipientsFor,
    saveCampaign,
    markSent,
  } = useStore();
  const router = useRouter();

  const [id] = React.useState(
    () => newDraftCampaign(currentTenant!.id).id,
  );
  const [title, setTitle] = React.useState("");
  const [original, setOriginal] = React.useState("");
  const [tone, setTone] = React.useState<ToneId>("angebot");
  const [imageUrl, setImageUrl] = React.useState<string | null>(null);
  const [imageName, setImageName] = React.useState<string | undefined>();
  const [rewritten, setRewritten] = React.useState("");
  const [segmentIds, setSegmentIds] = React.useState<string[]>([]);

  const [rewriting, setRewriting] = React.useState(false);
  const [rewriteSource, setRewriteSource] = React.useState<string | null>(null);
  const [error, setError] = React.useState<string | null>(null);

  const [sendState, setSendState] = React.useState<SendState>("idle");
  const [report, setReport] = React.useState<SendReport | null>(null);

  const recipients = recipientsFor(segmentIds).length;
  const cost = estimateCampaignCost(recipients);
  const previewText = rewritten || original;
  const senderName = currentTenant!.senderName;

  const buildCampaign = (status: Campaign["status"]): Campaign => ({
    ...newDraftCampaign(currentTenant!.id),
    id,
    title: title.trim() || original.slice(0, 40) || "Neue Anzeige",
    originalText: original,
    rewrittenText: rewritten,
    tone,
    imageUrl,
    imageName,
    segmentIds,
    status,
    estimatedCost: status === "sent" ? cost : 0,
  });

  const handleRewrite = async () => {
    if (original.trim().length < 3) {
      setError("Bitte gib zuerst ein paar Worte zu deinem Angebot ein.");
      return;
    }
    setError(null);
    setRewriting(true);
    try {
      const res = await fetch("/api/rewrite", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: original, tone, senderName }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Fehler beim Umschreiben");
      setRewritten(data.text);
      setRewriteSource(data.source);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Unbekannter Fehler");
    } finally {
      setRewriting(false);
    }
  };

  const handleSaveDraft = () => {
    saveCampaign(buildCampaign("draft"));
    router.push("/app/campaigns");
  };

  const handleSend = async () => {
    if (!previewText.trim()) {
      setError("Es gibt noch keinen Nachrichtentext zum Senden.");
      return;
    }
    if (recipients === 0) {
      setError("Deine Zielgruppe enthält keine aktiven Kontakte.");
      return;
    }
    setError(null);
    // Kampagne vor dem Senden sichern
    saveCampaign(buildCampaign("draft"));
    setSendState("sending");
    try {
      const res = await fetch("/api/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          campaignId: id,
          recipients,
          message: previewText,
          senderName,
          imageUrl,
          tone,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Versand fehlgeschlagen");
      markSent(id, data.report);
      setReport(data.report);
      setSendState("done");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Versand fehlgeschlagen");
      setSendState("idle");
    }
  };

  return (
    <div>
      <Link
        href="/app/campaigns"
        className="mb-4 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-4" /> Zurück zu Anzeigen
      </Link>

      <div className="mb-7">
        <h1 className="text-2xl font-bold tracking-tight">Neue Anzeige</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Bild und Text hinzufügen, von der KI aufhübschen lassen und an deine
          Zielgruppe senden.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        {/* Editor */}
        <div className="space-y-5">
          {/* 1. Bild */}
          <Card className="p-5">
            <StepLabel n={1} title="Bild (optional)" />
            <div className="mt-3">
              <ImageUpload
                value={imageUrl}
                fileName={imageName}
                onChange={(url, name) => {
                  setImageUrl(url);
                  setImageName(name);
                }}
              />
            </div>
          </Card>

          {/* 2. Text + Ton */}
          <Card className="p-5">
            <StepLabel n={2} title="Dein Angebot & Ton" />
            <div className="mt-3 space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="title">Interne Bezeichnung (optional)</Label>
                <Input
                  id="title"
                  placeholder="z.B. Bio-Wochen KW28"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="text">
                  Worum geht&apos;s? (Stichworte reichen)
                </Label>
                <Textarea
                  id="text"
                  placeholder="z.B. diese woche 25% auf alle regionalen bio produkte, nur bis samstag"
                  value={original}
                  onChange={(e) => setOriginal(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label>Ton der Nachricht</Label>
                <ToneSelector value={tone} onChange={setTone} />
              </div>

              <Button
                onClick={handleRewrite}
                disabled={rewriting || original.trim().length < 3}
                variant="primary"
                className="w-full"
              >
                {rewriting ? (
                  <>
                    <Loader2 className="size-4 animate-spin" /> KI schreibt …
                  </>
                ) : (
                  <>
                    <Wand2 className="size-4" />
                    {rewritten ? "Neu umschreiben" : "Mit KI umschreiben"}
                  </>
                )}
              </Button>
            </div>
          </Card>

          {/* 3. Ergebnis */}
          {(rewritten || rewriting) && (
            <Card className="p-5">
              <div className="flex items-center justify-between">
                <StepLabel n={3} title="Fertiger Text" />
                {rewriteSource && (
                  <Badge variant={rewriteSource === "ai" ? "brand" : "muted"}>
                    <Sparkles className="size-3" />
                    {rewriteSource === "ai" ? "KI-generiert" : "Beispiel"}
                  </Badge>
                )}
              </div>
              <p className="mt-1 text-xs text-muted-foreground">
                Du kannst den Text frei anpassen – die Vorschau rechts
                aktualisiert sich live.
              </p>
              <Textarea
                className="mt-3 min-h-[150px]"
                value={rewritten}
                onChange={(e) => setRewritten(e.target.value)}
                placeholder={rewriting ? "Einen Moment …" : ""}
              />
            </Card>
          )}

          {/* 4. Zielgruppe */}
          <Card className="p-5">
            <StepLabel n={4} title="Zielgruppe" />
            <p className="mt-1 text-xs text-muted-foreground">
              Wähle einzelne Filialen/Interessen oder sende an alle.
            </p>
            <div className="mt-4">
              <SegmentPicker
                segments={tenantSegments}
                value={segmentIds}
                onChange={setSegmentIds}
                countFor={(ids) => recipientsFor(ids).length}
              />
            </div>
          </Card>

          {error && (
            <div className="flex items-start gap-2 rounded-lg border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700">
              <AlertCircle className="mt-0.5 size-4 shrink-0" />
              {error}
            </div>
          )}
        </div>

        {/* Sticky preview + send */}
        <div className="lg:sticky lg:top-8 lg:h-fit">
          <div className="space-y-4">
            <WhatsAppPreview
              senderName={senderName}
              brandColor={currentTenant!.brandColor}
              message={previewText}
              imageUrl={imageUrl}
            />

            <Card className="p-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Empfänger</span>
                <span className="font-semibold">
                  {formatNumber(recipients)} Kontakte
                </span>
              </div>
              <div className="mt-1.5 flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Geschätzte Kosten</span>
                <span className="font-semibold">{formatEUR(cost)}</span>
              </div>
              <p className="mt-2 text-[11px] leading-snug text-muted-foreground">
                Marketing-Nachricht ~{formatEUR(0.1131)} pro Empfänger (Meta,
                DE/AT). Im Prototyp wird der Versand simuliert.
              </p>

              <Button
                onClick={handleSend}
                variant="wa"
                size="lg"
                className="mt-3 w-full"
                disabled={!previewText.trim() || recipients === 0}
              >
                <Send className="size-4" /> An {formatNumber(recipients)} senden
              </Button>
              <Button
                onClick={handleSaveDraft}
                variant="ghost"
                className="mt-1.5 w-full"
              >
                Als Entwurf speichern
              </Button>
            </Card>
          </div>
        </div>
      </div>

      {/* Send overlay */}
      {sendState !== "idle" && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <Card className="w-full max-w-sm p-8 text-center">
            {sendState === "sending" ? (
              <>
                <Loader2 className="mx-auto size-10 animate-spin text-brand-600" />
                <h3 className="mt-4 text-lg font-semibold">
                  Wird gesendet …
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Deine Anzeige geht an {formatNumber(recipients)} Kontakte.
                </p>
              </>
            ) : (
              report && (
                <>
                  <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-wa/15 text-wa-dark">
                    <CheckCircle2 className="size-8" />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold">Versendet! 🎉</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {formatNumber(report.delivered)} von{" "}
                    {formatNumber(report.recipients)} zugestellt · Kosten{" "}
                    {formatEUR(report.estimatedCost)}
                  </p>
                  {report.simulated && (
                    <Badge variant="muted" className="mt-3">
                      Simulierter Versand (Demo)
                    </Badge>
                  )}
                  <Button
                    className="mt-6 w-full"
                    onClick={() => router.push(`/app/campaigns/${id}`)}
                  >
                    Zur Auswertung
                  </Button>
                </>
              )
            )}
          </Card>
        </div>
      )}
    </div>
  );
}

function StepLabel({ n, title }: { n: number; title: string }) {
  return (
    <div className="flex items-center gap-2.5">
      <span className="flex size-6 items-center justify-center rounded-full bg-brand-600 text-xs font-bold text-white">
        {n}
      </span>
      <h2 className="text-base font-semibold">{title}</h2>
    </div>
  );
}
