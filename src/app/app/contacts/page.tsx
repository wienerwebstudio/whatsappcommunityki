"use client";

import * as React from "react";
import Link from "next/link";
import {
  QrCode,
  Trash2,
  UserPlus,
  Users,
  UserCheck,
  UserX,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PageHeader } from "@/components/app/page-header";
import { useStore } from "@/lib/store";
import { cn, formatDate, formatNumber, initials } from "@/lib/utils";
import type { ContactSource } from "@/lib/types";

const SOURCE_LABEL: Record<ContactSource, string> = {
  import: "Import",
  optin: "Opt-in",
  manual: "Manuell",
};

export default function ContactsPage() {
  const {
    tenantContacts,
    tenantSegments,
    addContact,
    removeContact,
  } = useStore();

  const [filterSeg, setFilterSeg] = React.useState<string>("all");
  const [showAdd, setShowAdd] = React.useState(false);

  const active = tenantContacts.filter((c) => c.status === "active");
  const unsub = tenantContacts.filter((c) => c.status === "unsubscribed");

  const list =
    filterSeg === "all"
      ? tenantContacts
      : tenantContacts.filter((c) => c.segmentIds.includes(filterSeg));

  const segName = (id: string) =>
    tenantSegments.find((s) => s.id === id)?.name ?? id;
  const segColor = (id: string) =>
    tenantSegments.find((s) => s.id === id)?.color ?? "#64708a";

  return (
    <div>
      <PageHeader
        title="Kontakte"
        description="Deine opt-in Kundenliste. Nur aktive Kontakte erhalten Nachrichten."
        action={
          <>
            <Button asChild variant="outline">
              <Link href="/app/opt-in">
                <QrCode className="size-4" /> Anmeldeseite
              </Link>
            </Button>
            <Button onClick={() => setShowAdd(true)}>
              <UserPlus className="size-4" /> Kontakt hinzufügen
            </Button>
          </>
        }
      />

      {/* Stats */}
      <div className="mb-5 grid gap-4 sm:grid-cols-3">
        <MiniStat icon={Users} label="Gesamt" value={tenantContacts.length} accent="#2b52f0" />
        <MiniStat icon={UserCheck} label="Aktiv (Opt-in)" value={active.length} accent="#25d366" />
        <MiniStat icon={UserX} label="Abgemeldet" value={unsub.length} accent="#e11d48" />
      </div>

      {/* Segment filter */}
      <div className="mb-4 flex flex-wrap gap-2">
        <FilterChip active={filterSeg === "all"} onClick={() => setFilterSeg("all")}>
          Alle ({tenantContacts.length})
        </FilterChip>
        {tenantSegments.map((s) => (
          <FilterChip
            key={s.id}
            active={filterSeg === s.id}
            color={s.color}
            onClick={() => setFilterSeg(s.id)}
          >
            {s.name} (
            {tenantContacts.filter((c) => c.segmentIds.includes(s.id)).length})
          </FilterChip>
        ))}
      </div>

      {/* List */}
      <Card className="divide-y divide-border">
        {list.length === 0 ? (
          <div className="p-10 text-center text-sm text-muted-foreground">
            Keine Kontakte in dieser Ansicht.
          </div>
        ) : (
          list.map((c) => (
            <div key={c.id} className="flex items-center gap-3 p-3.5">
              <span
                className={cn(
                  "flex size-10 shrink-0 items-center justify-center rounded-full text-sm font-semibold text-white",
                  c.status === "unsubscribed" && "opacity-40",
                )}
                style={{ backgroundColor: "#2b52f0" }}
              >
                {initials(c.name)}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="truncate font-medium">{c.name}</span>
                  {c.status === "unsubscribed" && (
                    <Badge variant="danger">Abgemeldet</Badge>
                  )}
                </div>
                <div className="truncate text-xs text-muted-foreground">
                  {c.phone} · seit {formatDate(c.optInAt)} · {SOURCE_LABEL[c.source]}
                </div>
              </div>
              <div className="hidden max-w-[40%] flex-wrap justify-end gap-1.5 sm:flex">
                {c.segmentIds.map((id) => (
                  <span
                    key={id}
                    className="rounded-full px-2 py-0.5 text-[11px] font-medium text-white"
                    style={{ backgroundColor: segColor(id) }}
                  >
                    {segName(id)}
                  </span>
                ))}
              </div>
              <button
                onClick={() => removeContact(c.id)}
                className="rounded-md p-2 text-muted-foreground hover:bg-rose-50 hover:text-danger"
                aria-label="Entfernen"
              >
                <Trash2 className="size-4" />
              </button>
            </div>
          ))
        )}
      </Card>

      {showAdd && (
        <AddContactModal
          segments={tenantSegments}
          onClose={() => setShowAdd(false)}
          onAdd={(data) => {
            addContact({
              name: data.name,
              phone: data.phone,
              segmentIds: data.segmentIds,
              source: "manual",
              status: "active",
              optInAt: new Date().toISOString(),
            });
            setShowAdd(false);
          }}
        />
      )}
    </div>
  );
}

