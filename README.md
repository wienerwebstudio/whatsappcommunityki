# Nahfunk – WhatsApp-Anzeigen mit KI

Plattform, mit der lokale Betriebe (z.B. Supermarkt-Ketten, Bäckereien)
**Werbeanzeigen erstellen**: Bild hochladen, Text eintippen, von einer **KI schön
umschreiben** lassen und **automatisch per WhatsApp** an ihre Opt-in-Kundenliste
versenden.

> **Status: Prototyp.** Die Oberfläche und der komplette Ablauf funktionieren
> end-to-end. Die KI-Umschreibung läuft echt (Claude, sobald ein API-Key gesetzt
> ist – sonst mit einer Beispiel-Umschreibung). Der **WhatsApp-Versand ist
> simuliert** und hinter einer Schnittstelle gekapselt, sodass später die echte
> WhatsApp Business Cloud API von Meta eingesteckt werden kann.

## Was drin ist

- **Landing Page** im Stil moderner WhatsApp-Marketing-Anbieter (professionelles
  Blau, WhatsApp-Grün als Akzent, viel Weißraum).
- **Multi-Tenant / SaaS**: mehrere Betriebe, je eigener Login und eigene
  Kontaktliste (Demo-Login ohne Passwort).
- **Anzeigen-Editor** (Kernstück): Bild-Upload, Stichwort-Text, Ton-Vorlagen,
  KI-Umschreibung, **Live-WhatsApp-Vorschau**, Zielgruppen-/Filial-Auswahl,
  Empfängerzahl + Kostenschätzung, Versand.
- **Kontakte** mit Segmenten/Filialen, manuellem Hinzufügen und Statusanzeige.
- **Öffentliche Opt-in-Anmeldeseite** (`/join/<slug>`) mit QR-Code – DSGVO-konform.
- **Auswertung** je Anzeige (zugestellt, gelesen, Klicks, Kosten).
- **Einstellungen**: Absendername, Markenfarbe, Platzhalter für die WhatsApp-API.

## Warum WhatsApp Business API (und nicht „Community")

Anbieter wie ChatArmin verschicken **nicht** über WhatsApp-Communities/Gruppen,
sondern über die **offizielle WhatsApp Business Cloud API**. Die Nachricht kommt
dann als **persönlicher 1:1-Chat** beim Kunden an (nicht als Gruppe). Voraussetzung:
ausdrückliches **Opt-in** und von Meta genehmigte Marketing-**Templates**.
Kosten in DE/AT: ~0,1131 € pro zugestellter Marketing-Nachricht.

Diese Logik ist im Prototyp abgebildet (Opt-in, Kostenschätzung, Template-Hinweis),
der Versand aber simuliert.

## Tech-Stack

- **Next.js 15** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS v4** (eigenes Design-System, shadcn-artige Komponenten)
- **@anthropic-ai/sdk** für die KI-Textumschreibung
- **qrcode** für die Opt-in-QR-Codes
- Daten im Prototyp: Seed-Demodaten + Client-Store (React Context + `localStorage`).
  Sauber gekapselt, damit später z.B. Supabase/Postgres eingesetzt werden kann.

## Loslegen

```bash
npm install
cp .env.example .env.local   # optional: ANTHROPIC_API_KEY eintragen
npm run dev
# http://localhost:3000
```

Ohne `ANTHROPIC_API_KEY` funktioniert alles – die KI-Umschreibung nutzt dann eine
Beispiel-Version. Mit Key schreibt Claude den Text wirklich um.

## Ablauf zum Ausprobieren

1. `/login` → einen Demo-Betrieb wählen (z.B. **Nahgut Märkte**).
2. **Neue Anzeige** → Bild hochladen, Stichworte eintippen, Ton wählen,
   **„Mit KI umschreiben"**, Vorschau prüfen.
3. **Zielgruppe** wählen (alle oder einzelne Filialen/Interessen) → **Senden**
   (simuliert) → **Auswertung** ansehen.
4. **Anmeldeseite** öffnen → QR-Code/Link teilen → unter `/join/nahgut`
   trägt sich ein Kunde selbst ein.

## Projektstruktur (Auszug)

```
src/
  app/
    page.tsx                 Landing Page
    login/                   Demo-Login
    join/[slug]/             öffentliche Opt-in-Anmeldeseite
    app/                     eingeloggter Bereich (Dashboard, Anzeigen, Kontakte …)
    api/rewrite/             KI-Umschreibung (Claude + Mock-Fallback)
    api/send/                simulierter WhatsApp-Versand
  components/                UI- und App-Komponenten (inkl. WhatsApp-Vorschau)
  lib/                       Typen, Seed-Daten, Store, KI-Prompts, WhatsApp-Provider
```

## Weg zum Echtbetrieb (nächste Schritte)

1. Meta Business Account + verifizierte Absendernummer, WhatsApp Cloud API.
2. Marketing-Templates bei Meta einreichen/genehmigen lassen.
3. `CloudApiProvider` in `src/lib/whatsapp.ts` implementieren und über
   `WHATSAPP_ACCESS_TOKEN` / `WHATSAPP_PHONE_NUMBER_ID` aktivieren.
4. Datenhaltung von `localStorage` auf eine echte DB (z.B. Supabase) umstellen.
5. Login/Team-Verwaltung, Import (CSV), Terminplanung für Aussendungen.
