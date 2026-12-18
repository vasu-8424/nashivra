import { NASHIVRA_BRAND } from "@/data/nashivra";

export interface WhatsAppEnquiryPayload {
  referenceId?: string;
  name: string;
  email: string;
  organization?: string;
  category: string;
  message: string;
}

/** Builds a pre-filled WhatsApp click-to-chat URL with all enquiry form details. */
export function buildWhatsAppEnquiryUrl(payload: WhatsAppEnquiryPayload): string {
  const lines = [
    "Hello Nashivra Team,",
    "",
    ...(payload.referenceId ? [`Reference: ${payload.referenceId}`] : []),
    `Collaboration Area: ${payload.category}`,
    `Name: ${payload.name}`,
    `Email: ${payload.email}`,
    ...(payload.organization
      ? [`Organisation: ${payload.organization}`]
      : []),
    "",
    "Enquiry Details:",
    payload.message,
  ];

  return `${NASHIVRA_BRAND.whatsapp.href}?text=${encodeURIComponent(
    lines.join("\n")
  )}`;
}
