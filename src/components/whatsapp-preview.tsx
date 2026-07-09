"use client";

import * as React from "react";
import { Check, CheckCheck, Phone, Video, MoreVertical, ArrowLeft, Camera, Mic, Plus } from "lucide-react";
import { cn, initials } from "@/lib/utils";

/** Sehr einfaches Markdown → JSX: **fett**, *kursiv*, Zeilenumbrüche. */
function renderRich(text: string) {
  const lines = text.split("\n");
  return lines.map((line, i) => (
    <React.Fragment key={i}>
      {line.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g).map((part, j) => {
        if (part.startsWith("**") && part.endsWith("**")) {
          return <strong key={j}>{part.slice(2, -2)}</strong>;
        }
        if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
          return <em key={j}>{part.slice(1, -1)}</em>;
        }
        return <React.Fragment key={j}>{part}</React.Fragment>;
      })}
      {i < lines.length - 1 && <br />}
    </React.Fragment>
  ));
}

export function WhatsAppPreview({
  senderName,
  brandColor = "#25d366",
  message,
  imageUrl,
  time = "14:32",
  className,
}: {
  senderName: string;
  brandColor?: string;
  message: string;
  imageUrl?: string | null;
  time?: string;
  className?: string;
}) {
  const hasContent = message.trim().length > 0 || imageUrl;

  return (
    <div
      className={cn(
        "mx-auto w-full max-w-[320px] select-none overflow-hidden rounded-[2.2rem] border-[10px] border-neutral-900 bg-neutral-900 shadow-2xl",
        className,
      )}
    >
      {/* Notch */}
      <div className="relative flex justify-center bg-[#075e54]">
        <div className="absolute top-1.5 h-1.5 w-16 rounded-full bg-black/30" />
      </div>

      {/* Header */}
      <div className="flex items-center gap-2.5 bg-[#075e54] px-3 pb-2.5 pt-3 text-white">
        <ArrowLeft className="size-5 shrink-0 opacity-90" />
        <div
          className="flex size-9 shrink-0 items-center justify-center rounded-full text-sm font-semibold text-white"
          style={{ backgroundColor: brandColor }}
        >
          {initials(senderName || "?")}
        </div>
        <div className="min-w-0 flex-1">
          <div className="truncate text-[15px] font-semibold leading-tight">
            {senderName || "Dein Betrieb"}
          </div>
          <div className="truncate text-[11px] text-white/70">
            Unternehmen · online
          </div>
        </div>
        <Video className="size-5 opacity-90" />
        <Phone className="size-[18px] opacity-90" />
        <MoreVertical className="size-5 opacity-90" />
      </div>

      {/* Chat area */}
      <div className="wa-chat-pattern min-h-[360px] px-3 py-4">
        <div className="mx-auto mb-3 w-fit rounded-md bg-[#d9f2f8] px-2.5 py-1 text-[11px] text-neutral-600 shadow-sm">
          Heute
        </div>

        {hasContent ? (
          <div className="flex justify-start">
            <div className="relative max-w-[85%] rounded-lg rounded-tl-none bg-white p-1.5 shadow-sm">
              {imageUrl && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={imageUrl}
                  alt="Anzeige"
                  className="mb-1 max-h-56 w-full rounded-md object-cover"
                />
              )}
              <div className="whitespace-pre-wrap px-1.5 pb-4 pt-1 text-[13.5px] leading-relaxed text-neutral-800">
                {renderRich(message || "Deine Nachricht erscheint hier …")}
              </div>
              <div className="absolute bottom-1 right-2.5 flex items-center gap-0.5 text-[10px] text-neutral-400">
                {time}
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-16 text-center text-[13px] text-neutral-500">
            Schreibe einen Text und lass ihn von der KI umschreiben –
            <br />
            hier siehst du die Live-Vorschau.
          </div>
        )}
      </div>

      {/* Input bar */}
      <div className="flex items-center gap-2 bg-[#f0f0f0] px-2.5 py-2">
        <div className="flex flex-1 items-center gap-2 rounded-full bg-white px-3 py-1.5 text-neutral-400">
          <Plus className="size-4" />
          <span className="text-[13px]">Nachricht</span>
          <Camera className="ml-auto size-4" />
        </div>
        <div className="flex size-9 items-center justify-center rounded-full bg-[#25d366] text-white">
          <Mic className="size-4" />
        </div>
      </div>
    </div>
  );
}

/** Kompakte Zustell-Häkchen für Listen/Reports. */
export function DeliveryTicks({ read }: { read?: boolean }) {
  return read ? (
    <CheckCheck className="size-4 text-sky-500" />
  ) : (
    <Check className="size-4 text-neutral-400" />
  );
}
