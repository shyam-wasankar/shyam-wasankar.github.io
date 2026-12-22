import { motion } from 'framer-motion';
import { GraduationCap, CalendarDays, Award } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import { education } from '../data/education';
import { fadeUp, viewport } from '../components/motion';

export default function EducationSection() {
  return (
    <section id="education" aria-labelledby="education-title" className="section">
      <div className="page-x">
        <SectionHeader id="education-title" number="07" eyebrow="Education" title="Academic" italic="Background" />
        {education.map((e) => (
          <motion.article key={e.degree} variants={fadeUp} initial="hidden" whileInView="show" viewport={viewport}
            className="relative grid overflow-hidden rounded-[28px] border border-line bg-card md:grid-cols-[1.5fr_1fr]">
            <div className="relative p-8 sm:p-12">
              <span className="grid h-14 w-14 place-items-center rounded-full bg-mist text-forest"><GraduationCap size={24} strokeWidth={1.5} /></span>
              <p className="mt-8 mono-label">{e.university}</p>
              <h3 className="mt-3 font-serif text-[2.1rem] leading-[1.1] text-ink sm:text-[2.6rem]">
                {e.degree} – <em className="text-forest">{e.field}</em>
              </h3>
              <p className="mt-6 inline-flex items-center gap-2 text-[15px] text-mute"><CalendarDays size={16} strokeWidth={1.5} className="text-sage" /> {e.period}</p>
            </div>
            <div className="relative flex flex-col justify-center overflow-hidden bg-stone p-8 sm:p-12">
              <div aria-hidden="true" className="absolute -right-20 -top-20 h-64 w-64 rounded-full border border-line" />
              <div aria-hidden="true" className="absolute -bottom-24 -right-6 h-64 w-64 rounded-full bg-mist" />
              <p className="relative inline-flex items-center gap-2 mono-label"><Award size={14} strokeWidth={1.5} className="text-sage" /> Academic score</p>
              <p className="relative mt-3 font-serif text-[4.2rem] leading-none text-forest sm:text-[5rem]">{e.score}</p>
              <p className="relative mt-3 text-[14px] text-mute">{e.cgpa && `CGPA ${e.cgpa} · `}Bachelor of Engineering, {e.period.split('–').pop().trim()}</p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
