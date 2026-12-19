import { motion } from 'framer-motion';
import SectionHeader from '../components/SectionHeader';
import Icon from '../components/Icon';
import { about, profile } from '../data/profile';
import { fadeUp, stagger, viewport } from '../components/motion';

export default function AboutSection() {
  const [lead, ...rest] = about.heading.split(' for ');
  return (
    <section id="about" aria-labelledby="about-title" className="section">
      <div className="page-x grid gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
        <div>
          <SectionHeader id="about-title" number="01" eyebrow="About me" title={`${lead} for`} italic={rest.join(' for ')} className="!mb-10" />
          <motion.div variants={stagger(0.1)} initial="hidden" whileInView="show" viewport={viewport} className="space-y-5">
            {about.paragraphs.map((p, i) => (
              <motion.p key={i} variants={fadeUp} className={i === 0 ? 'text-[1.2rem] leading-relaxed text-ink sm:text-[1.3rem]' : 'text-[16px] leading-[1.8] text-mute sm:text-[17px]'}>{p}</motion.p>
            ))}
          </motion.div>
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={viewport} className="mt-10 flex items-center gap-4">
            <span className="grid h-14 w-14 place-items-center rounded-full bg-forest font-serif text-xl text-ivory">SW</span>
            <div>
              <p className="font-serif text-xl text-ink">{profile.name}</p>
              <p className="text-[13.5px] text-mute">{profile.location}</p>
            </div>
          </motion.div>
        </div>

        <motion.aside variants={stagger(0.08)} initial="hidden" whileInView="show" viewport={viewport} aria-label="Professional focus" className="self-end rounded-[28px] border border-line bg-card p-7 sm:p-9">
          <motion.p variants={fadeUp} className="mono-label">Professional focus</motion.p>
          <ul className="mt-4">
            {about.focus.map((f, i) => (
              <motion.li key={f.title} variants={fadeUp} className="group flex gap-5 border-b border-line py-5 last:border-b-0 last:pb-0">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-line text-forest transition group-hover:border-forest group-hover:bg-forest group-hover:text-ivory">
                  <Icon name={f.icon} size={19} />
                </span>
                <div>
                  <h3 className="font-serif text-[1.35rem] leading-tight text-ink"><span className="mr-2 font-mono text-[11px] text-sage-ink">0{i + 1}</span>{f.title}</h3>
                  <p className="mt-1.5 text-[14.5px] leading-relaxed text-mute">{f.text}</p>
                </div>
              </motion.li>
            ))}
          </ul>
        </motion.aside>
      </div>
    </section>
  );
}
