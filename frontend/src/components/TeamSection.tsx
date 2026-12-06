import { Link } from 'react-router-dom';
import { GraduationCap, MapPin, PhoneCall, Scale } from 'lucide-react';
import { motion } from 'framer-motion';
import { TEAM_MEMBERS } from '../data/team';

interface TeamSectionProps {
  compact?: boolean;
}

export function TeamSection({ compact = false }: TeamSectionProps) {
  return (
    <section
      id="legal-team"
      className={`${compact ? 'bg-surface border-y border-border-subtle' : 'bg-white'} py-20 lg:py-24`}
      aria-labelledby="team-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="editorial-eyebrow">Counsel &amp; Practice Team</p>
            <h2
              id="team-heading"
              className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-navy"
            >
              Advocates Leading Your Consultation
            </h2>
            <p className="mt-3 text-[15px] sm:text-base text-slate-600 leading-relaxed">
              Disciplined legal counsel committed to thorough preparation, plain-language clarity, and ethical representation across Punjab, Haryana, and Chandigarh.
            </p>
          </div>
          {compact && (
            <Link
              to="/about-us"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-navy hover:text-gold transition-colors shrink-0 border-b border-gold/50 pb-1"
            >
              <span>Practice Philosophy &amp; Profiles</span>
              <span aria-hidden="true">→</span>
            </Link>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {TEAM_MEMBERS.map((member, idx) => (
            <motion.article
              key={member.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
              className="group flex flex-col justify-between rounded-sm border border-border-subtle bg-white shadow-card overflow-hidden transition-all duration-300 hover:-translate-y-0.5 hover:border-gold/70 hover:shadow-editorial"
            >
              <div>
                {!compact ? (
                  /* Full White Studio Portrait Frame for About Us Page */
                  <div className="bg-white border-b-2 border-gold">
                    <div className="relative h-80 w-full overflow-hidden bg-white px-4 pt-5 flex items-end justify-center">
                      <img
                        src={member.image}
                        alt={`Adv. ${member.name} (${member.qualification})`}
                        loading="lazy"
                        className="h-full w-full object-contain object-bottom transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                      <span className="absolute top-4 right-4 z-20 inline-flex items-center gap-1.5 rounded-sm border border-gold/60 bg-navy/95 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-gold-light shadow-sm">
                        <GraduationCap className="h-3 w-3 text-gold" aria-hidden="true" />
                        {member.qualification}
                      </span>
                    </div>

                    <div className="bg-navy px-7 py-5 text-white border-t border-gold/40">
                      <h3 className="font-display text-2xl font-semibold text-white leading-snug">
                        Adv. {member.name}
                      </h3>
                      <p className="mt-1 text-xs font-medium tracking-wide text-gold-light/95">
                        {member.designation}
                      </p>
                    </div>
                  </div>
                ) : (
                  /* Compact Navy Header with Crisp White-Background Portrait Thumbnail for Home Page */
                  <div className="relative bg-navy px-7 pt-7 pb-6 text-white border-b-2 border-gold">
                    <div className="pointer-events-none absolute inset-0 bg-navy-grid opacity-35" aria-hidden="true" />
                    <div className="relative z-10 flex items-center justify-between gap-4">
                      <div className="h-16 w-16 shrink-0 overflow-hidden rounded-sm border border-gold/80 bg-white shadow-sm">
                        <img
                          src={member.image}
                          alt={`Adv. ${member.name}`}
                          loading="lazy"
                          className="h-full w-full object-cover object-top"
                        />
                      </div>
                      <span className="inline-flex items-center gap-1.5 rounded-sm border border-gold/35 bg-white/5 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-gold-light">
                        <GraduationCap className="h-3 w-3 text-gold" aria-hidden="true" />
                        {member.qualification}
                      </span>
                    </div>

                    <div className="relative z-10 mt-5">
                      <h3 className="font-display text-2xl font-semibold text-white leading-snug">
                        Adv. {member.name}
                      </h3>
                      <p className="mt-1.5 text-xs font-medium tracking-wide text-gold-light/95">
                        {member.designation}
                      </p>
                    </div>
                  </div>
                )}

                {/* Body */}
                <div className="p-7 space-y-5">
                  <p className="text-sm text-slate-600 leading-[1.7]">{member.bio}</p>

                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400 mb-2.5">
                      Areas of Practice Focus
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {member.focusAreas.map((area) => (
                        <span
                          key={area}
                          className="rounded-sm border border-border-subtle bg-surface px-2.5 py-1 text-xs font-medium text-navy"
                        >
                          {area}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2 border-t border-border-subtle pt-4 text-xs text-slate-600">
                    <div className="flex items-start gap-2">
                      <GraduationCap className="h-3.5 w-3.5 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                      <span>
                        <strong className="font-semibold text-navy">Education:</strong>{' '}
                        {member.qualification}
                      </span>
                    </div>
                    <div className="flex items-start gap-2">
                      <MapPin className="h-3.5 w-3.5 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                      <span>
                        <strong className="font-semibold text-navy">Primary Courts:</strong>{' '}
                        {member.jurisdictionFocus}
                      </span>
                    </div>
                    {!compact && member.barCouncilRegistration && (
                      <div className="flex items-start gap-2">
                        <Scale className="h-3.5 w-3.5 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                        <span>
                          <strong className="font-semibold text-navy">Bar Enrolment:</strong>{' '}
                          {member.barCouncilRegistration}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="border-t border-border-subtle bg-surface/70 px-7 py-4 flex items-center justify-between">
                <Link
                  to={`/contact-us?service=${encodeURIComponent(member.defaultServiceCategory)}`}
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-navy hover:text-gold transition-colors"
                >
                  <PhoneCall className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                  <span>Schedule Consultation</span>
                </Link>
                <span className="font-display text-xs font-medium text-slate-400">0{idx + 1}</span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
