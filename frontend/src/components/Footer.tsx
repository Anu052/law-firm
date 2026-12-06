import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import { LEGAL_SERVICES } from '../data/services';
import { firmConfig } from '../config/firmConfig';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy text-white border-t border-gold/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Summary */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-block">
              <BrandLogo variant="light" showTagline={true} size="md" />
            </Link>
            <p className="text-sm font-medium text-gold-light">{firmConfig.tagline}</p>
            <p className="text-sm text-white/75 leading-relaxed">
              Providing structured legal consultation, documentation, and representation support across Punjab, Haryana, and Chandigarh, including matters before the Punjab and Haryana High Court.
            </p>
            <div className="space-y-2 pt-2 text-sm text-white/80">
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                <span>{firmConfig.officeAddress}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-gold shrink-0" aria-hidden="true" />
                <a href={`mailto:${firmConfig.email}`} className="hover:text-gold transition-colors">
                  {firmConfig.email}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-gold shrink-0" aria-hidden="true" />
                <span>{firmConfig.phone}</span>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li>
                <Link to="/" className="hover:text-gold transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about-us" className="hover:text-gold transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-gold transition-colors">
                  Our Services
                </Link>
              </li>
              <li>
                <Link to="/contact-us" className="hover:text-gold transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="hover:text-gold transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/disclaimer" className="hover:text-gold transition-colors">
                  Disclaimer
                </Link>
              </li>
            </ul>
          </div>

          {/* Practice Areas */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Practice Areas
            </h3>
            <ul className="space-y-2 text-sm text-white/80">
              {LEGAL_SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="hover:text-gold transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Regional Coverage */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Regional Coverage
            </h3>
            <div className="space-y-3 text-xs text-white/75 leading-relaxed">
              <div>
                <p className="font-semibold text-white">Chandigarh</p>
                <p>Chandigarh · Punjab and Haryana High Court</p>
              </div>
              <div>
                <p className="font-semibold text-white">Punjab</p>
                <p>Ludhiana · Amritsar · Jalandhar · Patiala · Mohali · Bathinda</p>
              </div>
              <div>
                <p className="font-semibold text-white">Haryana</p>
                <p>Gurugram · Faridabad · Panchkula · Ambala · Karnal · Hisar</p>
              </div>
              <p className="pt-1 text-[11px] text-white/60 italic">
                Coverage reflects consultation and court representation jurisdictions; it does not imply physical branch offices in every listed city.
              </p>
            </div>
          </div>
        </div>

        {/* Bar Council Compliance & Copyright */}
        <div className="mt-12 border-t border-white/10 pt-8 space-y-3">
          <p className="text-xs text-white/65 leading-relaxed">
            <strong className="text-gold-light font-medium">Professional Conduct Notice:</strong> In compliance with the rules of the Bar Council of India, this website provides factual information solely for informational purposes and does not constitute advertisement, personal communication, solicitation, or inducement of any sort. Visiting this site or submitting an inquiry does not create an advocate-client relationship.
          </p>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-white/60">
            <p>© {currentYear} XTREME LAW (xtreme-law.com). All rights reserved.</p>
            <div className="flex items-center gap-4">
              <Link to="/privacy-policy" className="hover:text-gold transition-colors">
                Privacy Policy
              </Link>
              <Link to="/disclaimer" className="hover:text-gold transition-colors">
                Legal Disclaimer
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
