import type {
  Campaign,
  Contact,
  Segment,
  Tenant,
} from "@/lib/types";
import { estimateCampaignCost } from "@/lib/config";

/**
 * Demo-Daten für den Prototyp. Ersetzt später eine echte DB (z.B. Supabase).
 * Hauptmandant: eine Supermarkt-Kette mit mehreren Filialen.
 */

export const TENANTS: Tenant[] = [
  {
    id: "t_nahgut",
    name: "Nahgut Märkte",
    slug: "nahgut",
    industry: "Supermarkt-Kette",
    senderName: "Nahgut Märkte",
    brandColor: "#e11d48",
    plan: "Business",
  },
  {
    id: "t_sonnblick",
    name: "Bäckerei Sonnblick",
    slug: "sonnblick",
    industry: "Bäckerei",
    senderName: "Bäckerei Sonnblick",
    brandColor: "#d97706",
    plan: "Starter",
  },
];

export const SEGMENTS: Segment[] = [
  // Nahgut Filialen
  { id: "s_favoriten", tenantId: "t_nahgut", name: "Filiale Wien-Favoriten", type: "filiale", color: "#2b52f0" },
  { id: "s_doebling", tenantId: "t_nahgut", name: "Filiale Wien-Döbling", type: "filiale", color: "#0ea5e9" },
  { id: "s_graz", tenantId: "t_nahgut", name: "Filiale Graz-Zentrum", type: "filiale", color: "#8b5cf6" },
  // Nahgut Interessen
  { id: "s_bio", tenantId: "t_nahgut", name: "Bio & Regional", type: "interesse", color: "#16a34a" },
  { id: "s_family", tenantId: "t_nahgut", name: "Familien-Angebote", type: "interesse", color: "#f59e0b" },
  // Sonnblick
  { id: "s_stamm", tenantId: "t_sonnblick", name: "Stammkunden", type: "interesse", color: "#d97706" },
];

const nahgutContacts: Contact[] = [
  { id: "c1", tenantId: "t_nahgut", name: "Familie Huber", phone: "+43 660 ••• 4821", segmentIds: ["s_favoriten", "s_family"], source: "optin", status: "active", optInAt: "2026-03-12T09:20:00Z" },
  { id: "c2", tenantId: "t_nahgut", name: "Maria Steiner", phone: "+43 664 ••• 1193", segmentIds: ["s_favoriten", "s_bio"], source: "optin", status: "active", optInAt: "2026-03-14T14:05:00Z" },
  { id: "c3", tenantId: "t_nahgut", name: "Thomas Wagner", phone: "+43 699 ••• 7742", segmentIds: ["s_doebling"], source: "import", status: "active", optInAt: "2026-02-28T11:10:00Z" },
  { id: "c4", tenantId: "t_nahgut", name: "Elena Novak", phone: "+43 660 ••• 3388", segmentIds: ["s_doebling", "s_bio"], source: "optin", status: "active", optInAt: "2026-04-01T08:45:00Z" },
  { id: "c5", tenantId: "t_nahgut", name: "Josef Berger", phone: "+43 676 ••• 9021", segmentIds: ["s_graz", "s_family"], source: "import", status: "active", optInAt: "2026-01-19T16:30:00Z" },
  { id: "c6", tenantId: "t_nahgut", name: "Sabine Fischer", phone: "+43 664 ••• 5567", segmentIds: ["s_graz"], source: "optin", status: "active", optInAt: "2026-04-22T10:00:00Z" },
  { id: "c7", tenantId: "t_nahgut", name: "Kevin Mayer", phone: "+43 699 ••• 2210", segmentIds: ["s_favoriten"], source: "manual", status: "active", optInAt: "2026-05-02T12:15:00Z" },
  { id: "c8", tenantId: "t_nahgut", name: "Andrea Gruber", phone: "+43 660 ••• 6634", segmentIds: ["s_favoriten", "s_bio", "s_family"], source: "optin", status: "active", optInAt: "2026-05-11T09:05:00Z" },
  { id: "c9", tenantId: "t_nahgut", name: "Michael Weber", phone: "+43 676 ••• 8890", segmentIds: ["s_doebling"], source: "import", status: "unsubscribed", optInAt: "2026-02-10T13:20:00Z" },
  { id: "c10", tenantId: "t_nahgut", name: "Lena Hofer", phone: "+43 664 ••• 4402", segmentIds: ["s_graz", "s_bio"], source: "optin", status: "active", optInAt: "2026-06-01T15:40:00Z" },
  { id: "c11", tenantId: "t_nahgut", name: "Patrick Schmid", phone: "+43 699 ••• 1175", segmentIds: ["s_favoriten", "s_family"], source: "optin", status: "active", optInAt: "2026-06-18T18:10:00Z" },
  { id: "c12", tenantId: "t_nahgut", name: "Julia Reiter", phone: "+43 660 ••• 3050", segmentIds: ["s_doebling", "s_family"], source: "optin", status: "active", optInAt: "2026-06-25T11:55:00Z" },
];

