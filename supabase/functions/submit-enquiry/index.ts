// Supabase Edge Function: submit-enquiry
// Validates, sanitizes, verifies optional Cloudflare Turnstile token, applies
// lightweight rate limiting, and stores customer enquiries in `contact_enquiries`.
//
// Required secrets in Supabase Edge Function environment:
//   SUPABASE_URL
//   SUPABASE_SERVICE_ROLE_KEY  (NEVER expose in frontend / VITE_* vars)
// Optional secrets:
//   TURNSTILE_SECRET_KEY       (recommended for production bot protection)
//   ALLOWED_ORIGIN             (defaults to "*")

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.49.4';

const ALLOWED_ORIGIN = Deno.env.get('ALLOWED_ORIGIN') ?? '*';
const TURNSTILE_SECRET = Deno.env.get('TURNSTILE_SECRET_KEY') ?? '';

const VALID_ENQUIRY_TYPES = new Set([
  'General Enquiry',
  'Product Enquiry',
  'Wedding Orders',
  'Corporate Gifting',
  'Festive Gifting',
  'Bulk Orders',
  'Feedback',
  'Other',
]);

const corsHeaders = {
  'Access-Control-Allow-Origin': ALLOWED_ORIGIN,
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

function jsonResponse(body: Record<string, unknown>, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  });
}

function sanitizeText(val: unknown, maxLen: number): string {
  if (typeof val !== 'string') return '';
  return val.replace(/\s+/g, ' ').trim().slice(0, maxLen);
}

async function hashIp(ip: string): Promise<string> {
  const data = new TextEncoder().encode(ip);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(digest))
    .slice(0, 12)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  if (req.method !== 'POST') {
    return jsonResponse({ error: 'Method not allowed.' }, 405);
  }

  const supabaseUrl = Deno.env.get('SUPABASE_URL');
  const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
  if (!supabaseUrl || !serviceKey) {
    return jsonResponse({ error: 'Server database configuration is missing.' }, 503);
  }

  let payload: Record<string, unknown>;
  try {
    payload = await req.json();
  } catch {
    return jsonResponse({ error: 'Invalid JSON request body.' }, 400);
  }

  // Honeypot check (silent reject for basic spam bots)
  if (typeof payload.website === 'string' && payload.website.trim().length > 0) {
    return jsonResponse({ error: 'Unable to process submission.' }, 400);
  }

  // Extract & validate fields
  const fullName = sanitizeText(payload.full_name, 120);
  const phone = String(payload.phone ?? '').replace(/\D/g, '').slice(0, 10);
  const rawEmail = sanitizeText(payload.email, 160);
  const email = rawEmail.length > 0 ? rawEmail : null;
  const enquiryType = sanitizeText(payload.enquiry_type, 60);
  const message = typeof payload.message === 'string' ? payload.message.trim().slice(0, 2000) : '';
  const consent = payload.consent === true;
  const turnstileToken = typeof payload.turnstile_token === 'string' ? payload.turnstile_token : '';

  if (fullName.length < 2) {
    return jsonResponse({ error: 'Please provide your full name (minimum 2 characters).' }, 400);
  }
  if (!/^[6-9]\d{9}$/.test(phone)) {
    return jsonResponse({ error: 'Please provide a valid 10-digit Indian mobile number.' }, 400);
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return jsonResponse({ error: 'Please provide a valid email address.' }, 400);
  }
  if (!VALID_ENQUIRY_TYPES.has(enquiryType)) {
    return jsonResponse({ error: 'Please select a valid enquiry type.' }, 400);
  }
  if (message.length < 10) {
    return jsonResponse({ error: 'Please enter a message of at least 10 characters.' }, 400);
  }
  if (!consent) {
    return jsonResponse({ error: 'Privacy consent is required to submit an enquiry.' }, 400);
  }

  // Cloudflare Turnstile verification (when secret key is configured)
  if (TURNSTILE_SECRET) {
    if (!turnstileToken) {
      return jsonResponse({ error: 'Please complete the spam verification check.' }, 400);
    }
    const formData = new FormData();
    formData.append('secret', TURNSTILE_SECRET);
    formData.append('response', turnstileToken);
    const verifyRes = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body: formData,
    });
    const verifyJson = (await verifyRes.json()) as { success?: boolean };
    if (!verifyJson.success) {
      return jsonResponse({ error: 'Spam verification failed. Please try again.' }, 403);
    }
  }

  const supabase = createClient(supabaseUrl, serviceKey, {
    auth: { persistSession: false },
  });

  // Basic rate limiting: max 5 submissions per IP hash per hour
  const rawIp =
    req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    req.headers.get('cf-connecting-ip') ||
    'unknown';
  const ipHash = rawIp !== 'unknown' ? await hashIp(rawIp) : null;

  if (ipHash) {
    const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000).toISOString();
    const { count } = await supabase
      .from('contact_enquiries')
      .select('id', { count: 'exact', head: true })
      .eq('ip_hash', ipHash)
      .gte('created_at', oneHourAgo);

    if ((count ?? 0) >= 5) {
      return jsonResponse(
        { error: 'Too many enquiries submitted recently. Please try again shortly.' },
        429,
      );
    }
  }

  const { data, error } = await supabase
    .from('contact_enquiries')
    .insert({
      full_name: fullName,
      phone,
      email,
      enquiry_type: enquiryType,
      message,
      consent: true,
      status: 'new',
      source: 'website',
      ip_hash: ipHash,
    })
    .select('id, created_at')
    .single();

  if (error || !data) {
    console.error('Failed to insert contact enquiry:', error?.message);
    return jsonResponse(
      { error: 'We could not save your enquiry right now. Please call us directly.' },
      500,
    );
  }

  return jsonResponse(
    {
      ok: true,
      id: data.id,
      created_at: data.created_at,
    },
    201,
  );
});
