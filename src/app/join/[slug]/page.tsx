"use client";

import * as React from "react";
import { useParams } from "next/navigation";
import { CheckCircle2, MessageCircle, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Logo } from "@/components/ui/logo";
import { useStore } from "@/lib/store";
import { initials } from "@/lib/utils";

export default function JoinPage() {
  const params = useParams<{ slug: string }>();
  const { ready, tenants, addOptIn } = useStore();

  const tenant = tenants.find((t) => t.slug === params.slug);

  const [name, setName] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [consent, setConsent] = React.useState(false);
  const [done, setDone] = React.useState(false);

  if (!ready) return null;

  if (!tenant) {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-background p-6">
        <Card className="max-w-sm p-8 text-center">
          <p className="text-muted-foreground">
            Diese Anmeldeseite existiert nicht.
          </p>
        </Card>
      </div>
    );
  }

  return (
    <div
      className="flex min-h-dvh flex-col items-center justify-center p-6"
      style={{
        background: `linear-gradient(160deg, ${tenant.brandColor}14, #f7f8fb 55%)`,
      }}
    >
      <div className="w-full max-w-md">
        <div className="mb-6 flex flex-col items-center text-center">
          <span
            className="flex size-16 items-center justify-center rounded-2xl text-xl font-bold text-white shadow-soft"
            style={{ backgroundColor: tenant.brandColor }}
          >
            {initials(tenant.name)}
          </span>
          <h1 className="mt-4 text-2xl font-bold tracking-tight">
            {tenant.name}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">{tenant.industry}</p>
        </div>

        <Card className="overflow-hidden">
          {done ? (
            <div className="p-8 text-center">
              <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-wa/15 text-wa-dark">
                <CheckCircle2 className="size-8" />
              </div>
              <h2 className="mt-4 text-xl font-semibold">Du bist dabei! 🎉</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Danke, {name.split(" ")[0]}! Ab jetzt erhältst du die besten
                Angebote von {tenant.name} direkt per WhatsApp. Zum Abmelden
                genügt jederzeit eine kurze Nachricht.
              </p>
            </div>
          ) : (
            <>
              <div className="flex items-center gap-2 bg-[#075e54] px-5 py-3 text-white">
                <MessageCircle className="size-5" />
                <span className="text-sm font-medium">
                  Angebote per WhatsApp erhalten
                </span>
              </div>
              <form
                className="space-y-4 p-6"
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!consent || !name.trim() || !phone.trim()) return;
                  addOptIn(tenant.id, { name: name.trim(), phone: phone.trim() });
                  setDone(true);
                }}
              >
                <div className="space-y-1.5">
                  <Label htmlFor="jname">Name</Label>
                  <Input
                    id="jname"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Vor- und Nachname"
                    required
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="jphone">WhatsApp-Nummer</Label>
                  <Input
                    id="jphone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+43 660 1234567"
                    required
                  />
                </div>

                <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-border bg-muted/40 p-3 text-sm">
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="mt-0.5 size-4 accent-[#25d366]"
                    required
                  />
                  <span className="text-muted-foreground">
                    Ich möchte Angebote und Neuigkeiten von{" "}
                    <span className="font-medium text-foreground">
                      {tenant.name}
                    </span>{" "}
                    per WhatsApp erhalten und stimme der Verarbeitung meiner
                    Daten zu. Abmeldung jederzeit möglich.
                  </span>
                </label>

                <Button
                  type="submit"
                  variant="wa"
                  size="lg"
                  className="w-full"
                  disabled={!consent || !name.trim() || !phone.trim()}
                >
                  Jetzt anmelden
                </Button>

                <p className="flex items-center justify-center gap-1.5 text-center text-xs text-muted-foreground">
                  <ShieldCheck className="size-3.5" /> DSGVO-konform · keine
                  Weitergabe an Dritte
                </p>
              </form>
            </>
          )}
        </Card>

        <div className="mt-6 flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
          Bereitgestellt mit <Logo showText className="scale-90" />
        </div>
      </div>
    </div>
  );
}
