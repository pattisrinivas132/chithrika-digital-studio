export function isSafeWhatsAppUrl(contactUrl?: string): boolean {
  if (!contactUrl?.trim()) return false;
  try {
    const url = new URL(contactUrl);
    return (url.protocol === "https:" || url.protocol === "http:") && !url.username && !url.password;
  } catch {
    return false;
  }
}

export function createWhatsAppUrl(message: string, contactUrl?: string): string {
  if (!isSafeWhatsAppUrl(contactUrl)) {
    throw new TypeError("WhatsApp destination must be a valid HTTP or HTTPS URL.");
  }
  const url = new URL(contactUrl!.trim());
  url.searchParams.set("text", message);
  return url.toString();
}
