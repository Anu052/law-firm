import { Link } from 'react-router-dom';
import { ArrowRight, Globe2, Landmark, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import { REGIONAL_COVERAGE } from '../data/regions';

export function RegionalCoverageSection() {
  return (
    <section
      id="regional-coverage"
      className="bg-surface border-y border-border-subtle py-20 lg:py-24"
      aria-labelledby="regional-coverage-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
              North India Jurisdiction &amp; Reach
            </p>
            <h2
              id="regional-coverage-heading"
              className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-navy"
            >
              Legal Assistance Across Punjab, Haryana &amp; Chandigarh
            </h2>
            <p className="mt-4 text-base text-slate-600 leading-relaxed">
              XTREME LAW extends legal consultation, drafting, and representation coordination across major district courts, statutory commissions, and the Hon’ble Punjab and Haryana High Court.
            </p>
          </div>

          <div className="inline-flex items-center gap-2.5 self-start lg:self-auto rounded-sm border border-gold/40 bg-white px-4 py-2.5 text-xs font-medium text-navy shadow-sm">
            <Landmark className="h-4 w-4 text-gold shrink-0" aria-hidden="true" />
            <span>Tricity Corridor · Chandigarh · Mohali · Panchkula</span>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-7">
          {REGIONAL_COVERAGE.map((region, idx) => (
            <motion.div
              key={region.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
              className="flex flex-col justify-between rounded-sm border border-border-subtle bg-white p-7 shadow-sm transition-all duration-300 hover:border-gold/60 hover:shadow-card"
            >
              <div>
                <div className="flex items-center justify-between border-b border-border-subtle pb-4">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">
                      {region.seoKeyword}
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-semibold text-navy">
                      {region.name}
                    </h3>
                  </div>
                  <span className="flex h-10 w-10 items-center justify-center rounded-sm bg-navy text-gold">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                </div>

                <p className="mt-3 text-xs font-medium uppercase tracking-wider text-slate-500">
                  {region.label}
                </p>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed">{region.summary}</p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {region.locations.map((city) => (
                    <span
                      key={city}
                      className="inline-flex items-center rounded-sm border border-border-subtle bg-surface px-3 py-1 text-xs font-medium text-navy"
                    >
                      {city}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 border-t border-border-subtle pt-4">
                <Link
                  to={`/contact-us?state=${encodeURIComponent(region.name)}`}
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-navy hover:text-gold transition-colors"
                >
                  <span>Inquire for {region.name}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Regional Client Support Note (NRI & Multilingual Consultation Clarity) */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center rounded-sm border border-border-subtle bg-white p-6 sm:p-7">
          <div className="lg:col-span-8 flex items-start gap-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-navy text-gold">
              <Globe2 className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h3 className="font-display text-lg font-semibold text-navy">
                Outstation &amp; NRI Legal Consultation for Punjab, Haryana &amp; Chandigarh Matters
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed">
                For families and Non-Resident Indians (NRIs) managing property, partition, power of attorney, or matrimonial proceedings in North India, initial consultations can be coordinated via phone, email, or WhatsApp in English, Punjabi, or Hindi.
              </p>
            </div>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <Link
              to="/contact-us"
              className="inline-flex items-center gap-2 rounded-sm bg-navy px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white border border-gold/40 hover:bg-navy-light transition-colors"
            >
              <span>Schedule Regional Review</span>
              <ArrowRight className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <p className="mt-6 text-xs text-slate-500 leading-relaxed max-w-4xl">
          <strong className="font-semibold text-navy">Jurisdictional Clarity:</strong> The locations listed above reflect courts, tribunals, and client jurisdictions where XTREME LAW provides legal consultation and coordinates representation. Listing a city does not indicate a separate physical branch office unless expressly confirmed during consultation.
        </p>
      </div>
    </section>
  );
}
