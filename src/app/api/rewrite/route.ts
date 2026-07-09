import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import {
  REWRITE_MODEL,
  buildSystemPrompt,
  buildUserPrompt,
  mockRewrite,
} from "@/lib/ai";
import type { ToneId } from "@/lib/types";

export const runtime = "nodejs";
export const maxDuration = 30;

interface Body {
  text?: string;
  tone?: ToneId;
  senderName?: string;
}

export async function POST(req: NextRequest) {
  let body: Body;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Ungültige Anfrage" }, { status: 400 });
  }

  const text = (body.text ?? "").trim();
  const tone = (body.tone ?? "angebot") as ToneId;
  const senderName = body.senderName?.trim() || "unser Betrieb";

  if (text.length < 3) {
    return NextResponse.json(
      { error: "Bitte gib zuerst einen Text ein." },
      { status: 400 },
    );
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;

  // Ohne Key: glaubwürdiger Mock, damit der Prototyp immer funktioniert.
  if (!apiKey) {
    return NextResponse.json({
      text: mockRewrite(text, tone, senderName),
      source: "mock",
      model: null,
    });
  }

  try {
    const client = new Anthropic({ apiKey });
    const msg = await client.messages.create({
      model: REWRITE_MODEL,
      max_tokens: 600,
      temperature: 0.8,
      system: buildSystemPrompt(),
      messages: [{ role: "user", content: buildUserPrompt(text, tone, senderName) }],
    });

    const out = msg.content
      .filter((b): b is Anthropic.TextBlock => b.type === "text")
      .map((b) => b.text)
      .join("")
      .trim();

    return NextResponse.json({
      text: out || mockRewrite(text, tone, senderName),
      source: out ? "ai" : "mock",
      model: REWRITE_MODEL,
    });
  } catch (err) {
    // Bei API-Fehler nicht scheitern – Mock liefern und Hinweis geben.
    console.error("Anthropic-Fehler:", err);
    return NextResponse.json({
      text: mockRewrite(text, tone, senderName),
      source: "mock",
      model: null,
      warning: "KI momentan nicht erreichbar – Beispiel-Umschreibung verwendet.",
    });
  }
}
