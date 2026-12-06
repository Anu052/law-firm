import { Link } from 'react-router-dom';
import { SeoHead } from '../components/SeoHead';

export function NotFoundPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-24 text-center space-y-5">
      <SeoHead
        title="Page Not Found | XTREME LAW"
        description="The requested page could not be found on XTREME LAW."
        path="/404"
      />
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">404 Error</p>
      <h1 className="font-display text-4xl font-semibold text-navy">Page Not Found</h1>
      <p className="text-base text-slate-600">
        The page you requested may have moved or does not exist. Return to our homepage or explore our practice areas.
      </p>
      <div className="flex flex-wrap justify-center gap-4 pt-3">
        <Link
          to="/"
          className="rounded-sm bg-navy px-6 py-3 text-sm font-medium text-white hover:bg-navy-light"
        >
          Back to Home
        </Link>
        <Link
          to="/services"
          className="rounded-sm border border-border-subtle px-6 py-3 text-sm font-medium text-navy hover:border-gold"
        >
          Our Services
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
