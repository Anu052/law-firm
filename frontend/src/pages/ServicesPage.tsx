import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, PhoneCall, Search } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { ServiceCard } from '../components/ServiceCard';
import { LEGAL_SERVICES } from '../data/services';
import { buildWhatsAppUrl } from '../config/firmConfig';

export function ServicesPage() {
  const [query, setQuery] = useState('');

  const filteredServices = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return LEGAL_SERVICES;
    return LEGAL_SERVICES.filter(
      (service) =>
        service.title.toLowerCase().includes(normalized) ||
        service.tagline.toLowerCase().includes(normalized) ||
        service.subServices.some((sub) => sub.name.toLowerCase().includes(normalized))
    );
  }, [query]);

  return (
    <>
      <SeoHead
        title="Legal Practice Areas & Services | XTREME LAW"
        description="Explore XTREME LAW's nine practice areas across Punjab, Haryana and Chandigarh: Civil & Property, Criminal, Family, Corporate, Consumer, Legal Documentation, Banking, Employment & Motor Accident."
        path="/services"
        keywords={[
          'Legal Services in Punjab',
          'Lawyer in Chandigarh',
          'Legal Consultancy in Haryana',
          'Property Lawyer Chandigarh',
          'Criminal Lawyer Punjab',
          'Divorce Lawyer Chandigarh',
        ]}
      />

      {/* Header */}
      <section className="bg-navy text-white py-16 sm:py-20 border-b border-gold/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
                Our Practice Areas
              </p>
              <h1 className="mt-3 font-display text-3xl sm:text-5xl font-semibold text-white">
                Focused Legal Solutions Across Nine Core Disciplines
              </h1>
              <p className="mt-4 text-base text-white/80 leading-relaxed">
                Select any practice area below to review the specific matters we handle, procedural guidance, and consultation options across Chandigarh, Punjab, and Haryana.
              </p>
            </div>

            {/* Filter Box */}
            <div className="w-full lg:w-80">
              <label htmlFor="service-search" className="sr-only">
                Search practice areas or legal topics
              </label>
              <div className="relative">
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gold"
                  aria-hidden="true"
                />
                <input
                  id="service-search"
                  type="search"
                  placeholder="Filter services (e.g., Bail, Divorce, Sale Deed)..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="w-full rounded-sm border border-white/20 bg-white/10 pl-10 pr-4 py-3 text-sm text-white placeholder:text-white/55 focus:border-gold focus:bg-navy-light focus:outline-none"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="bg-surface py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {filteredServices.length === 0 ? (
            <div className="rounded-sm border border-border-subtle bg-white p-10 text-center">
              <p className="font-display text-xl text-navy">
                No matching practice area found for “{query}”
              </p>
              <p className="mt-2 text-sm text-slate-600">
                You can clear the filter or reach out directly via our consultation form for general legal queries.
              </p>
              <button
                type="button"
                onClick={() => setQuery('')}
                className="mt-4 rounded-sm bg-navy px-5 py-2.5 text-sm font-medium text-white hover:bg-navy-light"
              >
                Reset Filter
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredServices.map((service, idx) => (
                <ServiceCard key={service.slug} service={service} index={idx} />
              ))}
            </div>
          )}

          {/* Direct Consultation Banner */}
          <div className="mt-14 rounded-sm border border-gold/40 bg-navy p-8 sm:p-10 text-white flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                Unsure Which Category Fits Your Matter?
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-white">
                Request a General Legal Consultation
              </h2>
              <p className="mt-2 text-sm text-white/80">
                Share a brief outline of your issue through our contact form or via WhatsApp, and we will guide you on the appropriate legal framework.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <Link
                to="/contact-us"
                className="inline-flex items-center justify-center gap-2 rounded-sm bg-gold px-6 py-3 text-sm font-semibold text-navy hover:bg-gold-light transition-colors"
              >
                <PhoneCall className="h-4 w-4" aria-hidden="true" />
                <span>Request Consultation</span>
              </Link>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-sm border border-white/30 bg-white/5 px-6 py-3 text-sm font-medium text-white hover:border-gold transition-colors"
              >
                <MessageCircle className="h-4 w-4 text-gold" aria-hidden="true" />
                <span>WhatsApp CTA</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
