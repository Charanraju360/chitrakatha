import { SITE_CONTACT } from '@/data/siteConfig';

export interface WhatsAppInquiryPayload {
  type: 'artwork' | 'commission' | 'general';
  artworkTitle?: string;
  artistName?: string;
  medium?: string;
  priceInr?: number | null;
  artForm?: string;
  dimensions?: string;
  budget?: string;
  senderName?: string;
  notes?: string;
}

/**
 * Builds a prefilled WhatsApp Business inquiry URL using the configured studio number.
 * Returns null when VITE_WHATSAPP_NUMBER is not yet configured so UI can show clear guidance.
 */
export function buildWhatsAppInquiryUrl(payload: WhatsAppInquiryPayload): string | null {
  const cleanNumber = SITE_CONTACT.whatsappNumber.replace(/[^\d]/g, '');
  if (!cleanNumber) return null;

  let message = 'Namaste Chitrakatha,\n\n';
  if (payload.senderName) {
    message += `Name: ${payload.senderName}\n`;
  }

  if (payload.type === 'artwork' && payload.artworkTitle) {
    message += `I would like to inquire about the artwork:\n`;
    message += `• Title: ${payload.artworkTitle}\n`;
    if (payload.artistName) message += `• Artist: ${payload.artistName}\n`;
    if (payload.medium) message += `• Medium: ${payload.medium}\n`;
    if (payload.priceInr) message += `• Listed Price: ₹${payload.priceInr.toLocaleString('en-IN')} (illustrative)\n`;
  } else if (payload.type === 'commission') {
    message += `I would like to explore a custom commission with Chitrakatha.\n`;
    if (payload.artForm) message += `• Art Form: ${payload.artForm}\n`;
    if (payload.dimensions) message += `• Approximate Dimensions: ${payload.dimensions}\n`;
    if (payload.budget) message += `• Indicative Budget: ${payload.budget}\n`;
    if (payload.notes) message += `• Inspiration / Space: ${payload.notes}\n`;
  } else {
    message += `I would like to connect regarding the Chitrakatha exhibition.`;
    if (payload.notes) message += `\n\n${payload.notes}`;
  }

  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}
