import { ArrowUpRight, Orbit } from 'lucide-react';
import { about, academicFocus, profile } from '@/data/portfolio';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

export default function About() {
  return (
    <section id="about" className="relative scroll-mt-20 bg-[#0d0913] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <SectionHeading
            eyebrow={about.eyebrow}
            title={about.heading}
            detail="A grounded profile shaped by a technical curriculum, a first look inside the banking world, and a desire to build useful digital experiences."
            number="002 / PROFILE"
          />
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
          <Reveal>
            <div className="relative max-w-2xl">
              <Orbit className="absolute -left-8 -top-8 h-5 w-5 text-fuchsia-300/70" />
              <div className="space-y-6 text-[15px] leading-8 text-slate-300">
                {about.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
              <a href={`mailto:${profile.email}`} className="group mt-8 inline-flex items-center gap-2 text-sm font-semibold text-fuchsia-200 transition-colors hover:text-white">
                Start a conversation
                <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </div>
          </Reveal>

          <Reveal className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1" delay={120}>
            {about.signals.map((signal, index) => (
              <div key={signal.label} className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.025] p-5 transition-all hover:border-fuchsia-300/40 hover:bg-fuchsia-300/[0.04]">
                <span className="font-mono text-[10px] text-fuchsia-200/50">0{index + 1}</span>
                <div className="mt-4 flex items-end justify-between gap-3">
                  <div>
                    <p className="text-xl font-semibold text-white">{signal.value}</p>
                    <p className="mt-1 text-xs uppercase tracking-[0.13em] text-fuchsia-200">{signal.label}</p>
                  </div>
                  <p className="max-w-[130px] text-right text-xs leading-5 text-slate-500">{signal.detail}</p>
                </div>
                <div className="absolute bottom-0 left-0 h-px w-1/3 bg-gradient-to-r from-fuchsia-300 to-transparent transition-all group-hover:w-full" />
              </div>
            ))}
          </Reveal>
        </div>

        <Reveal className="mt-16 border-t border-white/10 pt-8" delay={160}>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-500">Current academic signals</p>
            <div className="flex flex-wrap gap-2 sm:justify-end">
              {academicFocus.map((focus) => (
                <span key={focus} className="rounded-full border border-fuchsia-200/15 bg-fuchsia-300/[0.04] px-3 py-1.5 text-xs text-slate-300">{focus}</span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
