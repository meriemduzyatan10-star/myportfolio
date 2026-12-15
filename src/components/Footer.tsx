import { ArrowUp, Github, Linkedin } from 'lucide-react';
import { profile } from '@/data/portfolio';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#08070d] py-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-10">
        <div><p className="font-mono text-[10px] uppercase tracking-[0.2em] text-fuchsia-200">Meriem Jlassi</p><p className="mt-2 text-xs text-slate-500">Business Computing · E-Business · ESSECT</p></div>
        <div className="flex items-center gap-3"><a href={profile.socials[0].href} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="rounded-full border border-white/10 p-2.5 text-slate-400 transition-colors hover:border-fuchsia-200/50 hover:text-fuchsia-200"><Linkedin size={16} /></a><a href={profile.socials[1].href} target="_blank" rel="noreferrer" aria-label="GitHub" className="rounded-full border border-white/10 p-2.5 text-slate-400 transition-colors hover:border-fuchsia-200/50 hover:text-fuchsia-200"><Github size={16} /></a><a href="#home" aria-label="Back to top" className="ml-3 rounded-full border border-lime-200/20 p-2.5 text-lime-200 transition-colors hover:border-lime-200/60"><ArrowUp size={16} /></a></div>
        <p className="text-xs text-slate-600">© {new Date().getFullYear()} · Open to internship opportunities</p>
      </div>
    </footer>
  );
}
