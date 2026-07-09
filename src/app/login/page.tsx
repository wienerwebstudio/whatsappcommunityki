"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, LogIn } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Logo } from "@/components/ui/logo";
import { WhatsAppPreview } from "@/components/whatsapp-preview";
import { useStore } from "@/lib/store";
import { initials } from "@/lib/utils";

export default function LoginPage() {
  const { tenants, login } = useStore();
  const router = useRouter();

  const signIn = (tenantId: string) => {
    login(tenantId);
    router.push("/app");
  };

  return (
    <div className="grid min-h-dvh lg:grid-cols-2">
      {/* Left: form */}
      <div className="flex flex-col px-6 py-8 sm:px-12">
        <Link href="/" className="inline-flex">
          <Logo />
        </Link>

        <div className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center py-10">
          <Badge variant="brand" className="mb-4 w-fit">
            Demo-Zugang
          </Badge>
          <h1 className="text-2xl font-bold tracking-tight">Willkommen zurück</h1>
          <p className="mt-1.5 text-sm text-muted-foreground">
            Melde dich als einer der Demo-Betriebe an. Alle Daten sind
            Beispieldaten und bleiben lokal in deinem Browser.
          </p>

          {/* Demo tenants */}
          <div className="mt-6 space-y-2.5">
            {tenants.map((t) => (
              <button
                key={t.id}
                onClick={() => signIn(t.id)}
                className="group flex w-full items-center gap-3 rounded-xl border border-border bg-card p-3.5 text-left shadow-card transition-all hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-soft"
              >
                <span
                  className="flex size-10 shrink-0 items-center justify-center rounded-lg text-sm font-semibold text-white"
                  style={{ backgroundColor: t.brandColor }}
                >
                  {initials(t.name)}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-semibold">{t.name}</span>
                  <span className="block truncate text-xs text-muted-foreground">
                    {t.industry} · Plan {t.plan}
                  </span>
                </span>
                <ArrowRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-brand-600" />
              </button>
            ))}
          </div>

          <div className="my-6 flex items-center gap-3 text-xs text-muted-foreground">
            <span className="h-px flex-1 bg-border" />
            oder klassisch
            <span className="h-px flex-1 bg-border" />
          </div>

          {/* Mock form */}
          <form
            className="space-y-3"
            onSubmit={(e) => {
              e.preventDefault();
              signIn(tenants[0]?.id);
            }}
          >
            <div className="space-y-1.5">
              <Label htmlFor="email">E-Mail</Label>
              <Input
                id="email"
                type="email"
                placeholder="du@betrieb.at"
                defaultValue="demo@nahgut.at"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="pw">Passwort</Label>
              <Input id="pw" type="password" placeholder="••••••••" defaultValue="demo1234" />
            </div>
            <Button type="submit" size="lg" className="w-full">
              <LogIn className="size-4" /> Anmelden
            </Button>
          </form>

          <p className="mt-6 text-center text-xs text-muted-foreground">
            Noch kein Konto?{" "}
            <Link href="/app" className="font-medium text-brand-600 hover:underline">
              Demo ausprobieren
            </Link>
          </p>
        </div>
      </div>

      {/* Right: brand panel */}
      <div className="relative hidden items-center justify-center overflow-hidden bg-brand-600 lg:flex">
        <div className="bg-grid absolute inset-0 opacity-20" />
        <div className="relative z-10 flex flex-col items-center px-10 text-center">
          <h2 className="max-w-sm text-balance text-2xl font-bold text-white">
            Deine Angebote. Schön geschrieben. Direkt auf WhatsApp.
          </h2>
          <div className="mt-8">
            <WhatsAppPreview
              senderName="Nahgut Märkte"
              brandColor="#e11d48"
              message={"👨‍👩‍👧 Familien-Freitag!\n\nDiesen Freitag: **2 Packungen kaufen – nur 1 bezahlen.**\n\nWir sehen uns! 💙"}
              time="09:30"
              className="max-w-[280px]"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
