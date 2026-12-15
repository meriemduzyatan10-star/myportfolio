import { ArrowUpRight, BriefcaseBusiness, GraduationCap } from 'lucide-react';
import { education, experience } from '@/data/portfolio';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

export default function Experience() {
  return (
    <section id="journey" className="relative scroll-mt-20 bg-[#0d0913] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <SectionHeading
            eyebrow="Experience & education"
            title="Building a foundation for digital work."
            detail="My academic path and first professional experience, presented clearly and accurately."
            number="004 / JOURNEY"
          />
        </Reveal>

        <div className="mt-14 grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <Reveal>
            <div>
              <div className="mb-7 flex items-center gap-3">
                <BriefcaseBusiness size={18} className="text-fuchsia-200" />
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-fuchsia-200">Professional experience</p>
              </div>
              <div className="relative border-l border-fuchsia-200/20 pl-7">
                {experience.map((item) => (
                  <article key={`${item.company}-${item.period}`} className="relative pb-2">
                    <span className="absolute -left-[33px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-[#0d0913] bg-fuchsia-300 shadow-[0_0_14px_rgba(241,91,194,0.8)]" />
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <h3 className="text-xl font-semibold text-white">{item.role}</h3>
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-lime-200">{item.period}</span>
                    </div>
                    <p className="mt-1 text-sm font-medium text-fuchsia-200">{item.company}</p>
                    <ul className="mt-5 space-y-3 text-sm leading-6 text-slate-400">
                      {item.points.map((point) => <li key={point} className="flex gap-3"><span className="mt-2 h-1 w-1 flex-none rounded-full bg-lime-200" />{point}</li>)}
                    </ul>
                  </article>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={130}>
            <div className="relative overflow-hidden rounded-3xl border border-fuchsia-200/15 bg-gradient-to-br from-fuchsia-400/[0.09] to-lime-200/[0.03] p-7 sm:p-9">
              <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full border border-fuchsia-200/20" />
              <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full border border-lime-200/20" />
              <div className="flex items-center gap-3">
                <GraduationCap size={19} className="text-lime-200" />
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-lime-200">Education</p>
              </div>
              <div className="mt-9 space-y-8">
                {education.map((item, index) => (
                  <div key={item.title} className="relative border-l border-white/15 pl-5">
                    <span className="absolute -left-[5px] top-1 h-2 w-2 rounded-full bg-lime-200 shadow-[0_0_12px_rgba(190,255,143,0.8)]" />
                    <p className="font-mono text-[10px] uppercase tracking-[0.13em] text-fuchsia-200">{item.period}</p>
                    <h3 className="mt-2 text-lg font-semibold leading-snug text-white">{item.title}</h3>
                    <p className="mt-1 text-sm text-slate-400">{item.institution}</p>
                    {item.detail && <p className="mt-2 text-xs text-slate-500">{item.detail}</p>}
                    {index === 0 && <a href="#contact" className="group mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-fuchsia-200 hover:text-white">Contact <ArrowUpRight size={14} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></a>}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
