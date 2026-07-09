import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Check,
  Image as ImageIcon,
  MessageCircle,
  QrCode,
  Send,
  ShieldCheck,
  Sparkles,
  Users,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/ui/logo";
import { Badge } from "@/components/ui/badge";
import { WhatsAppPreview } from "@/components/whatsapp-preview";
import { BRAND } from "@/lib/brand";

const HERO_MESSAGE = `🔥 Bio-Wochen bei Nahgut!

Diese Woche schenken wir dir **25 % auf alle regionalen Bio-Produkte** – von knackigem Gemüse bis zum Bauernhof-Joghurt.

Nur noch bis Samstag. Schau vorbei! 🥕`;

const FEATURES = [
  {
    icon: Sparkles,
    title: "KI-Text, der verkauft",
    text: "Tipp deine rohe Idee ein, wähle einen Ton – die KI macht daraus eine schöne, wirksame WhatsApp-Nachricht auf Deutsch.",
  },
  {
    icon: ImageIcon,
    title: "Bild + Text kombiniert",
    text: "Lade dein Angebotsbild hoch und sieh in Echtzeit, wie die fertige Anzeige beim Kunden im Chat ankommt.",
  },
  {
    icon: Users,
    title: "Zielgruppen & Filialen",
    text: "Sprich alle an – oder gezielt einzelne Filialen und Interessensgruppen. Jede Nachricht landet bei den Richtigen.",
  },
  {
    icon: QrCode,
    title: "Opt-in per QR-Code",
    text: "Kunden tragen sich DSGVO-konform selbst ein – über einen Link oder QR-Aufsteller an der Kassa.",
  },
  {
    icon: Send,
    title: "Automatischer Versand",
    text: "Ein Klick – und deine Anzeige geht als persönliche WhatsApp-Nachricht an deine ganze Kundenliste.",
  },
  {
    icon: BarChart3,
    title: "Klare Auswertung",
    text: "Sieh, wie viele zugestellt, gelesen und geklickt haben. Lerne, was deine Kunden bewegt.",
  },
];

