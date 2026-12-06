import { useSearchParams } from 'react-router-dom';
import { Clock, Mail, MapPin, MessageCircle, Phone, ShieldCheck } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { ContactForm } from '../components/ContactForm';
import { buildWhatsAppUrl, firmConfig } from '../config/firmConfig';

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const defaultCategory = searchParams.get('service') || undefined;
  const defaultState = searchParams.get('state') || undefined;

  return (
    <>
      <SeoHead
        title="Contact Us & Legal Consultation | XTREME LAW"
        description="Contact XTREME LAW for legal consultation across Punjab, Haryana, and Chandigarh. Submit an inquiry form or connect directly via email or WhatsApp."
        path="/contact-us"
        keywords={[
          'Contact XTREME LAW',
          'Legal Consultation Chandigarh',
          'Lawyer in Chandigarh Contact',
          'Legal Services Punjab Inquiry',
        ]}
      />

      {/* Header */}
      <section className="bg-navy text-white py-14 sm:py-18 border-b border-gold/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
            Consultation &amp; Inquiries
          </p>
          <h1 className="mt-3 font-display text-3xl sm:text-5xl font-semibold text-white">
            Contact XTREME LAW
          </h1>
          <p className="mt-4 text-base text-white/80 max-w-2xl leading-relaxed">
            Request a legal consultation across Punjab, Haryana, and Chandigarh using the inquiry form below, or initiate a direct message on WhatsApp.
          </p>
        </div>
      </section>

      {/* Main Grid */}
      <section className="bg-surface py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Contact Form */}
            <div className="lg:col-span-8">
              <ContactForm defaultCategory={defaultCategory} defaultState={defaultState} />
            </div>

            {/* Sidebar Details */}
            <aside className="lg:col-span-4 space-y-6">
              {/* WhatsApp Direct Card */}
              <div className="rounded-sm border border-gold/40 bg-navy p-7 text-white shadow-editorial">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
                  Direct Channel
                </p>
                <h2 className="mt-2 font-display text-2xl font-semibold text-white">
                  WhatsApp Consultation
                </h2>
                <p className="mt-2.5 text-sm text-white/80 leading-relaxed">
                  Prefer to start a conversation on WhatsApp? Click below to send a pre-filled consultation request message.
                </p>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 flex w-full items-center justify-center gap-2.5 rounded-sm bg-[#128C7E] px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#0F7A6D]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Message on WhatsApp</span>
                </a>
              </div>

              {/* Firm Contact Info */}
              <div className="rounded-sm border border-border-subtle bg-white p-7 space-y-5 shadow-sm">
                <h2 className="font-display text-xl font-semibold text-navy border-b border-border-subtle pb-3">
                  Consultation Desk Details
                </h2>

                <div className="flex items-start gap-3.5 text-sm">
                  <Mail className="h-4 w-4 text-gold shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Official Email
                    </p>
                    <a
                      href={`mailto:${firmConfig.email}`}
                      className="font-medium text-navy hover:text-gold transition-colors"
                    >
                      {firmConfig.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 text-sm">
                  <Phone className="h-4 w-4 text-gold shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Phone Consultation
                    </p>
                    <p className="font-medium text-navy">{firmConfig.phone}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 text-sm">
                  <MapPin className="h-4 w-4 text-gold shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Chamber / Office Address
                    </p>
                    <p className="text-slate-700 leading-relaxed">{firmConfig.officeAddress}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 text-sm">
                  <Clock className="h-4 w-4 text-gold shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Consultation Hours &amp; Languages
                    </p>
                    <p className="text-slate-700 leading-relaxed">{firmConfig.consultationHours}</p>
                    <p className="mt-1 text-xs font-medium text-navy">
                      Consultation available in English, Punjabi &amp; Hindi
                    </p>
                  </div>
                </div>
              </div>

              {/* Compliance Reminder */}
              <div className="rounded-sm border border-border-subtle bg-white p-6 space-y-2">
                <div className="flex items-center gap-2 text-navy font-semibold text-xs uppercase tracking-wider">
                  <ShieldCheck className="h-4 w-4 text-gold" aria-hidden="true" />
                  <span>Client Confidentiality</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Submitting an inquiry initiates a consultation request only and does not automatically establish an advocate-client relationship. Please avoid sharing sensitive banking passwords or confidential third-party records in the initial web form.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
