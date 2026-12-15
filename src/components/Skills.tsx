import { Code2, Database, Languages, Palette, TerminalSquare } from 'lucide-react';
import { languages, skillGroups, tools } from '@/data/portfolio';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

const icons = [Code2, TerminalSquare, Database, Palette];

export default function Skills() {
  return (
    <section id="skills" className="relative scroll-mt-20 bg-[#08070d] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <SectionHeading
            eyebrow="Skills & tools"
            title="Skills I am developing through study and projects."
            detail="No artificial scores — just the real tools, topics and working habits I am developing through my studies and projects."
            number="003 / SKILLS"
          />
        </Reveal>

        <div className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 md:grid-cols-2">
          {skillGroups.map((group, index) => {
            const Icon = icons[index];
            return (
              <Reveal key={group.title} delay={index * 70} className="h-full">
                <article className="group relative h-full bg-[#0d0913] p-7 transition-colors hover:bg-[#130d1b] sm:p-9">
                  <div className="flex items-start justify-between">
                    <span className="font-mono text-xs text-fuchsia-200/50">{group.number}</span>
                    <Icon size={21} className="text-fuchsia-200/70 transition-transform duration-500 group-hover:rotate-12 group-hover:text-lime-200" />
                  </div>
                  <h3 className="mt-9 max-w-xs text-xl font-semibold tracking-tight text-white">{group.title}</h3>
                  <p className="mt-3 max-w-sm text-sm leading-6 text-slate-500">{group.description}</p>
                  <div className="mt-7 flex flex-wrap gap-2">
                    {group.skills.map((skill) => <span key={skill} className="rounded-full border border-white/10 bg-white/[0.035] px-3 py-1.5 text-xs text-slate-300 transition-colors group-hover:border-fuchsia-200/20">{skill}</span>)}
                  </div>
                  <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-gradient-to-r from-fuchsia-300 to-lime-200 transition-all duration-500 group-hover:w-full" />
                </article>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-12 grid gap-8 border-t border-white/10 pt-8 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <div className="flex gap-4">
              <Languages size={18} className="mt-1 flex-none text-lime-200" />
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">Languages</p>
                <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
                  {languages.map((language) => <span key={language.name} className="text-sm text-slate-300"><strong className="font-medium text-white">{language.name}</strong> <span className="text-slate-500">— {language.level}</span></span>)}
                </div>
              </div>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="flex gap-4 lg:justify-self-end">
              <TerminalSquare size={18} className="mt-1 flex-none text-lime-200" />
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">Tools</p>
                <div className="mt-4 flex flex-wrap gap-2 lg:justify-end">
                  {tools.map((tool) => <span key={tool} className="rounded-full border border-lime-200/15 bg-lime-200/[0.04] px-3 py-1.5 text-xs text-slate-300">{tool}</span>)}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
