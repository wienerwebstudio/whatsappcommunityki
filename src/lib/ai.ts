import type { ToneId } from "@/lib/types";
import { TONE_MAP } from "@/lib/tones";

/** Standard-Modell für die Textumschreibung (per Env überschreibbar). */
export const REWRITE_MODEL =
  process.env.NAHFUNK_MODEL || "claude-haiku-4-5-20251001";

export function buildSystemPrompt() {
  return [
    "Du bist ein erfahrener Werbetexter für lokale Betriebe (Supermärkte, Bäckereien, Handel).",
    "Du schreibst kurze WhatsApp-Werbenachrichten auf Deutsch, die authentisch, freundlich und wirksam sind.",
    "",
    "Regeln:",
    "- Schreibe auf Deutsch, in der Du-Form (nahbar, aber professionell).",
    "- Länge passend für WhatsApp: kurz und gut lesbar, sinnvolle Zeilenumbrüche.",
    "- Erfinde KEINE Fakten: keine Preise, Rabatte, Daten oder Öffnungszeiten hinzufügen, die nicht im Ausgangstext stehen.",
    "- Übernimm alle konkreten Angaben (Prozente, Termine, Produkte) exakt.",
    "- Setze Emojis passend zum gewünschten Ton ein – dezent, nicht übertrieben.",
    "- Optional ein kurzer Call-to-Action am Ende, wenn es zum Ton passt.",
    "- Gib AUSSCHLIESSLICH den fertigen Nachrichtentext aus, ohne Anführungszeichen, ohne Vorrede, ohne Erklärungen.",
  ].join("\n");
}

export function buildUserPrompt(
  text: string,
  toneId: ToneId,
  senderName: string,
) {
  const tone = TONE_MAP[toneId];
  return [
    `Absender (Betrieb): ${senderName}`,
    `Gewünschter Ton: ${tone.label} – ${tone.promptHint}`,
    "",
    "Roher Ausgangstext des Betriebs:",
    `"""${text.trim()}"""`,
    "",
    "Schreibe daraus eine schöne WhatsApp-Werbenachricht.",
  ].join("\n");
}

/**
 * Fallback ohne API-Key: erzeugt eine plausibel aufgehübschte Version,
 * damit der Prototyp auch ohne Anthropic-Key demofähig bleibt.
 */
export function mockRewrite(
  text: string,
  toneId: ToneId,
  senderName: string,
): string {
  const clean = text.trim().replace(/\s+/g, " ");
  const firstSentence =
    clean.charAt(0).toUpperCase() + clean.slice(1);
  const punctuated = /[.!?]$/.test(firstSentence)
    ? firstSentence
    : firstSentence + ".";

  const openers: Record<ToneId, string> = {
    freundlich: `Hallo liebe Kundinnen und Kunden! 😊`,
    angebot: `🔥 Nicht verpassen!`,
    knapp: ``,
    hochwertig: `✨ Für Sie ausgesucht.`,
    saisonal: `🍂 Passend zur Saison bei ${senderName}:`,
  };
  const closers: Record<ToneId, string> = {
    freundlich: `Wir freuen uns auf deinen Besuch! – dein Team von ${senderName} 💙`,
    angebot: `👉 Nur solange der Vorrat reicht. Jetzt bei ${senderName} vorbeischauen!`,
    knapp: `– ${senderName}`,
    hochwertig: `Wir freuen uns auf Sie. ${senderName}.`,
    saisonal: `Bis bald bei ${senderName}! 🌟`,
  };

  const opener = openers[toneId];
  const closer = closers[toneId];
  const body =
    toneId === "knapp"
      ? punctuated
      : `${punctuated}`;

  return [opener, body, closer].filter(Boolean).join("\n\n");
}
