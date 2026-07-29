export const SOLARKIT_WHATSAPP_NUMBER = '2348149001122';
export const SOLARKIT_DISPLAY_PHONE = '+234 814 900 1122';

export interface WhatsAppMessageParams {
  bundleName?: string;
  tierName?: string;
  configSelections?: Record<string, string>;
  stateOrCity?: string;
  customNotes?: string;
  sourcePage?: string;
}

/**
 * Formats a clean WhatsApp URL with pre-filled lead message
 */
export function buildWhatsAppUrl(params: WhatsAppMessageParams = {}): string {
  const lines: string[] = [];
  
  lines.push('⚡ *SOLARKIT.SHOP — INQUIRY*');
  lines.push('--------------------------------');

  if (params.bundleName) {
    lines.push(`📦 *Selected Bundle:* ${params.bundleName}`);
  } else if (params.tierName) {
    lines.push(`🔋 *Solution Category:* ${params.tierName}`);
  } else {
    lines.push('💬 *Inquiry:* General Solar Equipment Inquiry');
  }

  if (params.configSelections && Object.keys(params.configSelections).length > 0) {
    lines.push('\n⚙️ *Configurator Selections:*');
    Object.entries(params.configSelections).forEach(([group, option]) => {
      lines.push(` • ${group}: ${option}`);
    });
  }

  if (params.stateOrCity && params.stateOrCity.trim().length > 0) {
    lines.push(`\n📍 *Delivery Location:* ${params.stateOrCity}`);
  }

  if (params.customNotes && params.customNotes.trim().length > 0) {
    lines.push(`\n📝 *Note / Appliances:* ${params.customNotes.trim()}`);
  }

  lines.push('\n--------------------------------');
  lines.push('Hello SolarKit Team! Please confirm the price, availability, and dispatch testing video details for this setup.');

  if (params.sourcePage) {
    lines.push(`_(Ref: ${params.sourcePage})_`);
  }

  const messageText = lines.join('\n');
  const encodedMessage = encodeURIComponent(messageText);

  return `https://wa.me/${SOLARKIT_WHATSAPP_NUMBER}?text=${encodedMessage}`;
}

/**
 * Format currency in Nigerian Naira (NGN)
 */
export function formatNaira(amount: number): string {
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    maximumFractionDigits: 0
  }).format(amount).replace('NGN', '₦');
}
