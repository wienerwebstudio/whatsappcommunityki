"use client";

import * as React from "react";
import type {
  Campaign,
  Contact,
  Segment,
  SendReport,
  Tenant,
} from "@/lib/types";
import { CAMPAIGNS, CONTACTS, SEGMENTS, TENANTS } from "@/lib/seed";
import { estimateCampaignCost } from "@/lib/config";

const STORAGE_KEY = "nahfunk.store.v1";
const SESSION_KEY = "nahfunk.session.v1";

interface StoreData {
  tenants: Tenant[];
  segments: Segment[];
  contacts: Contact[];
  campaigns: Campaign[];
}

interface StoreContextValue extends StoreData {
  ready: boolean;
  currentTenantId: string | null;
  currentTenant: Tenant | null;
  login: (tenantId: string) => void;
  logout: () => void;
  updateTenant: (
    patch: Partial<Pick<Tenant, "name" | "senderName" | "brandColor">>,
  ) => void;
  // scoped selectors (current tenant)
  tenantSegments: Segment[];
  tenantContacts: Contact[];
  tenantCampaigns: Campaign[];
  activeRecipientCount: (segmentIds: string[]) => number;
  recipientsFor: (segmentIds: string[]) => Contact[];
  // mutations
  addContact: (c: Omit<Contact, "id" | "tenantId">) => void;
  addOptIn: (
    tenantId: string,
    data: { name: string; phone: string; segmentIds?: string[] },
  ) => void;
  removeContact: (id: string) => void;
  saveCampaign: (c: Campaign) => void;
  deleteCampaign: (id: string) => void;
  getCampaign: (id: string) => Campaign | undefined;
  markSent: (id: string, report: SendReport) => void;
  resetDemo: () => void;
}

const StoreContext = React.createContext<StoreContextValue | null>(null);

function seedData(): StoreData {
  return {
    tenants: TENANTS,
    segments: SEGMENTS,
    contacts: CONTACTS,
    campaigns: CAMPAIGNS,
  };
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = React.useState<StoreData>(seedData);
  const [currentTenantId, setCurrentTenantId] = React.useState<string | null>(
    null,
  );
  const [ready, setReady] = React.useState(false);

  // Hydrate from localStorage (client only).
  React.useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setData(JSON.parse(raw));
      const session = localStorage.getItem(SESSION_KEY);
      if (session) setCurrentTenantId(session);
    } catch {
      /* ignore corrupt storage */
    }
    setReady(true);
  }, []);

  // Persist data.
  React.useEffect(() => {
    if (!ready) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }, [data, ready]);

  React.useEffect(() => {
    if (!ready) return;
    if (currentTenantId) localStorage.setItem(SESSION_KEY, currentTenantId);
    else localStorage.removeItem(SESSION_KEY);
  }, [currentTenantId, ready]);

  const value = React.useMemo<StoreContextValue>(() => {
    const currentTenant =
      data.tenants.find((t) => t.id === currentTenantId) ?? null;

    const tenantSegments = data.segments.filter(
      (s) => s.tenantId === currentTenantId,
    );
    const tenantContacts = data.contacts.filter(
      (c) => c.tenantId === currentTenantId,
    );
    const tenantCampaigns = data.campaigns
      .filter((c) => c.tenantId === currentTenantId)
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt));

    const recipientsFor = (segmentIds: string[]) => {
      const active = tenantContacts.filter((c) => c.status === "active");
      if (segmentIds.length === 0) return active;
      return active.filter((c) =>
        c.segmentIds.some((id) => segmentIds.includes(id)),
      );
    };

    return {
      ...data,
      ready,
      currentTenantId,
      currentTenant,
      tenantSegments,
      tenantContacts,
      tenantCampaigns,
      recipientsFor,
      activeRecipientCount: (segmentIds) => recipientsFor(segmentIds).length,
      login: (tenantId) => setCurrentTenantId(tenantId),
      logout: () => setCurrentTenantId(null),
      updateTenant: (patch) =>
        setData((d) => ({
          ...d,
          tenants: d.tenants.map((t) =>
            t.id === currentTenantId ? { ...t, ...patch } : t,
          ),
        })),
      addContact: (c) =>
        setData((d) => ({
          ...d,
          contacts: [
            {
              ...c,
              id: `c_${crypto.randomUUID().slice(0, 8)}`,
              tenantId: currentTenantId!,
            },
            ...d.contacts,
          ],
        })),
      addOptIn: (tenantId, contactData) =>
        setData((d) => ({
          ...d,
          contacts: [
            {
              id: `c_${crypto.randomUUID().slice(0, 8)}`,
              tenantId,
              name: contactData.name,
              phone: contactData.phone,
              segmentIds: contactData.segmentIds ?? [],
              source: "optin",
              status: "active",
              optInAt: new Date().toISOString(),
            },
            ...d.contacts,
          ],
        })),
      removeContact: (id) =>
        setData((d) => ({
          ...d,
          contacts: d.contacts.filter((c) => c.id !== id),
        })),
      saveCampaign: (camp) =>
        setData((d) => {
          const exists = d.campaigns.some((c) => c.id === camp.id);
          return {
            ...d,
            campaigns: exists
              ? d.campaigns.map((c) => (c.id === camp.id ? camp : c))
              : [camp, ...d.campaigns],
          };
        }),
      deleteCampaign: (id) =>
        setData((d) => ({
          ...d,
          campaigns: d.campaigns.filter((c) => c.id !== id),
        })),
      getCampaign: (id) => data.campaigns.find((c) => c.id === id),
      markSent: (id, report) =>
        setData((d) => ({
          ...d,
          campaigns: d.campaigns.map((c) =>
            c.id === id
              ? {
                  ...c,
                  status: "sent",
                  sentAt: report.sentAt,
                  estimatedCost: report.estimatedCost,
                  stats: {
                    recipients: report.recipients,
                    delivered: report.delivered,
                    read: 0,
                    clicks: 0,
                  },
                }
              : c,
          ),
        })),
      resetDemo: () => {
        localStorage.removeItem(STORAGE_KEY);
        setData(seedData());
      },
    };
  }, [data, currentTenantId, ready]);

  return (
    <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = React.useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
}

/** Helper to build a fresh draft campaign object. */
export function newDraftCampaign(tenantId: string): Campaign {
  return {
    id: `camp_${crypto.randomUUID().slice(0, 8)}`,
    tenantId,
    title: "",
    originalText: "",
    rewrittenText: "",
    tone: "angebot",
    imageUrl: null,
    segmentIds: [],
    status: "draft",
    createdAt: new Date().toISOString(),
    stats: { recipients: 0, delivered: 0, read: 0, clicks: 0 },
    estimatedCost: 0,
  };
}

export { estimateCampaignCost };
