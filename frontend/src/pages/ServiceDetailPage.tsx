import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, ChevronRight, MessageCircle, PhoneCall } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { ServiceIcon } from '../components/ServiceIcon';
import { getServiceBySlug, LEGAL_SERVICES } from '../data/services';
import { buildWhatsAppUrl } from '../config/firmConfig';

export function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const service = slug ? getServiceBySlug(slug) : undefined;

  if (!service) {
    return (
      <section className="mx-auto max-w-3xl px-4 py-24 text-center space-y-5">
        <SeoHead
          title="Service Not Found | XTREME LAW"
          description="The requested legal service page could not be found."
          path={`/services/${slug || ''}`}
        />
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">404</p>
        <h1 className="font-display text-3xl font-semibold text-navy">Practice Area Not Found</h1>
        <p className="text-slate-600">
          Please browse our complete list of legal services or submit an inquiry directly.
        </p>
        <div className="flex justify-center gap-4 pt-2">
          <Link
            to="/services"
            className="rounded-sm bg-navy px-6 py-3 text-sm font-medium text-white hover:bg-navy-light"
          >
            Explore All Services
          </Link>
          <Link
            to="/contact-us"
            className="rounded-sm border border-border-subtle px-6 py-3 text-sm font-medium text-navy hover:border-gold"
          >
            Contact Us
          </Link>
        </div>
      </section>
    );
  }

  const relatedServices = LEGAL_SERVICES.filter((item) => service.relatedSlugs.includes(item.slug));

  return (
    <>
      <SeoHead
        title={service.seo.title}
        description={service.seo.description}
        path={`/services/${service.slug}`}
        keywords={service.seo.keywords}
      />

      {/* Hero Band */}
      <section className="bg-navy text-white py-14 sm:py-20 border-b border-gold/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-white/70">
            <Link to="/" className="hover:text-gold transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-gold/60" aria-hidden="true" />
            <Link to="/services" className="hover:text-gold transition-colors">
              Our Services
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-gold/60" aria-hidden="true" />
            <span className="text-gold-light font-medium">{service.title}</span>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-3xl space-y-4">
              <div className="inline-flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-sm border border-gold/50 bg-navy-light text-gold">
                  <ServiceIcon name={service.iconName} className="h-6 w-6" aria-hidden="true" />
                </span>
                <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
                  Practice Area Overview
                </span>
              </div>

              <h1 className="font-display text-3xl sm:text-5xl font-semibold text-white">
                {service.title}
              </h1>

              <p className="text-base sm:text-lg text-white/80 leading-relaxed">
                {service.heroSummary}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
              <Link
                to={`/contact-us?service=${encodeURIComponent(service.categoryValue)}`}
                className="inline-flex items-center justify-center gap-2 rounded-sm bg-gold px-6 py-3.5 text-sm font-semibold text-navy hover:bg-gold-light transition-colors"
              >
                <PhoneCall className="h-4 w-4" aria-hidden="true" />
                <span>Request Consultation</span>
              </Link>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-sm border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-medium text-white hover:border-gold transition-colors"
              >
                <MessageCircle className="h-4 w-4 text-gold" aria-hidden="true" />
                <span>WhatsApp Inquiry</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left Detail Column */}
            <div className="lg:col-span-8 space-y-12">
              <div className="space-y-4">
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-navy">
                  Scope of Legal Assistance
                </h2>
                {service.overview.map((paragraph, index) => (
                  <p key={index} className="text-base text-slate-600 leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </div>

              {/* Sub-Services List */}
              <div>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-navy mb-6">
                  Matters Addressed Under {service.title}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {service.subServices.map((sub) => (
                    <div
                      key={sub.name}
                      className="rounded-sm border border-border-subtle bg-surface p-6"
                    >
                      <h3 className="font-display text-lg font-semibold text-navy flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-gold shrink-0" aria-hidden="true" />
                        {sub.name}
                      </h3>
                      <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                        {sub.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Preparation Guidance */}
              <div className="rounded-sm border border-gold/40 bg-gold-tint/50 p-7">
                <h2 className="font-display text-2xl font-semibold text-navy mb-4">
                  Preparing for Your Consultation
                </h2>
                <ul className="space-y-3">
                  {service.consultationGuidance.map((tip) => (
                    <li key={tip} className="flex items-start gap-3 text-sm text-slate-700">
                      <CheckCircle2
                        className="h-4 w-4 text-gold shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Sidebar */}
            <aside className="lg:col-span-4 space-y-6">
              {/* Consultation CTA Card */}
              <div className="rounded-sm border border-gold/40 bg-navy p-7 text-white shadow-editorial">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
                  Consultation Desk
                </p>
                <h2 className="mt-2 font-display text-2xl font-semibold text-white">
                  Discuss Your {service.shortTitle} Matter
                </h2>
                <p className="mt-3 text-sm text-white/80 leading-relaxed">
                  Submit a brief outline of your matter to schedule a consultation across Punjab, Haryana, or Chandigarh.
                </p>

                <div className="mt-6 space-y-3">
                  <Link
                    to={`/contact-us?service=${encodeURIComponent(service.categoryValue)}`}
                    className="flex w-full items-center justify-center gap-2 rounded-sm bg-gold px-5 py-3 text-sm font-semibold text-navy hover:bg-gold-light transition-colors"
                  >
                    <PhoneCall className="h-4 w-4" aria-hidden="true" />
                    <span>Request Consultation</span>
                  </Link>
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-sm border border-white/25 bg-white/5 px-5 py-3 text-sm font-medium text-white hover:border-gold transition-colors"
                  >
                    <MessageCircle className="h-4 w-4 text-gold" aria-hidden="true" />
                    <span>Chat on WhatsApp</span>
                  </a>
                </div>
              </div>

              {/* Regional Coverage Mini Box */}
              <div className="rounded-sm border border-border-subtle bg-surface p-6 space-y-3">
                <h3 className="font-display text-lg font-semibold text-navy">
                  Regional Coverage
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Consultation and representation coordination available for clients in{' '}
                  <strong>Chandigarh</strong> (including Punjab &amp; Haryana High Court),{' '}
                  <strong>Punjab</strong> (Mohali, Ludhiana, Amritsar, Jalandhar, Patiala, Bathinda), and{' '}
                  <strong>Haryana</strong> (Panchkula, Gurugram, Faridabad, Ambala, Karnal, Hisar).
                </p>
              </div>

              {/* Related Practice Areas */}
              <div className="rounded-sm border border-border-subtle bg-white p-6 space-y-4">
                <h3 className="font-display text-lg font-semibold text-navy">
                  Related Practice Areas
                </h3>
                <ul className="space-y-2.5">
                  {relatedServices.map((rel) => (
                    <li key={rel.slug}>
                      <Link
                        to={`/services/${rel.slug}`}
                        className="flex items-center justify-between rounded-sm border border-border-subtle px-4 py-3 text-sm font-medium text-navy hover:border-gold hover:bg-surface transition-colors"
                      >
                        <span>{rel.title}</span>
                        <ArrowRight className="h-4 w-4 text-gold" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/services"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-navy hover:text-gold pt-1"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>All Practice Areas</span>
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
