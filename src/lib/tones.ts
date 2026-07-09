import type { ToneId } from "@/lib/types";

export interface TonePreset {
  id: ToneId;
  label: string;
  emoji: string;
  description: string;
  /** Kurzbeschreibung, die als Teil des KI-Prompts genutzt wird. */
  promptHint: string;
}

export const TONES: TonePreset[] = [
  {
    id: "freundlich",
    label: "Freundlich",
    emoji: "😊",
    description: "Nahbar, herzlich, persönlich",
    promptHint:
      "Warmer, freundlicher und nahbarer Ton, als würde man einem Stammkunden schreiben. Persönliche Ansprache, einladend.",
  },
  {
    id: "angebot",
    label: "Knalliges Angebot",
    emoji: "🔥",
    description: "Werblich, verkaufsstark, mit Call-to-Action",
    promptHint:
      "Verkaufsstarker, werblicher Ton mit klarem Call-to-Action. Betone Ersparnis und Dringlichkeit, aber ohne unseriös zu wirken. Passende Emojis erlaubt.",
  },
  {
    id: "knapp",
    label: "Kurz & knackig",
    emoji: "⚡",
    description: "Auf den Punkt, maximal 2 Sätze",
    promptHint:
      "Extrem kurz und auf den Punkt, maximal zwei Sätze. Nur das Wichtigste, keine Füllwörter.",
  },
  {
    id: "hochwertig",
    label: "Hochwertig",
    emoji: "✨",
    description: "Edel, ruhig, Premium-Anmutung",
    promptHint:
      "Eleganter, ruhiger und hochwertiger Ton mit Premium-Anmutung. Zurückhaltende, gepflegte Sprache, wenige bis keine Emojis.",
  },
  {
    id: "saisonal",
    label: "Saisonal",
    emoji: "🍂",
    description: "Passend zur Jahreszeit / zum Anlass",
    promptHint:
      "Stimmungsvoller, saisonal passender Ton, der die aktuelle Jahreszeit oder den Anlass aufgreift. Bildhafte Sprache, passende Emojis.",
  },
];

export const TONE_MAP: Record<ToneId, TonePreset> = Object.fromEntries(
  TONES.map((t) => [t.id, t]),
) as Record<ToneId, TonePreset>;
