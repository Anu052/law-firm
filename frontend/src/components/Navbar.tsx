import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ChevronDown, Menu, PhoneCall, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { LEGAL_SERVICES } from '../data/services';
import { firmConfig } from '../config/firmConfig';
import { BrandLogo } from './BrandLogo';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `relative py-2 text-[13px] font-medium uppercase tracking-[0.12em] transition-colors ${
      isActive
        ? 'text-gold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-gold'
        : 'text-navy hover:text-gold'
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-border-subtle bg-white/95 backdrop-blur-md">
      {/* Subtle Top Utility Strip */}
      <div className="bg-navy text-white/90 text-xs">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 py-2">
          <p className="truncate font-normal tracking-wide">
            Serving <span className="text-gold font-medium">Punjab, Haryana &amp; Chandigarh</span> · Legal Consultation &amp; Documentation
          </p>
          <div className="hidden md:flex items-center gap-5">
            <a
              href={`mailto:${firmConfig.email}`}
              className="hover:text-gold transition-colors"
            >
              {firmConfig.email}
            </a>
            <span className="text-white/25">|</span>
            <Link to="/disclaimer" className="hover:text-gold transition-colors">
              BCI Compliance Notice
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 h-20">
        {/* Brand Logo */}
        <Link to="/" className="group focus:outline-none transition-opacity hover:opacity-95">
          <BrandLogo variant="dark" showTagline={true} size="md" />
        </Link>

        {/* Desktop Links */}
        <nav className="hidden lg:flex items-center gap-8" aria-label="Primary Navigation">
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>
          <NavLink to="/about-us" className={navLinkClass}>
            About Us
          </NavLink>

          {/* Services Mega Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setServicesDropdownOpen(true)}
            onMouseLeave={() => setServicesDropdownOpen(false)}
          >
            <NavLink
              to="/services"
              className={({ isActive }) =>
                `relative inline-flex items-center gap-1 py-2 text-[13px] font-medium uppercase tracking-[0.12em] transition-colors ${
                  isActive
                    ? 'text-gold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-gold'
                    : 'text-navy hover:text-gold'
                }`
              }
              onClick={() => setServicesDropdownOpen(false)}
            >
              Our Services
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  servicesDropdownOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </NavLink>

            <AnimatePresence>
              {servicesDropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.16 }}
                  className="absolute left-1/2 -translate-x-1/2 top-full w-[580px] rounded-sm border border-border-subtle bg-white p-5 shadow-editorial"
                >
                  <div className="mb-3 flex items-center justify-between border-b border-border-subtle pb-2">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                      Practice Areas
                    </span>
                    <Link
                      to="/services"
                      onClick={() => setServicesDropdownOpen(false)}
                      className="text-xs font-semibold text-gold hover:text-gold-hover"
                    >
                      View All 9 Practice Areas →
                    </Link>
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {LEGAL_SERVICES.map((service) => (
                      <Link
                        key={service.slug}
                        to={`/services/${service.slug}`}
                        onClick={() => setServicesDropdownOpen(false)}
                        className="rounded-sm px-3 py-2 text-sm text-navy hover:bg-surface hover:text-gold transition-colors"
                      >
                        <span className="font-medium block">{service.title}</span>
                      </Link>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <NavLink to="/contact-us" className={navLinkClass}>
            Contact Us
          </NavLink>
        </nav>

        {/* Desktop Primary CTA */}
        <div className="hidden lg:flex items-center gap-3">
          <Link
            to="/contact-us"
            className="inline-flex items-center gap-2 rounded-sm bg-navy px-5 py-2.5 text-sm font-medium text-white transition-all hover:bg-navy-light border border-navy hover:border-gold/50 shadow-sm"
          >
            <PhoneCall className="h-4 w-4 text-gold" aria-hidden="true" />
            Request a Consultation
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="lg:hidden inline-flex items-center justify-center rounded-sm border border-border-subtle p-2 text-navy hover:bg-surface"
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden overflow-hidden border-t border-border-subtle bg-white"
          >
            <nav className="mx-auto max-w-7xl px-4 py-5 space-y-3" aria-label="Mobile Navigation">
              <Link
                to="/"
                onClick={() => setMobileOpen(false)}
                className="block py-2 text-base font-medium text-navy border-b border-border-subtle/60"
              >
                Home
              </Link>
              <Link
                to="/about-us"
                onClick={() => setMobileOpen(false)}
                className="block py-2 text-base font-medium text-navy border-b border-border-subtle/60"
              >
                About Us
              </Link>
              <div className="py-2 border-b border-border-subtle/60">
                <Link
                  to="/services"
                  onClick={() => setMobileOpen(false)}
                  className="block text-base font-medium text-navy mb-2"
                >
                  Our Services
                </Link>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pl-3">
                  {LEGAL_SERVICES.map((service) => (
                    <Link
                      key={service.slug}
                      to={`/services/${service.slug}`}
                      onClick={() => setMobileOpen(false)}
                      className="py-1 text-sm text-slate-600 hover:text-gold"
                    >
                      {service.title}
                    </Link>
                  ))}
                </div>
              </div>
              <Link
                to="/contact-us"
                onClick={() => setMobileOpen(false)}
                className="block py-2 text-base font-medium text-navy border-b border-border-subtle/60"
              >
                Contact Us
              </Link>
              <div className="pt-2">
                <Link
                  to="/contact-us"
                  onClick={() => setMobileOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-sm bg-navy px-5 py-3 text-sm font-medium text-white"
                >
                  <PhoneCall className="h-4 w-4 text-gold" aria-hidden="true" />
                  Request a Consultation
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
