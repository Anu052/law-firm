import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import type { LegalService } from '../data/services';
import { ServiceIcon } from './ServiceIcon';

interface ServiceCardProps {
  service: LegalService;
  index?: number;
}

export function ServiceCard({ service, index = 0 }: ServiceCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.24) }}
      className="group relative flex flex-col justify-between rounded-sm border border-border-subtle border-t-2 border-t-navy/15 bg-white p-7 transition-all duration-300 hover:-translate-y-0.5 hover:border-border-subtle hover:border-t-gold hover:shadow-editorial"
    >
      <div>
        <div className="mb-5 flex items-center justify-between">
          <span className="flex h-12 w-12 items-center justify-center rounded-sm bg-surface text-navy border border-border-subtle transition-colors duration-300 group-hover:bg-navy group-hover:text-gold group-hover:border-navy">
            <ServiceIcon name={service.iconName} className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="font-display text-sm font-medium tracking-wider text-slate-400 group-hover:text-gold transition-colors">
            0{index + 1}
          </span>
        </div>

        <h3 className="font-display text-[1.35rem] font-semibold text-navy group-hover:text-navy-light transition-colors">
          <Link to={`/services/${service.slug}`} className="focus:outline-none">
            {service.title}
          </Link>
        </h3>

        <p className="mt-2.5 text-sm text-slate-600 leading-[1.68]">{service.tagline}</p>

        <ul className="mt-5 space-y-1.5 border-t border-border-subtle pt-4">
          {service.subServices.map((item) => (
            <li key={item.name} className="flex items-center gap-2 text-xs font-medium text-navy/85">
              <span className="h-1 w-1 rounded-full bg-gold shrink-0" aria-hidden="true" />
              <span>{item.name}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 pt-2">
        <Link
          to={`/services/${service.slug}`}
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-navy transition-colors group-hover:text-gold"
        >
          <span>View Practice Details</span>
          <ArrowRight
            className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </Link>
      </div>
    </motion.article>
  );
}
