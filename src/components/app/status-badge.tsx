import { Badge } from "@/components/ui/badge";
import type { CampaignStatus } from "@/lib/types";

const MAP: Record<
  CampaignStatus,
  { label: string; variant: "muted" | "warning" | "brand" | "success" }
> = {
  draft: { label: "Entwurf", variant: "muted" },
  scheduled: { label: "Geplant", variant: "warning" },
  sending: { label: "Wird gesendet", variant: "brand" },
  sent: { label: "Versendet", variant: "success" },
};

export function StatusBadge({ status }: { status: CampaignStatus }) {
  const s = MAP[status];
  return <Badge variant={s.variant}>{s.label}</Badge>;
}
