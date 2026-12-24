import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { SeoMeta } from '@/components/common/SeoMeta';

export const PolicyPage: React.FC = () => (
  <>
    <SeoMeta
      title="Privacy Policy | Mahalaxmi Sweets"
      description="How Mahalaxmi Sweets handles optional customer enquiry information."
      canonicalPath="/privacy-policy"
    />

    <div className="pt-28 sm:pt-32 pb-16 site-container max-w-3xl">
      <Link
        to="/"
        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#8B2332] hover:underline mb-6"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        Back to Home
      </Link>

      <h1 className="font-serif text-4xl font-semibold text-[#382820]">Privacy Policy</h1>
      <p className="text-xs text-[#78675B] mt-2">
        Draft policy template — requires business and legal review prior to commercial launch.
      </p>

      <div className="mt-8 space-y-6 text-sm text-[#382820]/90 leading-relaxed">
        <section className="space-y-2">
          <h2 className="font-serif text-2xl font-semibold text-[#8B2332]">
            1. Information We Collect
          </h2>
          <p>
            When you voluntarily submit our enquiry form, we collect your full name, mobile number,
            optional email address, enquiry category, message, and explicit consent. No payment
            information, passwords, or browsing histories are collected.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-2xl font-semibold text-[#8B2332]">
            2. How We Use Your Information
          </h2>
          <p>
            Enquiry details are used solely to respond to your product questions, gifting requests,
            wedding or corporate orders, and feedback. We do not sell customer information or expose
            enquiries through public endpoints.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-2xl font-semibold text-[#8B2332]">
            3. Storage &amp; Security
          </h2>
          <p>
            Submitted enquiries are validated server-side and stored securely in Supabase PostgreSQL
            protected by Row Level Security. Access is restricted to authorized administrators.
          </p>
        </section>
      </div>
    </div>
  </>
);
