import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { FaGithub } from 'react-icons/fa6';
import SectionHeader from '../components/SectionHeader';
import StatusLabel from '../components/StatusLabel';
import { projects } from '../data/projects';
import { fadeUp, stagger } from '../components/motion';

/* Restrained line illustrations (sage on mist) */
const S = { stroke: '#35463E', strokeWidth: 1.4, fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round' };
const illustrations = {
  docker: (
    <svg viewBox="0 0 320 160" className="h-full w-full" aria-hidden="true">
      {[0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => (r === 0 && c > 1) ? null : (
        <rect key={`${r}${c}`} x={92 + c * 30} y={44 + r * 24} width="26" height="20" rx="3" {...S} fill={r === 1 && c === 2 ? '#748579' : 'none'} fillOpacity=".25" />
      )))}
      <path d="M60 116 H246 C246 136 220 146 170 146 H96 C74 146 60 134 60 116 Z" {...S} />
      <path d="M246 116 C258 112 264 102 262 92" {...S} />
      <path d="M30 152 H290" {...S} strokeOpacity=".3" />
    </svg>
  ),
  k8s: (
    <svg viewBox="0 0 320 160" className="h-full w-full" aria-hidden="true">
      <circle cx="160" cy="80" r="26" {...S} />
      <circle cx="160" cy="80" r="6" fill="#35463E" />
      {[0, 72, 144, 216, 288].map((a) => {
        const r = (a - 90) * Math.PI / 180;
        const x = 160 + Math.cos(r) * 62, y = 80 + Math.sin(r) * 52;
        return <g key={a}><path d={`M${160 + Math.cos(r) * 26} ${80 + Math.sin(r) * 26} L${x} ${y}`} {...S} strokeOpacity=".5" /><rect x={x - 13} y={y - 10} width="26" height="20" rx="5" {...S} fill="#F7F7F4" /></g>;
      })}
    </svg>
  ),
  aws: (
    <svg viewBox="0 0 320 160" className="h-full w-full" aria-hidden="true">
      <path d="M108 104 C84 104 74 88 80 74 C84 62 98 58 108 62 C112 42 136 34 152 42 C164 28 194 30 200 52 C220 50 236 64 232 84 C230 98 218 104 206 104 Z" {...S} />
      {[['EC2', 96], ['S3', 140], ['IAM', 184], ['CW', 228]].map(([t, x]) => (
        <g key={t}><path d={`M${x} 104 V122`} {...S} strokeOpacity=".5" /><rect x={x - 18} y="122" width="36" height="22" rx="4" {...S} /><text x={x} y="137" textAnchor="middle" fontSize="9" fontFamily="JetBrains Mono Variable, monospace" fill="#35463E">{t}</text></g>
      ))}
    </svg>
  ),
  pipeline: (
    <svg viewBox="0 0 320 160" className="h-full w-full" aria-hidden="true">
      <path d="M40 80 H280" {...S} strokeOpacity=".35" strokeDasharray="3 5" />
      {['commit', 'build', 'test', 'deploy'].map((t, i) => {
        const x = 52 + i * 72;
        return <g key={t}><circle cx={x} cy="80" r="16" {...S} fill={i === 3 ? '#35463E' : '#F7F7F4'} /><text x={x} y="118" textAnchor="middle" fontSize="9.5" fontFamily="JetBrains Mono Variable, monospace" fill="#626C67">{t}</text>{i < 3 && <path d={`M${x + 22} 80 l8 0 m-4 -4 l4 4 l-4 4`} {...S} />}</g>;
      })}
      <path d="M46 80 l4 4 l8 -8" {...S} />
    </svg>
  ),
};

export default function ProjectsSection() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="section">
      <div className="page-x">
        <SectionHeader id="projects-title" number="05" eyebrow="Projects" title="Projects &" italic="Practical Learning"
          intro="Proposed hands-on learning projects. Each is labeled with its real status — repository links are added only once the work exists." />

        <motion.div variants={stagger(0.1)} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.05 }} className="grid gap-6 md:grid-cols-2">
          {projects.map((p, i) => (
            <motion.article key={p.id} variants={fadeUp} className={`card card-hover group flex flex-col overflow-hidden ${i % 2 ? 'md:mt-12' : ''}`}>
              <div className="relative h-48 bg-mist sm:h-56">
                <div aria-hidden="true" className="dot-grid absolute inset-0 opacity-50" />
                <div className="absolute inset-0 p-6 transition-transform duration-500 group-hover:scale-[1.03]">{illustrations[p.illustration]}</div>
                <span className="absolute left-5 top-5"><StatusLabel status={p.status} className="bg-card" /></span>
                <span className="absolute right-5 top-5 font-mono text-[11px] text-sage-ink">0{i + 1}</span>
              </div>
              <div className="flex flex-1 flex-col p-7">
                <h3 className="font-serif text-[1.75rem] leading-tight text-ink">{p.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-mute">{p.description}</p>
                <ul className="mb-6 mt-5 flex flex-wrap gap-2" aria-label="Technologies">
                  {p.tech.map((t) => <li key={t} className="tag">{t}</li>)}
                </ul>
                <div className="mt-auto flex flex-wrap items-center gap-4 border-t border-line pt-5 text-[14px]">
                  {p.github ? (
                    <a href={p.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-medium text-forest hover:underline"><FaGithub /> View repository <ArrowUpRight size={14} /></a>
                  ) : (
                    <span className="text-mute">Repository will be linked when published</span>
                  )}
                  {p.demo && <a href={p.demo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-medium text-forest hover:underline">Live demo <ArrowUpRight size={14} /></a>}
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
