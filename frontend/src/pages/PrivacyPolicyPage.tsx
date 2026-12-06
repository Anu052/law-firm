import { Link } from 'react-router-dom';
import { SeoHead } from '../components/SeoHead';
import { firmConfig } from '../config/firmConfig';

export function PrivacyPolicyPage() {
  return (
    <>
      <SeoHead
        title="Privacy Policy | XTREME LAW"
        description="Read the Privacy Policy of XTREME LAW (xtreme-law.com) explaining how consultation inquiry details are transmitted and protected."
        path="/privacy-policy"
      />

      <section className="bg-navy text-white py-14 border-b border-gold/30">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">Legal Notice</p>
          <h1 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-white">
            Privacy Policy
          </h1>
          <p className="mt-3 text-sm text-white/75">
            Effective Date: December 2026 · Domain: {firmConfig.domain}
          </p>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8 text-sm sm:text-base text-slate-700 leading-relaxed">
          <div className="space-y-3">
            <h2 className="font-display text-2xl font-semibold text-navy">1. Overview</h2>
            <p>
              XTREME LAW respects your privacy and handles personal information submitted through{' '}
              <strong>{firmConfig.domain}</strong> with care. This Privacy Policy describes how we handle information voluntarily submitted by visitors requesting legal consultations.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-2xl font-semibold text-navy">
              2. Information You Voluntarily Provide
            </h2>
            <p>
              When you submit the consultation inquiry form on our Contact page, you provide your Full Name, Mobile Number, Email Address, State, City, Legal Service Category, Brief Description of Legal Issue, and Preferred Contact Method.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-2xl font-semibold text-navy">
              3. Zero Database &amp; Zero Local Storage Policy
            </h2>
            <p>
              Our website is designed as an inquiry relay without a public user database. Submitted contact form inquiries are validated and transmitted directly to our official business email inbox via secure server-side email transport. We do <strong>not</strong> save your inquiry submissions in browser local storage (`localStorage`) or store inquiry logs in a website database.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-2xl font-semibold text-navy">
              4. Purpose &amp; Use of Information
            </h2>
            <p>
              Information submitted by you is used strictly to:
            </p>
            <ul className="list-disc pl-6 space-y-1.5">
              <li>Review the nature and jurisdiction of your consultation inquiry;</li>
              <li>Respond to you via your chosen contact method (Phone Call, WhatsApp, or Email); and</li>
              <li>Conduct conflict-of-interest checks prior to any formal engagement.</li>
            </ul>
            <p>
              We do not sell, rent, or distribute your contact information to third-party marketers.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-2xl font-semibold text-navy">
              5. Third-Party Communication Channels
            </h2>
            <p>
              If you choose to click our WhatsApp consultation links, your message is initiated directly through WhatsApp’s platform and is subject to WhatsApp’s privacy terms.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-2xl font-semibold text-navy">
              6. Contact Regarding Privacy
            </h2>
            <p>
              For questions or requests concerning your submitted inquiry details, please write to{' '}
              <a href={`mailto:${firmConfig.email}`} className="font-medium text-navy underline hover:text-gold">
                {firmConfig.email}
              </a>{' '}
              or visit our{' '}
              <Link to="/contact-us" className="font-medium text-navy underline hover:text-gold">
                Contact Us
              </Link>{' '}
              page.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
