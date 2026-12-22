import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Download, Building2, MapPin } from 'lucide-react';
import { FaLinkedinIn } from 'react-icons/fa6';
import { profile } from '../data/profile';
import { EASE, fadeUp, stagger } from '../components/motion';

/** Circular text badge (static — no continuous motion). */
function CircleBadge() {
  const text = 'SITE RELIABILITY · DEVOPS · CLOUD · ';
  return (
    <svg viewBox="0 0 120 120" className="h-full w-full" aria-hidden="true">
      <defs><path id="circ" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" /></defs>
      <text className="fill-forest font-sans" style={{ fontSize: 9.6, letterSpacing: 2.4, fontWeight: 600 }}>
        <textPath href="#circ">{text + text}</textPath>
      </text>
    </svg>
  );
}

const INSTANT = { duration: 0 };

function Composition() {
  const reduce = useReducedMotion();
  return (
    <div className="relative mx-auto w-full max-w-[470px] lg:mr-0">
      {/* geometric background */}
      <div aria-hidden="true" className="absolute -right-6 -top-8 h-[78%] w-[78%] rounded-full border border-line sm:-right-10" />
      <div aria-hidden="true" className="absolute -bottom-6 -left-6 h-[55%] w-[55%] rounded-full bg-mist" />
      <div aria-hidden="true" className="dot-grid absolute -left-10 top-10 h-32 w-32 opacity-80" />

      {/* main arch frame */}
      <motion.figure
        initial={{ clipPath: 'inset(100% 0% 0% 0% round 999px 999px 28px 28px)' }}
        animate={{ clipPath: 'inset(0% 0% 0% 0% round 999px 999px 28px 28px)' }}
        transition={reduce ? INSTANT : { duration: 1.3, ease: EASE, delay: 0.2 }}
        className="grain relative aspect-[4/5] overflow-hidden ring-1 ring-line rounded-b-[28px] rounded-t-[999px] bg-[radial-gradient(120%_90%_at_30%_15%,#5C6E63_0%,#35463E_55%,#26332D_100%)]"
      >
        {profile.portrait ? (
          <picture>
            <source
              type="image/webp"
              srcSet={[480, 720].map((w) => `${import.meta.env.BASE_URL}${profile.portrait.replace(/\.jpe?g$/, `-${w}.webp`)} ${w}w`)
                .concat(`${import.meta.env.BASE_URL}${profile.portrait.replace(/\.jpe?g$/, '.webp')} 960w`).join(', ')}
              sizes="(min-width: 530px) 470px, calc(100vw - 40px)"
            />
            <img
              src={`${import.meta.env.BASE_URL}${profile.portrait}`}
              alt={`Portrait of ${profile.name}`}
              width="960" height="1200"
              className="h-full w-full object-cover object-top"
              loading="eager" fetchPriority="high" decoding="async"
            />
          </picture>
        ) : (
          <>
            <svg viewBox="0 0 400 500" className="absolute inset-0 h-full w-full" aria-hidden="true">
              {[150, 120, 90, 60].map((r) => <circle key={r} cx="200" cy="215" r={r} fill="none" stroke="#F7F7F4" strokeOpacity="0.09" />)}
              <path d="M40 360 C 110 330, 150 380, 210 340 S 320 300, 360 330" fill="none" stroke="#F7F7F4" strokeOpacity="0.16" strokeWidth="1.2" />
              <path d="M40 390 C 120 370, 170 405, 230 380 S 320 350, 360 368" fill="none" stroke="#F7F7F4" strokeOpacity="0.08" strokeWidth="1.2" />
            </svg>
            <motion.span
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={reduce ? INSTANT : { duration: 1, delay: 0.9, ease: EASE }}
              className="absolute inset-x-0 top-[24%] text-center font-serif text-[9.5rem] leading-none text-ivory/95 sm:text-[11rem]" aria-hidden="true">
              S<em className="text-[#C9D3C6]">W</em>
            </motion.span>
            <div className="absolute inset-x-0 bottom-7 flex items-center justify-between px-7 font-mono text-[10.5px] uppercase tracking-[0.16em] text-ivory/60">
              <span>Shyam Wasankar</span><span>Est. 2024</span>
            </div>
          </>
        )}
      </motion.figure>

      {/* circular badge */}
      <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={reduce ? INSTANT : { duration: 0.8, delay: 1.1, ease: EASE }}
        className="absolute -left-5 bottom-[18%] grid h-28 w-28 place-items-center rounded-full border border-line bg-card shadow-[0_20px_40px_-24px_rgba(37,43,43,.45)] sm:-left-10 sm:h-32 sm:w-32">
        <div className="absolute inset-1.5"><CircleBadge /></div>
        <span className="font-serif text-2xl text-forest">↗</span>
      </motion.div>

      {/* current role card */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={reduce ? INSTANT : { duration: 0.8, delay: 1.25, ease: EASE }}
        className="absolute -right-2 bottom-8 w-[200px] rounded-2xl border border-line bg-card/95 p-4 shadow-[0_24px_50px_-28px_rgba(37,43,43,.5)] backdrop-blur sm:-right-8 sm:w-[220px]">
        <p className="mono-label flex items-center gap-2"><span className="relative flex h-2 w-2"><span className="absolute h-full w-full animate-ping rounded-full bg-sage/60" /><span className="relative h-2 w-2 rounded-full bg-sage" /></span>Currently</p>
        <p className="mt-2 text-[14.5px] font-semibold leading-snug text-ink">Tata Consultancy Services</p>
        <p className="mt-0.5 text-[13px] text-mute">Supporting a {profile.client}</p>
      </motion.div>
    </div>
  );
}

export default function HeroSection() {
  return (
    <section id="home" aria-labelledby="hero-name" className="relative overflow-hidden pb-16 pt-32 sm:pt-36 lg:pb-24 lg:pt-40">
      <div aria-hidden="true" className="pointer-events-none absolute left-0 right-0 top-[72px] h-px bg-line" />
      <div className="page-x grid items-center gap-16 lg:grid-cols-[1.12fr_0.88fr] lg:gap-10">
        <motion.div variants={stagger(0.09, 0.1)} initial={false} animate="show">
          <motion.p variants={fadeUp} className="eyebrow">{profile.eyebrow}</motion.p>

          <motion.p variants={fadeUp} className="mt-6 font-serif text-[3.4rem] leading-[0.98] tracking-tight text-ink xs:text-[4rem] sm:text-[5.2rem] xl:text-[6.2rem]">
            Build. <em className="text-sage">Monitor.</em><br />Scale.
          </motion.p>
          <motion.p variants={fadeUp} className="mt-5 max-w-xl font-serif text-[1.45rem] italic leading-snug text-forest sm:text-[1.7rem]">
            {profile.subheadline}
          </motion.p>

          <motion.div variants={fadeUp} className="mt-9 max-w-xl border-t border-line pt-7">
            <h1 id="hero-name" className="font-sans text-[1.2rem] font-normal leading-snug text-ink sm:text-[1.35rem]">
              Hi, I&apos;m <strong className="font-semibold">{profile.name}</strong>.
            </h1>
            <p className="mt-1.5 text-[14.5px] font-medium text-sage-ink">{profile.title} <span className="text-line">|</span> {profile.aspiration}</p>
            <p className="mt-4 text-[15.5px] leading-relaxed text-mute sm:text-base">{profile.intro}</p>
          </motion.div>

          <motion.div variants={fadeUp} className="mt-9 flex flex-col gap-3 xs:flex-row xs:flex-wrap">
            <a href="#experience" className="btn-primary group">View My Experience <ArrowRight size={16} strokeWidth={1.75} className="transition-transform group-hover:translate-x-1" /></a>
            <a href={profile.resume} download className="btn-outline"><Download size={16} strokeWidth={1.75} /> Download Resume</a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="btn-link"><FaLinkedinIn size={14} /> Connect on LinkedIn</a>
          </motion.div>

          <motion.div variants={fadeUp} className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-[13.5px] text-mute">
            <span className="inline-flex items-center gap-2"><Building2 size={15} strokeWidth={1.5} className="text-sage" /> TCS · {profile.client}</span>
            <span className="inline-flex items-center gap-2"><MapPin size={15} strokeWidth={1.5} className="text-sage" /> Pune, Maharashtra</span>
          </motion.div>
        </motion.div>

        <Composition />
      </div>
    </section>
  );
}
