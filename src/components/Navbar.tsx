import { useEffect, useState } from 'react';
import { Menu, Sparkles, X } from 'lucide-react';
import { profile } from '@/data/portfolio';

const links = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Journey', href: '#journey' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'border-b border-fuchsia-300/10 bg-[#08070d]/80 shadow-2xl shadow-fuchsia-950/20 backdrop-blur-xl'
          : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8 lg:px-10">
        <a href="#home" className="group flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-fuchsia-300/50 bg-fuchsia-400/10 font-mono text-xs font-bold text-fuchsia-200 shadow-[0_0_20px_rgba(241,91,194,0.18)]">
            {profile.monogram}
          </span>
          <span className="hidden text-sm font-semibold tracking-wide text-white sm:block">
            meriem<span className="text-fuchsia-300">.universe</span>
          </span>
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-medium uppercase tracking-[0.16em] text-slate-400 transition-colors hover:text-fuchsia-200"
            >
              {link.label}
            </a>
          ))}
          <a
            href={profile.cvUrl}
            download="Meriem-Jlassi-CV.pdf"
            className="inline-flex items-center gap-2 rounded-full border border-lime-200/40 bg-lime-200/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-lime-100 transition-all hover:border-lime-200 hover:bg-lime-200/20"
          >
            <Sparkles size={13} /> CV
          </a>
        </div>

        <button
          className="rounded-full border border-fuchsia-200/20 p-2 text-slate-200 transition-colors hover:border-fuchsia-200/60 hover:text-fuchsia-200 md:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label="Toggle navigation"
          aria-expanded={open}
        >
          {open ? <X size={19} /> : <Menu size={19} />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-fuchsia-200/10 bg-[#08070d]/95 px-5 pb-5 pt-2 backdrop-blur-xl md:hidden">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block border-b border-white/5 px-2 py-4 text-xs font-medium uppercase tracking-[0.16em] text-slate-300 transition-colors hover:text-fuchsia-200"
            >
              {link.label}
            </a>
          ))}
          <a
            href={profile.cvUrl}
            download="Meriem-Jlassi-CV.pdf"
            className="mt-4 block rounded-full border border-lime-200/40 bg-lime-200/10 px-4 py-3 text-center text-xs font-semibold uppercase tracking-[0.14em] text-lime-100"
          >
            Download CV
          </a>
        </div>
      )}
    </header>
  );
}
