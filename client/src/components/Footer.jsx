import { Mail, ArrowUp } from 'lucide-react';
import { FaLinkedinIn } from 'react-icons/fa6';
import { profile, navLinks } from '../data/profile';

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-forest text-ivory">
      <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full border border-ivory/10" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-10 -top-10 h-96 w-96 rounded-full border border-ivory/10" />
      <div className="page-x relative py-16 sm:py-20">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.3em] text-ivory/60">Shyam Rajendra Wasankar</p>
            <p className="mt-5 max-w-lg font-serif text-3xl leading-tight sm:text-[2.6rem]">
              Building Reliable Systems, <em className="text-[#C9D3C6]">One Step at a Time.</em>
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={`mailto:${profile.email}`} className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-ivory/25 px-5 text-[14px] transition hover:bg-ivory hover:text-forest">
                <Mail size={15} strokeWidth={1.75} /> {profile.email}
              </a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-ivory/25 px-5 text-[14px] transition hover:bg-ivory hover:text-forest">
                <FaLinkedinIn size={14} /> LinkedIn
              </a>
            </div>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 content-start gap-x-8 gap-y-2 md:justify-self-end">
            {navLinks.map((l) => (
              <a key={l.id} href={`#${l.id}`} className="py-1 text-[14.5px] text-ivory/70 transition hover:text-ivory">{l.label}</a>
            ))}
          </nav>
        </div>
        <div className="mt-14 flex flex-col-reverse items-start justify-between gap-4 border-t border-ivory/15 pt-6 text-[13px] text-ivory/60 sm:flex-row sm:items-center">
          <span suppressHydrationWarning>© {new Date().getFullYear()} Shyam Rajendra Wasankar. All rights reserved.</span>
          <a href="#home" className="inline-flex items-center gap-2 text-ivory/80 transition hover:text-ivory">
            Back to top <span className="grid h-8 w-8 place-items-center rounded-full border border-ivory/25"><ArrowUp size={14} /></span>
          </a>
        </div>
      </div>
    </footer>
  );
}
