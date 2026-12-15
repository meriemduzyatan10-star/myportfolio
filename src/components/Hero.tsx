import { ArrowDown, ArrowUpRight, Download, MapPin, Sparkles } from 'lucide-react';
import { profile } from '@/data/portfolio';
import UniverseBackdrop from './UniverseBackdrop';
import Reveal from './Reveal';

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden">
      <UniverseBackdrop />
      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-14 px-5 pb-20 pt-32 sm:px-8 lg:grid-cols-[1.06fr_0.94fr] lg:gap-20 lg:px-10 lg:pb-16 lg:pt-28">
        <Reveal className="relative z-10">
          <div className="mb-7 flex flex-wrap items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-fuchsia-200 sm:text-xs">
            <span className="flex items-center gap-2 rounded-full border border-fuchsia-300/25 bg-fuchsia-400/10 px-3 py-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-lime-200 shadow-[0_0_10px_rgba(190,255,143,0.9)]" />
              Open to internship opportunities
            </span>
            <span className="text-slate-500">001 / 006</span>
          </div>

          <h1 className="max-w-3xl text-[3.45rem] font-semibold leading-[0.98] tracking-[-0.055em] text-white sm:text-7xl lg:text-[6.4rem]">
            Meriem
            <span className="font-display ml-3 bg-gradient-to-r from-fuchsia-200 via-pink-400 to-violet-400 bg-clip-text italic text-transparent">
              Jlassi
            </span>
          </h1>

          <div className="mt-7 max-w-xl border-l border-fuchsia-300/50 pl-5">
            <p className="text-base font-medium leading-relaxed text-slate-200 sm:text-lg">
              {profile.role} · {profile.track}.
            </p>
            <p className="mt-3 max-w-lg text-sm leading-7 text-slate-400 sm:text-base">
              {profile.intro}
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-fuchsia-300 px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] text-[#1b0a1d] shadow-[0_0_30px_rgba(241,91,194,0.25)] transition-all hover:bg-fuchsia-200 hover:shadow-[0_0_38px_rgba(241,91,194,0.4)]"
            >
              Explore my work
              <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <a
              href={profile.cvUrl}
              download="Meriem-Jlassi-CV.pdf"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.03] px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] text-white transition-all hover:border-fuchsia-200/60 hover:bg-fuchsia-300/10"
            >
              <Download size={15} /> Download CV
            </a>
          </div>

          <div className="mt-9 flex items-center gap-2 text-xs text-slate-500">
            <MapPin size={14} className="text-lime-200" />
            {profile.location}
            <span className="mx-1 text-fuchsia-300/40">·</span>
            <a href="#contact" className="text-fuchsia-200 transition-colors hover:text-white">Say hello</a>
          </div>
        </Reveal>

        <Reveal className="relative z-10 lg:justify-self-end" delay={140}>
          <div className="relative mx-auto w-full max-w-[470px]">
            <div className="absolute -inset-5 rounded-[2.5rem] bg-gradient-to-br from-fuchsia-500/20 via-transparent to-lime-200/10 blur-2xl" />
            <div className="neon-border relative overflow-hidden rounded-[2rem] bg-[#100b1b]/90 p-3 shadow-2xl shadow-fuchsia-950/30">
              <div className="relative aspect-[0.88] overflow-hidden rounded-[1.45rem] bg-[#1b1024]">
                <img
                  src={profile.photo}
                  alt="Portrait of Meriem Jlassi"
                  className="h-full w-full object-cover object-center grayscale-[0.05] transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#140a1d] via-transparent to-fuchsia-200/10" />
                <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full border border-white/20 bg-[#120b1c]/70 px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-fuchsia-100 backdrop-blur-md">
                  <Sparkles size={13} className="text-lime-200" /> Professional profile
                </div>
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-lime-200">Meriem / 2025—27</p>
                    <p className="mt-1 text-xl font-semibold text-white">Business Computing / E-Business</p>
                  </div>
                  <span className="font-mono text-xs text-fuchsia-200">TN</span>
                </div>
              </div>

              <div className="relative mt-3 flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.035] px-4 py-3">
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-slate-500">Professional focus</p>
                  <p className="mt-1 text-sm font-medium text-slate-100">Business × technology × data</p>
                </div>
                <div className="relative h-10 w-10 rounded-full border border-fuchsia-200/40">
                  <span className="absolute left-1/2 top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-lime-200 shadow-[0_0_14px_rgba(190,255,143,0.8)]" />
                  <span className="absolute -right-1 top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-fuchsia-300 shadow-[0_0_10px_rgba(241,91,194,0.8)]" />
                </div>
              </div>
            </div>

            <div className="absolute -bottom-7 -left-7 hidden w-52 rounded-2xl border border-lime-200/20 bg-[#100d18]/90 p-4 shadow-xl backdrop-blur-lg sm:block">
              <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-lime-200">Areas of interest</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {['Data', 'AI', 'Digital innovation'].map((item) => (
                  <span key={item} className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[10px] text-slate-300">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        <a href="#about" aria-label="Scroll to profile" className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 text-slate-500 transition-colors hover:text-fuchsia-200 lg:block">
          <ArrowDown size={20} className="animate-bounce" />
        </a>
      </div>
    </section>
  );
}
