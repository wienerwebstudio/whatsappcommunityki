/** Plattform-Konfiguration & WhatsApp-Kostenmodell. */

/**
 * Meta berechnet Marketing-Vorlagen pro zugestellter Nachricht.
 * Preis richtet sich nach dem Land der Empfängernummer.
 * Stand 2026 (Richtwerte): DE/AT ~0,1131 € pro Marketing-Nachricht.
 */
export const WHATSAPP_PRICING = {
  marketingPerMessageEUR: 0.1131,
  currency: "EUR",
} as const;

export function estimateCampaignCost(recipients: number) {
  return +(recipients * WHATSAPP_PRICING.marketingPerMessageEUR).toFixed(2);
}
