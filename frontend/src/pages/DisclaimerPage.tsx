import { Link } from 'react-router-dom';
import { SeoHead } from '../components/SeoHead';
import { firmConfig } from '../config/firmConfig';

export function DisclaimerPage() {
  return (
    <>
      <SeoHead
        title="Legal Disclaimer & Bar Council Compliance | XTREME LAW"
        description="Bar Council of India compliance notice and legal disclaimer for XTREME LAW (xtreme-law.com)."
        path="/disclaimer"
      />

      <section className="bg-navy text-white py-14 border-b border-gold/30">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
            Bar Council of India Compliance
          </p>
          <h1 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-white">
            Legal Disclaimer
          </h1>
          <p className="mt-3 text-sm text-white/75">
            Applicable to all visitors accessing {firmConfig.domain}
          </p>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8 text-sm sm:text-base text-slate-700 leading-relaxed">
          <div className="rounded-sm border border-gold/40 bg-gold-tint/50 p-6">
            <p className="font-medium text-navy">
              In accordance with the rules of the Bar Council of India, advocates and law practices in India are not permitted to solicit work or advertise. By accessing <strong>{firmConfig.domain}</strong>, the visitor acknowledges that they are seeking factual information about XTREME LAW on their own initiative.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-2xl font-semibold text-navy">
              1. Informational Purpose Only — No Legal Advice
            </h2>
            <p>
              All materials, practice-area summaries, and procedural guidance displayed on this website are provided solely for general informational purposes. Nothing on this website constitutes legal advice, an opinion on specific facts, or a substitute for consulting a qualified advocate licensed in the relevant jurisdiction.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-2xl font-semibold text-navy">
              2. No Advocate-Client Relationship
            </h2>
            <p>
              Browsing this website, clicking WhatsApp links, or submitting an inquiry form through the Contact page does <strong>not</strong> create an advocate-client relationship between you and XTREME LAW or any associated advocate. An advocate-client relationship arises only after an explicit conflict check, formal consultation, and mutual written confirmation/vakalatnama.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-2xl font-semibold text-navy">
              3. No Solicitation &amp; No Guarantee of Outcomes
            </h2>
            <p>
              This website does not constitute personal communication, invitation, inducement, or advertisement. Legal outcomes depend upon the specific facts, documentary evidence, judicial discretion, and applicable statutory provisions of each case; no specific outcome is promised or guaranteed.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-2xl font-semibold text-navy">
              4. Regional Service Coverage Clarification
            </h2>
            <p>
              References to cities across Punjab (Ludhiana, Amritsar, Jalandhar, Patiala, Mohali, Bathinda), Haryana (Gurugram, Faridabad, Panchkula, Ambala, Karnal, Hisar), and Chandigarh (including the Punjab and Haryana High Court) indicate the geographical jurisdictions in which legal consultation and representation are offered or coordinated. They do not imply the existence of separate physical offices in each named city unless expressly verified and stated.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-2xl font-semibold text-navy">
              5. Questions
            </h2>
            <p>
              If you have any questions regarding this Disclaimer, please see our{' '}
              <Link to="/privacy-policy" className="font-medium text-navy underline hover:text-gold">
                Privacy Policy
              </Link>{' '}
              or contact{' '}
              <a href={`mailto:${firmConfig.email}`} className="font-medium text-navy underline hover:text-gold">
                {firmConfig.email}
              </a>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
