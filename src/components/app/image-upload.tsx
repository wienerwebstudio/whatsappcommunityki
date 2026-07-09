"use client";

import * as React from "react";
import { ImagePlus, Loader2, X } from "lucide-react";
import { fileToResizedDataUrl } from "@/lib/image";
import { cn } from "@/lib/utils";

export function ImageUpload({
  value,
  fileName,
  onChange,
}: {
  value: string | null;
  fileName?: string;
  onChange: (dataUrl: string | null, name?: string) => void;
}) {
  const inputRef = React.useRef<HTMLInputElement>(null);
  const [busy, setBusy] = React.useState(false);
  const [dragOver, setDragOver] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const handleFile = async (file?: File) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setError("Bitte eine Bilddatei wählen.");
      return;
    }
    setError(null);
    setBusy(true);
    try {
      const url = await fileToResizedDataUrl(file);
      onChange(url, file.name);
    } catch {
      setError("Bild konnte nicht verarbeitet werden.");
    } finally {
      setBusy(false);
    }
  };

  if (value) {
    return (
      <div className="relative overflow-hidden rounded-xl border border-border">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={value} alt="Vorschau" className="max-h-64 w-full object-cover" />
        <div className="flex items-center justify-between gap-2 border-t border-border bg-card px-3 py-2">
          <span className="truncate text-xs text-muted-foreground">
            {fileName ?? "Bild"}
          </span>
          <button
            type="button"
            onClick={() => onChange(null)}
            className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-danger hover:bg-rose-50"
          >
            <X className="size-3.5" /> Entfernen
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragOver(false);
          handleFile(e.dataTransfer.files?.[0]);
        }}
        className={cn(
          "flex w-full flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed p-8 text-center transition-colors",
          dragOver
            ? "border-brand-400 bg-brand-50"
            : "border-border bg-muted/30 hover:border-brand-300 hover:bg-muted/50",
        )}
      >
        {busy ? (
          <Loader2 className="size-6 animate-spin text-brand-600" />
        ) : (
          <span className="flex size-11 items-center justify-center rounded-full bg-brand-50 text-brand-600">
            <ImagePlus className="size-5" />
          </span>
        )}
        <span className="text-sm font-medium">
          Bild hierher ziehen oder klicken
        </span>
        <span className="text-xs text-muted-foreground">
          JPG oder PNG · wird automatisch optimiert
        </span>
      </button>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => handleFile(e.target.files?.[0])}
      />
      {error && <p className="mt-2 text-xs text-danger">{error}</p>}
    </div>
  );
}
