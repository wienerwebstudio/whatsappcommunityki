import { WHATSAPP_PRICING } from "@/lib/config";
import type { SendReport } from "@/lib/types";

/**
 * Versand-Schnittstelle. Der Prototyp nutzt den SimulatedProvider.
 * Für den Echtbetrieb wird hier ein CloudApiProvider ergänzt, der die
 * offizielle WhatsApp Business Cloud API (Meta Graph API) anspricht –
 * die restliche App bleibt unverändert.
 */
export interface WhatsAppProvider {
  readonly name: string;
  readonly simulated: boolean;
  send(input: SendInput): Promise<SendReport>;
}

export interface SendInput {
  campaignId: string;
  recipients: number;
  message: string;
  imageUrl?: string | null;
  senderName: string;
}

export class SimulatedProvider implements WhatsAppProvider {
  readonly name = "Simuliert (Demo)";
  readonly simulated = true;

  async send(input: SendInput): Promise<SendReport> {
    // Realistische Zustellrate ~97 %.
    const failed = Math.round(input.recipients * 0.03);
    const delivered = Math.max(0, input.recipients - failed);
    const estimatedCost = +(
      delivered * WHATSAPP_PRICING.marketingPerMessageEUR
    ).toFixed(2);

    // kleine künstliche Latenz für glaubwürdiges Feedback
    await new Promise((r) => setTimeout(r, 600));

    return {
      campaignId: input.campaignId,
      recipients: input.recipients,
      delivered,
      failed,
      estimatedCost,
      pricePerMessage: WHATSAPP_PRICING.marketingPerMessageEUR,
      provider: this.name,
      simulated: true,
      sentAt: new Date().toISOString(),
    };
  }
}

/**
 * Platzhalter für die echte Anbindung. Wird aktiv, sobald
 * WHATSAPP_ACCESS_TOKEN + WHATSAPP_PHONE_NUMBER_ID gesetzt sind.
 * (Template-Versand, Opt-in-Prüfung etc. kommen dann hier hinein.)
 */
export function getProvider(): WhatsAppProvider {
  // const hasCloud =
  //   process.env.WHATSAPP_ACCESS_TOKEN && process.env.WHATSAPP_PHONE_NUMBER_ID;
  // if (hasCloud) return new CloudApiProvider();
  return new SimulatedProvider();
}
