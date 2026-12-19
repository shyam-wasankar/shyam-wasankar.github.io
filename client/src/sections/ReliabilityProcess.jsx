import { motion } from 'framer-motion';
import SectionHeader from '../components/SectionHeader';
import Icon from '../components/Icon';
import { reliabilityProcess } from '../data/process';
import { EASE, fadeUp, stagger, viewport } from '../components/motion';

export default function ReliabilityProcess() {
  return (
    <section id="reliability" aria-labelledby="process-title" className="section overflow-hidden bg-stone/60">
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-24 h-[420px] w-[420px] rounded-full border border-line" />
      <div className="page-x relative">
        <SectionHeader id="process-title" number="04" eyebrow="SRE & DevOps focus" title="Where Application Support Meets" italic="Reliability Engineering"
          intro="The same five-stage loop runs through my day-to-day support work and the SRE / DevOps practices I'm growing into." />

        {/* connected process */}
        <div className="relative">
          <motion.span aria-hidden="true" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true, amount: 0.4 }} transition={{ duration: 1.4, ease: EASE }}
            className="absolute left-[10%] right-[10%] top-[34px] hidden h-px origin-left bg-forest/40 lg:block" />
          <motion.ol variants={stagger(0.12)} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.15 }}
            className="relative grid gap-5 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
            {reliabilityProcess.map((p, i) => (
              <motion.li key={p.title} variants={fadeUp} className="relative flex flex-col">
                <div className="flex items-center gap-4 lg:flex-col lg:items-center">
                  <span className={`relative z-10 grid h-[68px] w-[68px] shrink-0 place-items-center rounded-full border ${i === 4 ? 'border-forest bg-forest text-ivory' : 'border-line bg-ivory text-forest'}`}>
                    <Icon name={p.icon} size={24} />
                  </span>
                  <div className="lg:mt-4 lg:text-center">
                    <p className="font-mono text-[11px] text-sage-ink">{p.step}</p>
                    <h3 className="font-serif text-[1.7rem] leading-tight text-ink">{p.title}</h3>
                  </div>
                </div>
                <p className="mt-3 text-[14.5px] leading-relaxed text-mute lg:text-center">{p.text}</p>
                <div className="mt-5 flex-1 rounded-2xl border border-line bg-card p-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-mute">In my role today</p>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-ink">{p.today}</p>
                  <div className="my-3 h-px bg-line" />
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-sage-ink">Growing toward</p>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-mute">{p.next}</p>
                </div>
              </motion.li>
            ))}
          </motion.ol>
        </div>
        <p className="mt-8 text-[13px] text-mute">“Growing toward” describes learning direction, not completed engineering projects.</p>
      </div>
    </section>
  );
}