function MiniStat({
  icon: Icon,
  label,
  value,
  accent,
}: {
  icon: React.ElementType;
  label: string;
  value: number;
  accent: string;
}) {
  return (
    <Card className="flex items-center gap-3 p-4">
      <span
        className="inline-flex size-10 items-center justify-center rounded-lg"
        style={{ backgroundColor: accent + "14", color: accent }}
      >
        <Icon className="size-5" />
      </span>
      <div>
        <div className="text-xl font-bold tracking-tight">
          {formatNumber(value)}
        </div>
        <div className="text-xs text-muted-foreground">{label}</div>
      </div>
    </Card>
  );
}

function FilterChip({
  active,
  color,
  onClick,
  children,
}: {
  active: boolean;
  color?: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm font-medium transition-colors",
        active
          ? "border-brand-500 bg-brand-50 text-brand-700"
          : "border-border bg-card text-muted-foreground hover:text-foreground",
      )}
    >
      {color && (
        <span
          className="size-2 rounded-full"
          style={{ backgroundColor: color }}
        />
      )}
      {children}
    </button>
  );
}

function AddContactModal({
  segments,
  onClose,
  onAdd,
}: {
  segments: { id: string; name: string; color: string }[];
  onClose: () => void;
  onAdd: (d: { name: string; phone: string; segmentIds: string[] }) => void;
}) {
  const [name, setName] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [sel, setSel] = React.useState<string[]>([]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <Card className="w-full max-w-md">
        <div className="flex items-center justify-between border-b border-border p-5">
          <h3 className="text-lg font-semibold">Kontakt hinzufügen</h3>
          <button onClick={onClose} className="rounded-md p-1 hover:bg-muted">
            <X className="size-5" />
          </button>
        </div>
        <form
          className="space-y-4 p-5"
          onSubmit={(e) => {
            e.preventDefault();
            if (name.trim() && phone.trim())
              onAdd({ name: name.trim(), phone: phone.trim(), segmentIds: sel });
          }}
        >
          <div className="space-y-1.5">
            <Label htmlFor="cname">Name</Label>
            <Input
              id="cname"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Maria Steiner"
              required
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="cphone">Telefonnummer</Label>
            <Input
              id="cphone"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+43 660 1234567"
              required
            />
          </div>
          <div className="space-y-1.5">
            <Label>Segmente (optional)</Label>
            <div className="flex flex-wrap gap-2">
              {segments.map((s) => {
                const active = sel.includes(s.id);
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() =>
                      setSel((v) =>
                        v.includes(s.id)
                          ? v.filter((x) => x !== s.id)
                          : [...v, s.id],
                      )
                    }
                    className={cn(
                      "rounded-full border px-3 py-1 text-sm transition-colors",
                      active
                        ? "border-transparent text-white"
                        : "border-border text-muted-foreground hover:text-foreground",
                    )}
                    style={active ? { backgroundColor: s.color } : undefined}
                  >
                    {s.name}
                  </button>
                );
              })}
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="ghost" onClick={onClose}>
              Abbrechen
            </Button>
            <Button type="submit">Hinzufügen</Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