const STEPS = [
  {
    n: "1",
    title: "Bild & Text hinzufügen",
    text: "Lade dein Angebotsbild hoch und schreib in ein paar Worten, worum es geht – ganz ohne Marketing-Kauderwelsch.",
  },
  {
    n: "2",
    title: "KI schreibt es schön",
    text: "Wähle einen Ton und die KI formuliert daraus eine überzeugende Nachricht. Anpassen kannst du sie jederzeit.",
  },
  {
    n: "3",
    title: "Automatisch versenden",
    text: "Zielgruppe wählen, senden – und deine Anzeige erreicht deine Kunden dort, wo sie fast alles lesen: WhatsApp.",
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-dvh bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-border/70 bg-background/80 backdrop-blur-lg">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <Logo />
          <nav className="hidden items-center gap-8 text-sm font-medium text-muted-foreground md:flex">
            <a href="#funktionen" className="hover:text-foreground">Funktionen</a>
            <a href="#ablauf" className="hover:text-foreground">So funktioniert&apos;s</a>
            <a href="#vorschau" className="hover:text-foreground">Vorschau</a>
          </nav>
          <div className="flex items-center gap-2">
            <Button asChild variant="ghost" size="sm">
              <Link href="/login">Anmelden</Link>
            </Button>
            <Button asChild size="sm">
              <Link href="/login">
                Kostenlos starten <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="bg-hero-glow absolute inset-0 -z-10" />
        <div className="bg-grid absolute inset-0 -z-10 opacity-60 [mask-image:radial-gradient(60%_50%_at_50%_0%,black,transparent)]" />
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:grid-cols-2 md:py-24">
          <div className="animate-fade-up">
            <Badge variant="brand" className="mb-5 px-3 py-1">
              <ShieldCheck className="size-3.5" /> WhatsApp Business API · DSGVO-konform
            </Badge>
            <h1 className="text-balance text-4xl font-extrabold leading-[1.08] tracking-tight text-foreground md:text-[3.35rem]">
              Anzeigen schreiben.{" "}
              <span className="text-brand-600">KI verschönert.</span>{" "}
              WhatsApp verschickt.
            </h1>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-muted-foreground">
              {BRAND.name} ist die einfachste Art, Angebote zu bewerben:
              Bild hochladen, Text eintippen, von der KI aufhübschen lassen –
              und automatisch an deine WhatsApp-Kundenliste senden.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button asChild size="lg">
                <Link href="/login">
                  Jetzt Anzeige erstellen <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="#ablauf">So funktioniert&apos;s</Link>
              </Button>
            </div>
            <div className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
              {["98 % Öffnungsrate", "In unter 2 Minuten", "Kein Vertrag nötig"].map(
                (t) => (
                  <span key={t} className="inline-flex items-center gap-1.5">
                    <Check className="size-4 text-wa" /> {t}
                  </span>
                ),
              )}
            </div>
          </div>

          <div className="animate-fade-up [animation-delay:120ms]">
            <div className="relative">
              <div className="absolute -inset-6 -z-10 rounded-full bg-wa/10 blur-3xl" />
              <WhatsAppPreview
                senderName="Nahgut Märkte"
                brandColor="#e11d48"
                message={HERO_MESSAGE}
                time="14:32"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="border-y border-border bg-card">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-5 py-10 sm:grid-cols-3">
          {[
            { big: "98 %", small: "der WhatsApp-Nachrichten werden gelesen" },
            { big: "5×", small: "mehr Conversions als klassischer E-Mail-Newsletter" },
            { big: "< 2 Min.", small: "von der Idee zur fertig versendeten Anzeige" },
          ].map((s) => (
            <div key={s.big} className="text-center">
              <div className="text-4xl font-extrabold tracking-tight text-brand-600">
                {s.big}
              </div>
              <div className="mt-1 text-sm text-muted-foreground">{s.small}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="funktionen" className="mx-auto max-w-6xl px-5 py-20">
        <div className="mx-auto max-w-2xl text-center">
          <Badge variant="brand" className="mb-4">Funktionen</Badge>
          <h2 className="text-balance text-3xl font-bold tracking-tight md:text-4xl">
            Alles, um Kunden auf WhatsApp zu erreichen
          </h2>
          <p className="mt-4 text-muted-foreground">
            Von der Idee bis zur Auswertung – ohne Agentur, ohne Technik-Kopfweh.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => (
            <div
              key={f.title}
              className="group rounded-xl border border-border bg-card p-6 shadow-card transition-all hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-soft"
            >
              <div className="mb-4 inline-flex size-11 items-center justify-center rounded-lg bg-brand-50 text-brand-600 transition-colors group-hover:bg-brand-600 group-hover:text-white">
                <f.icon className="size-5" />
              </div>
              <h3 className="text-lg font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {f.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section id="ablauf" className="border-y border-border bg-card">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <div className="mx-auto max-w-2xl text-center">
            <Badge variant="brand" className="mb-4">In 3 Schritten</Badge>
            <h2 className="text-balance text-3xl font-bold tracking-tight md:text-4xl">
              So einfach geht&apos;s
            </h2>
          </div>
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {STEPS.map((s, i) => (
              <div key={s.n} className="relative">
                <div className="flex size-12 items-center justify-center rounded-xl bg-brand-600 text-lg font-bold text-white shadow-soft">
                  {s.n}
                </div>
                {i < STEPS.length - 1 && (
                  <div className="absolute left-12 top-6 hidden h-px w-[calc(100%-2rem)] bg-gradient-to-r from-brand-200 to-transparent md:block" />
                )}
                <h3 className="mt-5 text-xl font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {s.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Preview showcase */}
      <section id="vorschau" className="mx-auto max-w-6xl px-5 py-20">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div>
            <Badge variant="brand" className="mb-4">
              <MessageCircle className="size-3.5" /> Persönlich statt Gruppe
            </Badge>
            <h2 className="text-balance text-3xl font-bold tracking-tight md:text-4xl">
              Kommt als persönliche Nachricht an – nicht in einer Gruppe
            </h2>
            <p className="mt-4 text-muted-foreground">
              Über die offizielle WhatsApp Business API landet deine Anzeige als
              ganz normaler 1:1-Chat beim Kunden. Kein anonymer Broadcast, keine
              Gruppe, in der sich alle sehen – sondern eine direkte, persönliche
              Nachricht mit hoher Aufmerksamkeit.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                "Nur an Kunden mit ausdrücklicher Zustimmung (Opt-in)",
                "Deine Marke als Absender – seriös und wiedererkennbar",
                "Bild, Text und Call-to-Action in einer Nachricht",
                "Zustellung & Lesestatus transparent messbar",
              ].map((t) => (
                <li key={t} className="flex items-start gap-2.5 text-sm">
                  <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-wa/15 text-wa-dark">
                    <Check className="size-3.5" />
                  </span>
                  <span className="text-foreground">{t}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative">
            <div className="absolute -inset-8 -z-10 rounded-full bg-brand-100/60 blur-3xl" />
            <WhatsAppPreview
              senderName="Bäckerei Sonnblick"
              brandColor="#d97706"
              message={
                "✨ Frisch aus dem Ofen!\n\nAb morgen gibt es unser **Dinkel-Nuss-Brot** wieder – nur am Wochenende.\n\nReservier dir deins gleich per Antwort. 🥖"
              }
              time="08:05"
            />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-5 pb-20">
        <div className="relative overflow-hidden rounded-2xl bg-brand-600 px-8 py-14 text-center shadow-soft md:px-16">
          <div className="bg-grid absolute inset-0 opacity-20" />
          <div className="relative">
            <Zap className="mx-auto mb-4 size-8 text-white" />
            <h2 className="text-balance text-3xl font-bold tracking-tight text-white md:text-4xl">
              Bereit für deine erste Anzeige?
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-brand-100">
              Teste {BRAND.name} mit Demo-Daten – ganz ohne Anmeldung. In zwei
              Minuten hast du deine erste Anzeige erstellt.
            </p>
            <div className="mt-8 flex justify-center">
              <Button asChild size="lg" variant="wa">
                <Link href="/login">
                  Demo starten <ArrowRight className="size-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-sm text-muted-foreground sm:flex-row">
          <Logo />
          <p>{BRAND.tagline} · Prototyp — Versand simuliert.</p>
          <p>© 2026 {BRAND.name}</p>
        </div>
      </footer>
    </div>
  );
}
