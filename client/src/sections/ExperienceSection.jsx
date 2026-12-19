import { motion } from 'framer-motion';
import { Building2, CalendarDays, MapPin, Globe } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import Icon from '../components/Icon';
import { experience } from '../data/experience';
import { fadeUp, stagger, viewport } from '../components/motion';

export default function ExperienceSection() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="section bg-stone/60">
      <div className="page-x">
        <SectionHeader id="experience-title" number="02" eyebrow="Career" title="Professional" italic="Experience" />

        {experience.map((job) => (
          <article key={job.company} className="relative grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            {/* Role summary (sticky on desktop) */}
            <div className="lg:sticky lg:top-28 lg:self-start">
              <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={viewport} className="rounded-[28px] bg-forest p-7 text-ivory sm:p-9">
                {job.current && (
                  <span className="inline-flex items-center gap-2 rounded-full border border-ivory/25 px-3 py-1 font-mono text-[10.5px] uppercase tracking-[0.14em] text-ivory/80">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#C9D3C6]" /> Current role
                  </span>
                )}
                <h3 className="mt-6 font-serif text-[2rem] leading-[1.1] sm:text-[2.3rem]">{job.role}</h3>
                <dl className="mt-7 space-y-3.5 text-[14.5px] text-ivory/80">
                  <div className="flex gap-3"><dt className="sr-only">Company</dt><Building2 size={17} strokeWidth={1.5} className="mt-0.5 shrink-0 text-[#C9D3C6]" /><dd>{job.company}</dd></div>
                  <div className="flex gap-3"><dt className="sr-only">Period</dt><CalendarDays size={17} strokeWidth={1.5} className="mt-0.5 shrink-0 text-[#C9D3C6]" /><dd>{job.period}</dd></div>
                  <div className="flex gap-3"><dt className="sr-only">Client</dt><Globe size={17} strokeWidth={1.5} className="mt-0.5 shrink-0 text-[#C9D3C6]" /><dd>{job.client}</dd></div>
                  <div className="flex gap-3"><dt className="sr-only">Location</dt><MapPin size={17} strokeWidth={1.5} className="mt-0.5 shrink-0 text-[#C9D3C6]" /><dd>{job.location}</dd></div>
                </dl>
                <div className="mt-8 border-t border-ivory/15 pt-6">
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-ivory/50">Tools in daily use</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {job.tools.map((t) => <span key={t} className="rounded-full border border-ivory/20 px-3 py-1 text-[12.5px] text-ivory/85">{t}</span>)}
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Responsibilities timeline */}
            <motion.ol variants={stagger(0.07)} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.05 }} className="relative">
              <span aria-hidden="true" className="absolute bottom-6 left-[21px] top-6 w-px bg-line" />
              {job.responsibilities.map((r, i) => (
                <motion.li key={r.title} variants={fadeUp} className="relative pb-5 pl-16 last:pb-0">
                  <span className="absolute left-0 top-5 grid h-11 w-11 place-items-center rounded-full border border-line bg-ivory text-forest">
                    <Icon name={r.icon} size={18} />
                  </span>
                  <div className="card card-hover p-6">
                    <div className="flex items-baseline justify-between gap-4">
                      <h4 className="font-serif text-[1.45rem] leading-tight text-ink">{r.title}</h4>
                      <span className="font-mono text-[11px] text-sage-ink">{String(i + 1).padStart(2, '0')}</span>
                    </div>
                    <ul className="mt-3 space-y-1.5">
                      {r.points.map((p) => (
                        <li key={p} className="flex gap-3 text-[15px] leading-relaxed text-mute">
                          <span aria-hidden="true" className="mt-[11px] h-px w-3 shrink-0 bg-sage" />{p}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.li>
              ))}
            </motion.ol>
          </article>
        ))}
      </div>
    </section>
  );
}
