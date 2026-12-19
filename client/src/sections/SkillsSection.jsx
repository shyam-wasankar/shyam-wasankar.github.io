import { motion } from 'framer-motion';
import SectionHeader from '../components/SectionHeader';
import Icon from '../components/Icon';
import { skills } from '../data/skills';
import { fadeUp, stagger, viewport } from '../components/motion';

export default function SkillsSection() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="section">
      <div className="page-x">
        <div className="grid items-end gap-6 lg:grid-cols-[1fr_auto]">
          <SectionHeader id="skills-title" number="03" eyebrow="Skills" title="Technical" italic="Expertise"
            intro="The tools and concepts I work with in production support — and keep deepening on the path to SRE & DevOps." />
          <p className="mb-12 hidden max-w-[220px] text-right text-[13px] leading-relaxed text-mute sm:mb-16 lg:block">
            No proficiency bars or percentages — just what I use and study.
          </p>
        </div>

        <motion.ul variants={stagger(0.07)} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.05 }}
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((s, i) => (
            <motion.li key={s.title} variants={fadeUp}
              className={`card card-hover group flex flex-col p-7 ${i === 0 ? 'lg:row-span-1' : ''} ${i === skills.length - 1 ? 'sm:col-span-2 lg:col-span-1' : ''}`}>
              <div className="flex items-start justify-between">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-mist text-forest transition group-hover:bg-forest group-hover:text-ivory">
                  <Icon name={s.icon} size={21} />
                </span>
                <span className="font-mono text-[11px] text-sage-ink">{String(i + 1).padStart(2, '0')}</span>
              </div>
              <h3 className="mt-6 font-serif text-[1.55rem] leading-tight text-ink">{s.title}</h3>
              <p className="mt-2 text-[14.5px] leading-relaxed text-mute">{s.text}</p>
              <ul className="mt-6 flex flex-wrap gap-2 border-t border-line pt-5" aria-label={`${s.title} skills`}>
                {s.items.map((it) => <li key={it} className="tag">{it}</li>)}
              </ul>
            </motion.li>
          ))}
          {/* closing editorial card */}
          <motion.li variants={fadeUp} className="relative hidden overflow-hidden rounded-[22px] bg-forest p-7 text-ivory lg:col-span-2 lg:flex lg:flex-col lg:justify-between">
            <div aria-hidden="true" className="absolute -right-16 -top-16 h-56 w-56 rounded-full border border-ivory/10" />
            <div aria-hidden="true" className="absolute -right-4 -top-4 h-56 w-56 rounded-full border border-ivory/10" />
            <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-ivory/60">Currently deepening</p>
            <p className="mt-6 max-w-lg font-serif text-[1.9rem] leading-snug">
              Docker, Kubernetes and AWS — <em className="text-[#C9D3C6]">moving from production support toward SRE &amp; DevOps.</em>
            </p>
            <a href="#roadmap" className="mt-6 inline-flex w-fit items-center gap-2 rounded-full border border-ivory/25 px-5 py-2.5 text-[14px] transition hover:bg-ivory hover:text-forest">See my learning roadmap →</a>
          </motion.li>
        </motion.ul>
      </div>
    </section>
  );
}
