import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { BrandLogo } from './BrandLogo';

const SESSION_KEY = 'xtreme_law_bci_acknowledged';

export function BciDisclaimerModal() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      const acknowledged = window.sessionStorage.getItem(SESSION_KEY);
      if (!acknowledged) {
        setOpen(true);
      }
    } catch {
      setOpen(true);
    }
  }, []);

  const handleAcknowledge = () => {
    try {
      window.sessionStorage.setItem(SESSION_KEY, 'true');
    } catch {
      // Ignore storage restriction; dismiss in state
    }
    setOpen(false);
  };

  if (!open) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-navy-dark/80 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="bci-disclaimer-title"
    >
      <div className="max-w-xl w-full rounded-sm border border-gold/40 bg-white p-6 sm:p-8 shadow-2xl">
        <div className="flex items-center justify-between gap-4 border-b border-border-subtle pb-4 mb-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
              Bar Council of India Compliance
            </p>
            <h2 id="bci-disclaimer-title" className="mt-1 font-display text-xl font-semibold text-navy">
              Disclaimer &amp; User Confirmation
            </h2>
          </div>
          <div className="hidden sm:block shrink-0">
            <BrandLogo variant="dark" showTagline={false} size="sm" />
          </div>
        </div>

        <div className="space-y-3 text-sm text-slate-700 leading-relaxed">
          <p>
            Under the rules of the Bar Council of India, law firms and advocates are prohibited from soliciting work or advertising. By proceeding to view <strong>XTREME LAW</strong> (xtreme-law.com), you acknowledge and confirm that:
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-slate-600">
            <li>
              You are seeking information about XTREME LAW and its practice areas voluntarily for your own informational purposes, without any solicitation or inducement from the firm.
            </li>
            <li>
              The content on this website is general legal information and does not constitute legal advice or establish an advocate-client relationship.
            </li>
            <li>
              Submitting an inquiry form or WhatsApp message initiates a consultation request and does not create a formal engagement unless confirmed in writing.
            </li>
          </ul>
        </div>

        <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-border-subtle pt-5">
          <Link
            to="/disclaimer"
            onClick={handleAcknowledge}
            className="text-xs font-medium text-navy underline underline-offset-4 hover:text-gold"
          >
            Read Full Disclaimer &amp; Privacy Notice
          </Link>
          <button
            type="button"
            onClick={handleAcknowledge}
            className="inline-flex items-center justify-center rounded-sm bg-navy px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-navy-light border border-gold/30"
          >
            I Agree &amp; Proceed
          </button>
        </div>
      </div>
    </div>
  );
}
