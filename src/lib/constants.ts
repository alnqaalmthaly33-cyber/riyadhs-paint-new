export const COMPANY_PHONE = '+966548817541';
export const COMPANY_PHONE_DISPLAY = '0548817541';
export const COMPANY_WHATSAPP = 'https://wa.me/966548817541';
export const COMPANY_TEL = 'tel:+966548817541';

export const DEV_PHONE = '+201148789058';
export const DEV_WHATSAPP = 'https://wa.me/201148789058';

export function whatsappWithMessage(message: string) {
  return `${COMPANY_WHATSAPP}?text=${encodeURIComponent(message)}`;
}
