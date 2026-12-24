import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react';
import { SectionHeading } from '@/components/common/SectionHeading';
import { SITE_CONFIG } from '@/config/site';
import { ENQUIRY_TYPES, type EnquiryType } from '@/types';
import { EnquiryServiceError, submitContactEnquiry } from '@/services/enquiryService';

const enquirySchema = z.object({
  full_name: z.string().trim().min(2, 'Please enter your full name.').max(120),
  phone: z
    .string()
    .transform((v) => v.replace(/\D/g, ''))
    .refine((v) => /^[6-9]\d{9}$/.test(v), 'Enter a valid 10-digit Indian mobile number.'),
  email: z
    .string()
    .trim()
    .optional()
    .refine((v) => !v || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), 'Enter a valid email address.'),
  enquiry_type: z.enum(ENQUIRY_TYPES, {
    errorMap: () => ({ message: 'Please select an enquiry type.' }),
  }),
  message: z
    .string()
    .trim()
    .min(10, 'Please share at least 10 characters so we can assist you.')
    .max(2000),
  consent: z.boolean().refine((v) => v === true, 'Please agree to the Privacy Policy to proceed.'),
  website: z.string().optional(), // honeypot
});

type EnquiryFormValues = z.infer<typeof enquirySchema>;

interface ContactSectionProps {
  selectedEnquiryType?: EnquiryType;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ selectedEnquiryType }) => {
  const [submitting, setSubmitting] = useState(false);
  const [confirmedId, setConfirmedId] = useState<string | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<EnquiryFormValues>({
    resolver: zodResolver(enquirySchema),
    mode: 'onBlur',
    defaultValues: {
      enquiry_type: selectedEnquiryType || 'General Enquiry',
      consent: false,
      website: '',
    },
  });

  useEffect(() => {
    if (selectedEnquiryType) {
      setValue('enquiry_type', selectedEnquiryType, { shouldValidate: true });
      setConfirmedId(null);
      setServerError(null);
    }
  }, [selectedEnquiryType, setValue]);

  const onSubmit = async (values: EnquiryFormValues) => {
    if (submitting) return;
    setSubmitting(true);
    setServerError(null);
    setConfirmedId(null);

    try {
      const result = await submitContactEnquiry({
        full_name: values.full_name,
        phone: values.phone,
        email: values.email || undefined,
        enquiry_type: values.enquiry_type,
        message: values.message,
        consent: values.consent,
        website: values.website,
      });
      setConfirmedId(result.id);
      reset({
        full_name: '',
        phone: '',
        email: '',
        enquiry_type: 'General Enquiry',
        message: '',
        consent: false,
        website: '',
      });
    } catch (err) {
      if (err instanceof EnquiryServiceError) {
        setServerError(err.message);
      } else {
        setServerError('Unable to submit your enquiry right now. Please try again shortly.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  const inputBase =
    'w-full min-h-[46px] px-4 rounded-lg bg-[#FFFFFF] border border-[#EDE2D2] text-sm text-[#382820] placeholder:text-[#78675B]/70 focus:border-[#C49A45] focus:ring-1 focus:ring-[#C49A45]/40 focus:outline-none transition-colors';

  return (
    <section id="enquire" className="py-16 sm:py-24 bg-[#FFF1DC]/45 border-t border-[#EDE2D2]">
      <div className="site-container max-w-3xl">
        <SectionHeading
          eyebrow="Optional Enquiry"
          title="Let’s Make Your Celebrations Sweeter"
          description="Interested in our sweets, gifting collections, or something special for an upcoming celebration? Send us an enquiry and we would love to hear from you."
        />

        <div className="mt-10 bg-[#FFFFFF] border border-[#EDE2D2] rounded-2xl p-6 sm:p-10 shadow-[0_18px_48px_-28px_rgba(56,40,32,0.16)]">
          {!SITE_CONFIG.supabase.isConfigured && (
            <div
              role="status"
              className="mb-6 p-4 rounded-xl bg-[#FFF1DC] border border-[#E7C98B] flex items-start gap-3 text-xs sm:text-sm text-[#382820]"
            >
              <AlertCircle className="w-5 h-5 text-[#8B2332] shrink-0 mt-0.5" />
              <p>
                <strong>Database Configuration Required:</strong> Connect your Supabase credentials
                in <code>.env</code> to enable live enquiry submissions. No simulated success
                messages are shown without database confirmation.
              </p>
            </div>
          )}

          {confirmedId && (
            <div
              role="status"
              className="mb-6 p-5 rounded-xl bg-[#F2F8F3] border border-[#BBD8C2] flex items-start gap-3 text-sm text-[#264D2F]"
            >
              <CheckCircle2 className="w-5 h-5 text-[#2E6B3E] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold">Thank you! Your enquiry has been saved.</p>
                <p className="text-xs mt-1 text-[#2E6B3E]/90">
                  Reference ID: <code className="font-mono">{confirmedId.slice(0, 8)}</code>. We
                  appreciate you reaching out to Mahalaxmi Sweets.
                </p>
              </div>
            </div>
          )}

          {serverError && (
            <div
              role="alert"
              className="mb-6 p-4 rounded-xl bg-[#FDF2F3] border border-[#E7B9C0] flex items-start gap-3 text-xs sm:text-sm text-[#8B2332]"
            >
              <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
              <p>{serverError}</p>
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
            {/* Hidden honeypot field */}
            <div className="sr-only" aria-hidden="true">
              <label htmlFor="website">Website</label>
              <input id="website" type="text" tabIndex={-1} autoComplete="off" {...register('website')} />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="full_name" className="block text-xs font-medium text-[#382820] mb-1.5">
                  Full Name <span className="text-[#8B2332]">*</span>
                </label>
                <input
                  id="full_name"
                  type="text"
                  autoComplete="name"
                  placeholder="Your full name"
                  aria-invalid={Boolean(errors.full_name)}
                  {...register('full_name')}
                  className={inputBase}
                />
                {errors.full_name && (
                  <p className="text-[11px] text-[#8B2332] mt-1">{errors.full_name.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="phone" className="block text-xs font-medium text-[#382820] mb-1.5">
                  Mobile Number <span className="text-[#8B2332]">*</span>
                </label>
                <input
                  id="phone"
                  type="tel"
                  inputMode="numeric"
                  maxLength={10}
                  autoComplete="tel"
                  placeholder="10-digit mobile number"
                  aria-invalid={Boolean(errors.phone)}
                  {...register('phone')}
                  className={inputBase}
                />
                {errors.phone && (
                  <p className="text-[11px] text-[#8B2332] mt-1">{errors.phone.message}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="email" className="block text-xs font-medium text-[#382820] mb-1.5">
                  Email Address <span className="text-[#78675B]">(Optional)</span>
                </label>
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  aria-invalid={Boolean(errors.email)}
                  {...register('email')}
                  className={inputBase}
                />
                {errors.email && (
                  <p className="text-[11px] text-[#8B2332] mt-1">{errors.email.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="enquiry_type" className="block text-xs font-medium text-[#382820] mb-1.5">
                  Enquiry Type <span className="text-[#8B2332]">*</span>
                </label>
                <select
                  id="enquiry_type"
                  aria-invalid={Boolean(errors.enquiry_type)}
                  {...register('enquiry_type')}
                  className={inputBase}
                >
                  {ENQUIRY_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
                {errors.enquiry_type && (
                  <p className="text-[11px] text-[#8B2332] mt-1">{errors.enquiry_type.message}</p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="message" className="block text-xs font-medium text-[#382820] mb-1.5">
                Message <span className="text-[#8B2332]">*</span>
              </label>
              <textarea
                id="message"
                rows={4}
                placeholder="Tell us about the sweets, gifting collections, or celebration you have in mind..."
                aria-invalid={Boolean(errors.message)}
                {...register('message')}
                className="w-full px-4 py-3 rounded-lg bg-[#FFFFFF] border border-[#EDE2D2] text-sm text-[#382820] placeholder:text-[#78675B]/70 focus:border-[#C49A45] focus:ring-1 focus:ring-[#C49A45]/40 focus:outline-none transition-colors"
              />
              {errors.message && (
                <p className="text-[11px] text-[#8B2332] mt-1">{errors.message.message}</p>
              )}
            </div>

            <div>
              <label className="flex items-start gap-2.5 text-xs text-[#78675B] leading-relaxed cursor-pointer">
                <input
                  type="checkbox"
                  {...register('consent')}
                  className="w-4 h-4 mt-0.5 accent-[#8B2332] shrink-0"
                />
                <span>
                  I consent to Mahalaxmi Sweets storing my details solely to respond to this
                  enquiry, as described in the{' '}
                  <Link to="/privacy-policy" className="text-[#8B2332] underline">
                    Privacy Policy
                  </Link>
                  . <span className="text-[#8B2332]">*</span>
                </span>
              </label>
              {errors.consent && (
                <p className="text-[11px] text-[#8B2332] mt-1">{errors.consent.message}</p>
              )}
            </div>

            <div className="pt-1 text-center sm:text-left">
              <button
                type="submit"
                disabled={submitting}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[48px] px-9 rounded-full bg-[#8B2332] text-[#FFFCF6] text-sm font-medium tracking-wide hover:bg-[#6E1B27] disabled:opacity-60 disabled:cursor-not-allowed transition-colors shadow-sm cursor-pointer"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Sending Enquiry...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4 text-[#E7C98B]" />
                    <span>Send Enquiry</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};
