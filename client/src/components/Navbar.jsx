import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Download } from 'lucide-react';
import { navLinks, profile } from '../data/profile';
import useActiveSection from '../hooks/useActiveSection';
import { EASE } from './motion';

const ids = navLinks.map((l) => l.id);

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(ids) || 'home';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKey); };
  }, [open]);

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${scrolled ? 'border-line bg-ivory/90 backdrop-blur-md' : 'border-transparent bg-ivory/0'}`}>
        <nav aria-label="Primary" className="page-x flex h-[72px] items-center justify-between gap-6">
          <a href="#home" className="group flex items-center gap-3">
            <span aria-hidden="true" className="grid h-10 w-10 place-items-center rounded-full border border-forest/30 font-serif text-[17px] text-forest transition group-hover:bg-forest group-hover:text-ivory">SW</span>
            <span className="text-[15px] font-semibold tracking-tight text-ink">Shyam Wasankar</span>
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {navLinks.map((l) => {
              const on = active === l.id;
              return (
                <li key={l.id}>
                  <a href={`#${l.id}`} aria-current={on ? 'true' : undefined}
                    className={`relative px-3.5 py-2 text-[14px] transition-colors ${on ? 'text-ink' : 'text-mute hover:text-ink'}`}>
                    {l.label}
                    {on && <motion.span layoutId="nav-underline" className="absolute inset-x-3.5 -bottom-0.5 h-px bg-forest" transition={{ type: 'spring', stiffness: 380, damping: 34 }} />}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <a href={profile.resume} download className="hidden min-h-[42px] items-center gap-2 rounded-full bg-forest px-5 text-[13.5px] font-medium text-ivory transition hover:bg-ink sm:inline-flex">
              <Download size={15} strokeWidth={1.75} /> Download Resume
            </a>
            <button type="button" onClick={() => setOpen(true)} aria-label="Open menu" aria-expanded={open} aria-controls="mobile-menu"
              className="grid h-11 w-11 place-items-center rounded-full border border-line text-ink lg:hidden">
              <Menu size={19} strokeWidth={1.75} />
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div id="mobile-menu" role="dialog" aria-modal="true" aria-label="Navigation menu"
            className="fixed inset-0 z-[70] bg-ivory lg:hidden"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
            <div aria-hidden="true" className="absolute -right-24 top-24 h-72 w-72 rounded-full border border-line" />
            <div aria-hidden="true" className="absolute -right-10 top-40 h-72 w-72 rounded-full bg-mist" />
            <div className="relative flex h-full flex-col px-6 pb-8">
              <div className="flex h-[72px] items-center justify-between">
                <span className="font-serif text-xl text-forest">SW</span>
                <button type="button" onClick={() => setOpen(false)} aria-label="Close menu" autoFocus className="grid h-11 w-11 place-items-center rounded-full border border-line">
                  <X size={19} strokeWidth={1.75} />
                </button>
              </div>
              <ul className="mt-6 flex-1">
                {navLinks.map((l, i) => (
                  <motion.li key={l.id} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 + i * 0.04, duration: 0.5, ease: EASE }}>
                    <a href={`#${l.id}`} onClick={() => setOpen(false)}
                      className={`flex items-baseline gap-4 border-b border-line py-3.5 font-serif text-[2rem] ${active === l.id ? 'text-forest' : 'text-ink'}`}>
                      <span className="font-mono text-[11px] text-mute">0{i + 1}</span>{l.label}
                    </a>
                  </motion.li>
                ))}
              </ul>
              <a href={profile.resume} download className="btn-primary w-full"><Download size={16} strokeWidth={1.75} /> Download Resume</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
