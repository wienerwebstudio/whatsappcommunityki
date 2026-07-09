/** Kern-Datenmodell der Plattform. */

export type ToneId =
  | "freundlich"
  | "angebot"
  | "knapp"
  | "hochwertig"
  | "saisonal";

export type SegmentType = "filiale" | "interesse";

export interface Segment {
  id: string;
  tenantId: string;
  name: string;
  type: SegmentType;
  /** Tailwind-freundlicher Farb-Hex für Chips. */
  color: string;
}

export type ContactSource = "import" | "optin" | "manual";
export type ContactStatus = "active" | "unsubscribed";

export interface Contact {
  id: string;
  tenantId: string;
  name: string;
  /** Bereits maskiert dargestellt, z.B. +43 660 ••• 4821 */
  phone: string;
  segmentIds: string[];
  source: ContactSource;
  status: ContactStatus;
  optInAt: string; // ISO
}

export type CampaignStatus = "draft" | "scheduled" | "sending" | "sent";

export interface CampaignStats {
  recipients: number;
  delivered: number;
  read: number;
  clicks: number;
}

export interface Campaign {
  id: string;
  tenantId: string;
  title: string;
  originalText: string;
  rewrittenText: string;
  tone: ToneId;
  /** Data-URL oder Platzhalter. */
  imageUrl: string | null;
  imageName?: string;
  /** Ziel-Segmente; leer = ganze Liste. */
  segmentIds: string[];
  status: CampaignStatus;
  createdAt: string;
  scheduledAt?: string;
  sentAt?: string;
  stats: CampaignStats;
  /** Geschätzte Meta-Kosten in EUR. */
  estimatedCost: number;
}

export interface Tenant {
  id: string;
  name: string;
  slug: string;
  industry: string;
  /** Anzeigename, unter dem WhatsApp-Nachrichten erscheinen. */
  senderName: string;
  /** Markenfarbe für Avatar/Akzente. */
  brandColor: string;
  plan: "Starter" | "Business" | "Enterprise";
}

/** Ergebnis eines (simulierten) WhatsApp-Versands. */
export interface SendReport {
  campaignId: string;
  recipients: number;
  delivered: number;
  failed: number;
  estimatedCost: number;
  pricePerMessage: number;
  provider: string;
  simulated: boolean;
  sentAt: string;
}
