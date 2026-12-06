import { Link } from 'react-router-dom';
import { Award, BookOpen, CheckCircle2, Compass, MapPin, PhoneCall, Scale } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { AdvisoryVisualPlate } from '../components/EditorialArtwork';
import { RegionalCoverageSection } from '../components/RegionalCoverageSection';
import { TeamSection } from '../components/TeamSection';
import { firmConfig } from '../config/firmConfig';

export function AboutPage() {
  return (
    <>
      <SeoHead
        title="About XTREME LAW | Legal Consultation Across Punjab, Haryana & Chandigarh"
        description="Learn about XTREME LAW's legal service approach, client-focused guidance, transparent communication, and regional coverage across Punjab, Haryana, and Chandigarh."
        path="/about-us"
        keywords={[
          'About XTREME LAW',
          'Lawyer in Chandigarh',
          'Legal Services in Punjab',
          'Legal Consultancy in Haryana',
        ]}
      />

      {/* Page Header */}
      <section className="bg-navy text-white py-16 sm:py-20 border-b border-gold/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
            About XTREME LAW
          </p>
          <h1 className="mt-3 font-display text-3xl sm:text-5xl font-semibold text-white max-w-3xl leading-tight">
            Legal Clarity. Professional Guidance.
          </h1>
          <p className="mt-4 text-base sm:text-lg text-white/80 max-w-2xl leading-relaxed">
            XTREME LAW is dedicated to helping individuals, families, and businesses navigate civil, criminal, matrimonial, corporate, and regulatory challenges across Punjab, Haryana, and Chandigarh with disciplined preparation and clear communication.
          </p>
        </div>
      </section>

      {/* Approach & Philosophy */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
                Our Legal Service Approach
              </p>
              <h2 className="font-display text-3xl font-semibold text-navy">
                Methodical Preparation Before Action
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                Legal matters often feel overwhelming when procedural timelines, evidentiary requirements, and statutory options are unclear. At XTREME LAW, every consultation begins with a structured review of your factual background and supporting records so you understand where you stand before deciding the next step.
              </p>
              <p className="text-base text-slate-600 leading-relaxed">
                We focus on practical, legally sound strategies—whether that involves careful pre-litigation drafting and negotiation, mutual settlement documentation, or contested representation before trial courts, consumer commissions, tribunals, and the Hon’ble Punjab and Haryana High Court.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="rounded-sm border border-border-subtle bg-surface p-5">
                  <Compass className="h-5 w-5 text-gold mb-2.5" aria-hidden="true" />
                  <h3 className="font-display text-lg font-semibold text-navy">
                    Professional Guidance
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                    Realistic assessment of legal merits, procedural steps, and statutory limitation periods without exaggerated assurances.
                  </p>
                </div>
                <div className="rounded-sm border border-border-subtle bg-surface p-5">
                  <BookOpen className="h-5 w-5 text-gold mb-2.5" aria-hidden="true" />
                  <h3 className="font-display text-lg font-semibold text-navy">
                    Transparent Communication
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                    Plain-language explanations of pleadings, notices, hearings, and documentation at every stage of engagement.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <AdvisoryVisualPlate />

              {/* Practice Counsel & Chamber Details Card */}
              <div className="rounded-sm border border-gold/40 bg-surface p-6 sm:p-8">
                <div className="flex items-center gap-3 border-b border-border-subtle pb-4 mb-4">
                  <Award className="h-5 w-5 text-gold" aria-hidden="true" />
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">
                      Chambers &amp; Counsel Directory
                    </p>
                    <h3 className="font-display text-xl font-semibold text-navy">
                      Practice &amp; Office Details
                    </h3>
                  </div>
                </div>

                <dl className="space-y-3 text-sm">
                  <div className="flex flex-col sm:flex-row sm:justify-between gap-1 border-b border-border-subtle/70 pb-2.5">
                    <dt className="font-medium text-slate-500">Counsel Team</dt>
                    <dd className="font-semibold text-navy sm:text-right">
                      Anshdeep Singh Sidhu · H.S. Sandhu · Arshdeep Kaur
                    </dd>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:justify-between gap-1 border-b border-border-subtle/70 pb-2.5">
                    <dt className="font-medium text-slate-500">Education</dt>
                    <dd className="font-medium text-navy">B.A. LL.B.</dd>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:justify-between gap-1 border-b border-border-subtle/70 pb-2.5">
                    <dt className="font-medium text-slate-500">Consultation Languages</dt>
                    <dd className="font-medium text-navy">English, Punjabi &amp; Hindi</dd>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:justify-between gap-1 border-b border-border-subtle/70 pb-2.5">
                    <dt className="font-medium text-slate-500">Chamber / Office</dt>
                    <dd className="font-medium text-navy sm:text-right max-w-xs">
                      {firmConfig.officeAddress}
                    </dd>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                    <dt className="font-medium text-slate-500">Primary Jurisdiction</dt>
                    <dd className="font-medium text-navy sm:text-right max-w-xs">
                      {firmConfig.advocateProfile.practiceJurisdiction}
                    </dd>
                  </div>
                </dl>

                <p className="mt-4 text-xs text-slate-500 leading-relaxed">
                  Consultations are scheduled by prior appointment. Specific Bar Council enrolment details and engagement terms are shared directly upon formal consultation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <div className="border-t border-border-subtle">
        <TeamSection compact={false} />
      </div>

      {/* Client-Focused Pillars */}
      <section className="bg-surface border-t border-border-subtle py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
              How We Assist Clients
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-navy">
              Built Around Client Clarity &amp; Ethical Conduct
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: Scale,
                title: 'Client-Focused Assistance',
                body: 'Every consultation is tailored to the client’s factual situation, urgency, and available legal forums rather than one-size-fits-all templates.',
              },
              {
                icon: CheckCircle2,
                title: 'Confidentiality First',
                body: 'Client inquiries and supporting materials shared during consultation are handled discreetly and strictly for legal evaluation.',
              },
              {
                icon: MapPin,
                title: 'Tri-State Regional Familiarity',
                body: 'Understanding of local court practices, revenue records, and procedural norms across Chandigarh, Punjab, and Haryana.',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-sm border border-border-subtle bg-white p-7 shadow-sm"
                >
                  <Icon className="h-6 w-6 text-gold mb-4" aria-hidden="true" />
                  <h3 className="font-display text-xl font-semibold text-navy">{item.title}</h3>
                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">{item.body}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <RegionalCoverageSection />

      {/* CTA */}
      <section className="bg-white py-16 border-t border-border-subtle">
        <div className="mx-auto max-w-4xl px-4 text-center space-y-5">
          <h2 className="font-display text-3xl font-semibold text-navy">
            Schedule a Legal Consultation
          </h2>
          <p className="text-base text-slate-600">
            Reach out through our structured inquiry form to discuss civil, criminal, family, corporate, or documentation matters in Punjab, Haryana, or Chandigarh.
          </p>
          <div className="pt-2">
            <Link
              to="/contact-us"
              className="inline-flex items-center gap-2 rounded-sm bg-navy px-7 py-3.5 text-sm font-medium text-white border border-gold/40 hover:bg-navy-light transition-colors"
            >
              <PhoneCall className="h-4 w-4 text-gold" aria-hidden="true" />
              <span>Request a Consultation</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
