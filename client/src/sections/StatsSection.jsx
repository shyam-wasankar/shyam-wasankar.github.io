import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import Icon from '../components/Icon';
import useCountUp from '../hooks/useCountUp';
import { highlights, experienceYears } from '../data/profile';
import { fadeUp, stagger, viewport } from '../components/motion';

function Stat({ item, start }) {
  const target = item.value === 'auto' ? experienceYears() : item.value ?? 0;
  const decimals = item.decimals ?? (target % 1 ? 1 : 0);
  const n = useCountUp(target, { start, decimals, duration: 1.8 });
  return (
    <motion.li variants={fadeUp} className="flex flex-col gap-4 px-2 py-8 sm:px-8 lg:py-2">
      <Icon name={item.icon} size={22} className="text-sage" />
      <p className="font-serif text-[2.9rem] leading-none text-ink tabular-nums sm:text-[3.4rem]" suppressHydrationWarning>
        {item.text ?? n}<span className="text-sage">{item.suffix}</span>
      </p>
      <p className="text-[14px] font-medium uppercase tracking-[0.12em] text-mute">{item.label}</p>
    </motion.li>
  );
}

/** Self-reported resume figures (not live metrics). Edit in data/profile.js → highlights. */
export default function StatsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  return (
    <section aria-label="Professional highlights" className="bg-stone">
      <div className="page-x py-10 sm:py-14">
        <motion.ul ref={ref} variants={stagger(0.1)} initial="hidden" whileInView="show" viewport={viewport}
          className="grid grid-cols-2 divide-line lg:grid-cols-4 lg:divide-x [&>li:nth-child(-n+2)]:border-b [&>li:nth-child(-n+2)]:border-line lg:[&>li:nth-child(-n+2)]:border-b-0 [&>li:nth-child(odd)]:border-r [&>li:nth-child(odd)]:border-line lg:[&>li:nth-child(odd)]:border-r-0">
          {highlights.map((h) => <Stat key={h.label} item={h} start={inView} />)}
        </motion.ul>
      </div>
    </section>
  );
}