const sonnblickContacts: Contact[] = [
  { id: "sc1", tenantId: "t_sonnblick", name: "Herr Bauer", phone: "+43 664 ••• 7788", segmentIds: ["s_stamm"], source: "optin", status: "active", optInAt: "2026-05-20T07:30:00Z" },
  { id: "sc2", tenantId: "t_sonnblick", name: "Frau Leitner", phone: "+43 660 ••• 9931", segmentIds: ["s_stamm"], source: "manual", status: "active", optInAt: "2026-05-22T07:35:00Z" },
];

export const CONTACTS: Contact[] = [...nahgutContacts, ...sonnblickContacts];

export const CAMPAIGNS: Campaign[] = [
  {
    id: "camp_1",
    tenantId: "t_nahgut",
    title: "Bio-Wochen: -25% auf alles Regionale",
    originalText:
      "diese woche bio wochen bei uns. 25 prozent auf alle regionalen bio produkte. nur bis samstag.",
    rewrittenText:
      "🌱 Bio-Wochen bei Nahgut!\n\nDiese Woche schenken wir dir **25 % auf alle regionalen Bio-Produkte** – von knackigem Gemüse bis zum Bauernhof-Joghurt.\n\nNur noch bis Samstag. Schau vorbei und genieße echten Geschmack aus der Region! 🥕",
    tone: "saisonal",
    imageUrl: null,
    segmentIds: ["s_bio"],
    status: "sent",
    createdAt: "2026-06-29T09:00:00Z",
    sentAt: "2026-06-29T10:00:00Z",
    stats: { recipients: 5, delivered: 5, read: 4, clicks: 2 },
    estimatedCost: estimateCampaignCost(5),
  },
  {
    id: "camp_2",
    tenantId: "t_nahgut",
    title: "Familien-Freitag: 2x1 Aktion",
    originalText:
      "familien freitag. beim kauf von zwei packungen windeln zahlst du nur eine. gilt diesen freitag.",
    rewrittenText:
      "👨‍👩‍👧 Familien-Freitag bei Nahgut!\n\nDiesen Freitag gilt: **2 Packungen Windeln kaufen – nur 1 bezahlen!**\n\nSo macht Einkaufen für die ganze Familie Freude. Wir sehen uns! 💙",
    tone: "angebot",
    imageUrl: null,
    segmentIds: ["s_family"],
    status: "sent",
    createdAt: "2026-07-01T08:00:00Z",
    sentAt: "2026-07-02T09:30:00Z",
    stats: { recipients: 6, delivered: 6, read: 6, clicks: 3 },
    estimatedCost: estimateCampaignCost(6),
  },
  {
    id: "camp_3",
    tenantId: "t_nahgut",
    title: "Neueröffnung Filiale Graz-Zentrum",
    originalText:
      "wir eröffnen neu in graz zentrum. kommt vorbei zur eröffnung mit gratis kaffee und gebäck.",
    rewrittenText:
      "🎉 Große Neueröffnung in Graz-Zentrum!\n\nWir freuen uns riesig – und feiern mit dir! Zur Eröffnung gibt es **gratis Kaffee & frisches Gebäck** für alle Gäste.\n\nKomm vorbei und lern deinen neuen Nahgut-Markt kennen. ☕",
    tone: "freundlich",
    imageUrl: null,
    segmentIds: ["s_graz"],
    status: "draft",
    createdAt: "2026-07-08T14:20:00Z",
    stats: { recipients: 0, delivered: 0, read: 0, clicks: 0 },
    estimatedCost: 0,
  },
];
