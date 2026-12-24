export type CollectionSlug =
  | 'kaju-katri'
  | 'dryfruit-sweets'
  | 'milk-sweets'
  | 'pedas'
  | 'bengali-sweets'
  | 'laddu'
  | 'halwa'
  | 'besan-sweets'
  | 'no-sugar-sweets'
  | 'namkeen-farsan'
  | 'gifting'
  | 'festive-specials';

export interface SweetCollection {
  slug: CollectionSlug;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  image: string;
  imageAlt: string;
  featured: boolean;
}

export interface ShowcaseItem {
  id: string;
  slug: string;
  name: string;
  collection: CollectionSlug;
  collectionLabel: string;
  shortDescription: string;
  details: string;
  flavourProfile: string;
  occasions: string[];
  image: string;
  imageAlt: string;
  isSignature: boolean;
  sourceVerified: boolean;
}

export interface GiftingHighlight {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  enquiryType: EnquiryType;
  image: string;
  imageAlt: string;
}

export interface GalleryItem {
  id: string;
  image: string;
  alt: string;
  title: string;
  category: string;
}

export const ENQUIRY_TYPES = [
  'General Enquiry',
  'Product Enquiry',
  'Wedding Orders',
  'Corporate Gifting',
  'Festive Gifting',
  'Bulk Orders',
  'Feedback',
  'Other',
] as const;

export type EnquiryType = (typeof ENQUIRY_TYPES)[number];

export interface EnquiryPayload {
  full_name: string;
  phone: string;
  email?: string;
  enquiry_type: EnquiryType;
  message: string;
  consent: boolean;
  website?: string; // honeypot
  turnstile_token?: string;
}
