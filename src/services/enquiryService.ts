import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { SITE_CONFIG } from '@/config/site';
import type { EnquiryPayload } from '@/types';

let client: SupabaseClient | null = null;

function getSupabaseClient(): SupabaseClient | null {
  if (!SITE_CONFIG.supabase.isConfigured) return null;
  if (!client) {
    client = createClient(SITE_CONFIG.supabase.url, SITE_CONFIG.supabase.anonKey, {
      auth: { persistSession: false },
    });
  }
  return client;
}

export interface SubmitEnquiryResult {
  ok: true;
  id: string;
  createdAt: string;
}

export class EnquiryServiceError extends Error {
  constructor(
    message: string,
    public readonly code: 'NOT_CONFIGURED' | 'VALIDATION' | 'RATE_LIMIT' | 'SERVER',
  ) {
    super(message);
    this.name = 'EnquiryServiceError';
  }
}

/**
 * Submits a customer enquiry to the existing Supabase Edge Function `submit-enquiry`.
 * Preserved intact from Phase 2 — never simulates fake success or uses LocalStorage.
 */
export async function submitContactEnquiry(
  payload: EnquiryPayload,
): Promise<SubmitEnquiryResult> {
  const supabase = getSupabaseClient();

  if (!supabase) {
    throw new EnquiryServiceError(
      'Online enquiry submission is currently unavailable. Please try again later.',
      'NOT_CONFIGURED',
    );
  }

  const { data, error } = await supabase.functions.invoke<{
    ok?: boolean;
    id?: string;
    created_at?: string;
    error?: string;
  }>('submit-enquiry', {
    body: payload,
  });

  if (error) {
    const status = (error as { context?: { status?: number } }).context?.status;
    if (status === 429) {
      throw new EnquiryServiceError(
        'Too many enquiries submitted recently. Please wait a little while before trying again.',
        'RATE_LIMIT',
      );
    }
    throw new EnquiryServiceError(
      'We could not save your enquiry right now. Please try again shortly.',
      'SERVER',
    );
  }

  if (!data?.ok || !data.id) {
    throw new EnquiryServiceError(
      data?.error || 'Unexpected server response. Please try again shortly.',
      'SERVER',
    );
  }

  return {
    ok: true,
    id: data.id,
    createdAt: data.created_at || new Date().toISOString(),
  };
}
