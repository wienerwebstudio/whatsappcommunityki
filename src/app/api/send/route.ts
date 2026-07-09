import { NextRequest, NextResponse } from "next/server";
import { getProvider } from "@/lib/whatsapp";
import type { ToneId } from "@/lib/types";

export const runtime = "nodejs";

interface Body {
  campaignId?: string;
  recipients?: number;
  message?: string;
  senderName?: string;
  imageUrl?: string | null;
  tone?: ToneId;
}

export async function POST(req: NextRequest) {
  let body: Body;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Ungültige Anfrage" }, { status: 400 });
  }

  const recipients = Math.max(0, Math.floor(body.recipients ?? 0));
  if (!body.campaignId) {
    return NextResponse.json(
      { error: "Kampagne fehlt." },
      { status: 400 },
    );
  }
  if (recipients === 0) {
    return NextResponse.json(
      { error: "Keine Empfänger in der Zielgruppe." },
      { status: 400 },
    );
  }

  const provider = getProvider();
  const report = await provider.send({
    campaignId: body.campaignId,
    recipients,
    message: body.message ?? "",
    imageUrl: body.imageUrl ?? null,
    senderName: body.senderName ?? "",
  });

  return NextResponse.json({ report });
}
