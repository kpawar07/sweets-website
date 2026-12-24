/**
 * Centralized brand & configuration details for Mahalaxmi Sweets.
 * Business contact details (phone, email, address, WhatsApp, socials) are kept
 * blank by default and hidden from the public UI until verified and configured.
 */
export const SITE_CONFIG = {
  brandName: 'Mahalaxmi Sweets',
  tagline: 'Timeless Traditions. Unforgettable Sweetness.',
  siteTitle: 'Mahalaxmi Sweets | Timeless Traditions & Premium Indian Mithai',
  metaDescription:
    'Discover Mahalaxmi Sweets — a premium digital showroom showcasing traditional Indian mithai, dry fruit delicacies, savoury snacks, and thoughtfully curated gifting collections.',
  siteUrl: (import.meta.env.VITE_SITE_URL || '').replace(/\/+$/, ''),

  // Optional future contact info — hidden from public UI unless configured via env
  contact: {
    phoneDisplay: import.meta.env.VITE_CONTACT_PHONE || '',
    email: import.meta.env.VITE_CONTACT_EMAIL || '',
    address: import.meta.env.VITE_STORE_ADDRESS || '',
    whatsappNumber: (import.meta.env.VITE_WHATSAPP_NUMBER || '').replace(/\D/g, ''),
  },

  // Supabase connection preserved untouched from Phase 2
  supabase: {
    url: import.meta.env.VITE_SUPABASE_URL || '',
    anonKey: import.meta.env.VITE_SUPABASE_ANON_KEY || '',
    turnstileSiteKey: import.meta.env.VITE_TURNSTILE_SITE_KEY || '',
    isConfigured: Boolean(
      import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_ANON_KEY,
    ),
  },
} as const;
