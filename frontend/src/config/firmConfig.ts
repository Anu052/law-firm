export const DEFAULT_WHATSAPP_MESSAGE =
  'Hello XTREME LAW, I would like to discuss a legal matter and request a consultation.';

export const firmConfig = {
  brandName: 'XTREME LAW',
  tagline: 'XTREME LAW – Legal Clarity. Professional Guidance.',
  domain: 'xtreme-law.com',
  siteUrl: (import.meta.env.VITE_SITE_URL as string | undefined) || 'https://xtreme-law.com',
  apiBaseUrl: ((import.meta.env.VITE_API_BASE_URL as string | undefined) || '').replace(/\/$/, ''),
  whatsappNumber: ((import.meta.env.VITE_WHATSAPP_NUMBER as string | undefined) || '919800000000').replace(
    /\D/g,
    ''
  ),
  email: (import.meta.env.VITE_FIRM_EMAIL as string | undefined) || 'consultations@xtreme-law.com',
  phone: (import.meta.env.VITE_FIRM_PHONE as string | undefined) || '+91 98000 00000',
  officeAddress:
    (import.meta.env.VITE_OFFICE_ADDRESS as string | undefined) ||
    'Chandigarh Consultation Chambers (By Prior Appointment)',
  advocateProfile: {
    name:
      (import.meta.env.VITE_ADVOCATE_NAME as string | undefined) ||
      'Anshdeep Singh Sidhu · H.S. Sandhu · Arshdeep Kaur',
    qualification:
      (import.meta.env.VITE_ADVOCATE_QUALIFICATION as string | undefined) || 'B.A. LL.B.',
    barCouncilRegistration:
      (import.meta.env.VITE_BAR_COUNCIL_REG as string | undefined) || '',
    practiceJurisdiction:
      'Punjab, Haryana & Chandigarh (including Punjab and Haryana High Court)',
  },
  consultationHours: 'Monday to Saturday, 9:30 AM – 6:30 PM IST (Prior Appointment)',
};

export function buildWhatsAppUrl(customMessage?: string): string {
  const text = encodeURIComponent(customMessage || DEFAULT_WHATSAPP_MESSAGE);
  return `https://wa.me/${firmConfig.whatsappNumber}?text=${text}`;
}
