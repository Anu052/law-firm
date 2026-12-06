import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Compass, FileCheck2, MessageCircle, PhoneCall, Shield } from 'lucide-react';
import { motion } from 'framer-motion';
import { SeoHead } from '../components/SeoHead';
import { HeroChambersPlate, AdvisoryVisualPlate } from '../components/EditorialArtwork';
import { ServiceCard } from '../components/ServiceCard';
import { RegionalCoverageSection } from '../components/RegionalCoverageSection';
import { TeamSection } from '../components/TeamSection';
import { LEGAL_SERVICES } from '../data/services';
import { buildWhatsAppUrl, firmConfig } from '../config/firmConfig';

export function HomePage() {
  return (
    <>
      <SeoHead
        title="XTREME LAW | Legal Consultation Across Punjab, Haryana & Chandigarh"
        description="Trusted legal guidance and consultation across Punjab, Haryana and Chandigarh. Civil, property, criminal, family, corporate, consumer, banking, labour, and documentation services."
        path="/"
        keywords={[
          'Lawyer in Chandigarh',
          'Legal Services in Punjab',
          'Legal Consultancy in Haryana',
          'Property Lawyer Chandigarh',
          'Criminal Lawyer Punjab',
          'Divorce Lawyer Chandigarh',
        ]}
      />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-white bg-subtle-grid border-b border-border-subtle">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-6 space-y-6"
            >
              <div className="inline-flex items-center gap-2.5 rounded-sm border border-gold/40 bg-gold-tint px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-navy">
                <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />
                Punjab · Haryana · Chandigarh
              </div>

                <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-semibold tracking-tight text-navy leading-[1.1]">
                  Trusted Legal Guidance.{' '}
                  <span className="text-gold italic font-medium">Stronger Legal Solutions.</span>
                </h1>

                  <p className="border-l-2 border-gold pl-5 text-[15px] sm:text-[17px] text-slate-600 leading-[1.7] max-w-xl">
                    Professional legal assistance and consultation across Punjab, Haryana and Chandigarh. Helping individuals and businesses navigate legal challenges with clarity and confidence.
                  </p>

                  <div className="flex flex-col sm:flex-row gap-4 pt-2">
                    <Link
                      to="/contact-us"
                      className="inline-flex items-center justify-center gap-2.5 rounded-sm bg-navy px-7 py-4 text-sm font-medium text-white shadow-sm border border-gold/40 transition-all hover:bg-navy-light"
                    >
                      <PhoneCall className="h-4 w-4 text-gold" aria-hidden="true" />
                      <span>Request a Consultation</span>
                    </Link>

                    <Link
                      to="/services"
                      className="inline-flex items-center justify-center gap-2 rounded-sm border border-navy/25 bg-white px-7 py-4 text-sm font-medium text-navy transition-all hover:border-gold hover:bg-surface"
                    >
                      <span>Explore Our Services</span>
                      <ArrowRight className="h-4 w-4 text-gold" aria-hidden="true" />
                    </Link>
                  </div>

                  <div className="pt-4 border-t border-border-subtle flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1.5">
                      <CheckCircle2 className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                      Punjab &amp; Haryana High Court
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <CheckCircle2 className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                      District Courts &amp; Tribunals
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <CheckCircle2 className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                      English · ਪੰਜਾਬੀ · हिन्दी
                    </span>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className="lg:col-span-6"
                >
                  <HeroChambersPlate />
                </motion.div>
              </div>
          </div>
      </section>

      {/* Core Pillars Strip */}
      <section className="bg-navy text-white py-14 border-b border-gold/25">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            <div className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border border-gold/40 bg-navy-light text-gold">
                <Compass className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h2 className="font-display text-lg font-semibold text-white">
                  Clear Legal Assessment
                </h2>
                <p className="mt-1.5 text-sm text-white/75 leading-relaxed">
                  Objective review of records, limitation timelines, and statutory options before initiating any formal step.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border border-gold/40 bg-navy-light text-gold">
                <FileCheck2 className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h2 className="font-display text-lg font-semibold text-white">
                  Disciplined Documentation
                </h2>
                <p className="mt-1.5 text-sm text-white/75 leading-relaxed">
                  Carefully drafted pleadings, agreements, deeds, and legal notices aligned with regional court procedures.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border border-gold/40 bg-navy-light text-gold">
                <Shield className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h2 className="font-display text-lg font-semibold text-white">
                  Client-Focused Transparency
                </h2>
                <p className="mt-1.5 text-sm text-white/75 leading-relaxed">
                  Direct communication via consultation appointments, email, and WhatsApp without ambiguous jargon.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Practice Areas Grid */}
      <section className="bg-white py-20 lg:py-24" aria-labelledby="practice-areas-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="editorial-eyebrow">Practice Areas</p>
              <h2
                id="practice-areas-heading"
                className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-navy"
              >
                Comprehensive Legal Services
              </h2>
                <p className="mt-3 text-[15px] sm:text-base text-slate-600 leading-[1.7]">
                  Focused legal consultancy, drafting, and litigation support for individuals, families, and enterprises seeking a Lawyer in Chandigarh, Legal Services in Punjab, or Legal Consultancy in Haryana.
                </p>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-navy hover:text-gold transition-colors shrink-0 border-b border-gold/50 pb-1"
            >
              <span>View All Practice Areas</span>
              <ArrowRight className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {LEGAL_SERVICES.map((service, idx) => (
              <ServiceCard key={service.slug} service={service} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* Regional Coverage */}
      <RegionalCoverageSection />

      {/* Legal Counsel Team */}
      <TeamSection compact={true} />

      {/* Legal Approach & Consultation Process */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <AdvisoryVisualPlate />
            </div>

            <div className="lg:col-span-6 space-y-6">
              <p className="editorial-eyebrow">Our Consultation Methodology</p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-navy">
                Structured Guidance From First Inquiry to Resolution Path
              </h2>
                <p className="text-[15px] sm:text-base text-slate-600 leading-[1.7]">
                  Whether consulting a Property Lawyer in Chandigarh for title due diligence, a Criminal Lawyer in Punjab for bail advisory, or a Divorce Lawyer in Chandigarh for mutual consent settlement, every engagement follows disciplined preparation.
                </p>

                <ol className="space-y-4 pt-2">
                      <li className="flex items-start gap-4 rounded-sm border border-border-subtle bg-surface p-5">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm bg-navy font-display text-sm font-semibold text-gold border border-gold/40">
                          01
                        </span>
                        <div>
                            <h3 className="font-display text-base font-semibold text-navy">
                              Submit a Consultation Request
                            </h3>
                              <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed">
                                Share your jurisdiction, practice category, and brief summary through our Contact Form or WhatsApp channel.
                              </p>
                            </div>
                          </li>
                              <li className="flex items-start gap-4 rounded-sm border border-border-subtle bg-surface p-5">
                                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm bg-navy font-display text-sm font-semibold text-gold border border-gold/40">
                                  02
                                </span>
                                <div>
                                    <h3 className="font-display text-base font-semibold text-navy">
                                      Factual &amp; Documentary Assessment
                                    </h3>
                                      <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed">
                                        Examine notices, title deeds, contracts, or court filings to determine jurisdiction, limitation periods, and statutory remedies.
                                      </p>
                                    </div>
                                  </li>
                                      <li className="flex items-start gap-4 rounded-sm border border-border-subtle bg-surface p-5">
                                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm bg-navy font-display text-sm font-semibold text-gold border border-gold/40">
                                          03
                                        </span>
                                        <div>
                                            <h3 className="font-display text-base font-semibold text-navy">
                                              Disciplined Legal Execution
                                            </h3>
                                              <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed">
                                                Proceed with structured legal drafting, formal notices, mediation, or court representation across Punjab, Haryana, and Chandigarh.
                                              </p>
                                            </div>
                                          </li>
                                        </ol>

                                        <div className="pt-2">
                                          <Link
                                            to="/about-us"
                                            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-navy hover:text-gold transition-colors border-b border-gold/50 pb-1"
                                          >
                                            <span>About XTREME LAW &amp; Counsel</span>
                                            <ArrowRight className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                                          </Link>
                                        </div>
                                      </div>
                                    </div>
                                </div>
                              </section>

                              {/* Final Consultation CTA Band */}
                              <section className="bg-navy text-white py-16 lg:py-20 border-t border-gold/30">
                                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 rounded-sm border border-gold/30 bg-navy-light/50 p-8 sm:p-12">
                                    <div className="max-w-2xl space-y-3">
                                      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
                                        {firmConfig.tagline}
                                      </p>
                                      <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white">
                                        Need to Discuss a Legal Matter?
                                      </h2>
                                      <p className="text-sm sm:text-base text-white/80 leading-relaxed">
                                        Initiate a confidential consultation inquiry online or connect directly via WhatsApp to schedule an appointment.
                                      </p>
                                    </div>
                                    <div className="flex flex-col sm:flex-row gap-4 shrink-0">
                                      <Link
                                        to="/contact-us"
                                        className="inline-flex items-center justify-center gap-2 rounded-sm bg-gold px-7 py-3.5 text-sm font-semibold text-navy transition-colors hover:bg-gold-light"
                                      >
                                        <PhoneCall className="h-4 w-4" aria-hidden="true" />
                                        <span>Request a Consultation</span>
                                      </Link>
                                      <a
                                        href={buildWhatsAppUrl()}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center justify-center gap-2 rounded-sm border border-white/30 bg-white/5 px-7 py-3.5 text-sm font-medium text-white transition-colors hover:border-gold hover:bg-white/10"
                                      >
                                        <MessageCircle className="h-4 w-4 text-gold" aria-hidden="true" />
                                        <span>WhatsApp Consultation</span>
                                      </a>
                                    </div>
                                  </div>
                                </div>
                              </section>
                            </>
                            );
}
