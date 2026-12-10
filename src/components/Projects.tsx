import { ArrowUpRight, Bot, Check, Leaf, ListChecks } from 'lucide-react';
import { projects, type Project } from '@/data/portfolio';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

function ProjectVisual({ project }: { project: Project }) {
  if (project.image) {
    return (
      <div className="relative h-full min-h-[250px] overflow-hidden">
        <img src={project.image} alt="Khodhra garden at ESSECT" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#100917] via-transparent to-fuchsia-900/10" />
        <div className="absolute bottom-4 left-4 rounded-full border border-lime-200/30 bg-[#101217]/70 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-lime-100 backdrop-blur-md">ESSECT / field visual</div>
      </div>
    );
  }

  if (project.visual === 'library') {
    return (
      <div className="relative flex h-full min-h-[250px] items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_70%_20%,rgba(241,91,194,0.35),transparent_30%),linear-gradient(135deg,#170c25,#08070d)]">
        <div className="absolute inset-6 rounded-2xl border border-fuchsia-200/15 bg-[#08070d]/50 p-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3"><span className="font-mono text-[9px] text-fuchsia-200">BIBLIONOVA</span><Bot size={15} className="text-lime-200" /></div>
          <div className="mt-5 grid grid-cols-3 gap-2"><span className="h-16 rounded-lg bg-fuchsia-300/20" /><span className="h-16 rounded-lg bg-violet-300/20" /><span className="h-16 rounded-lg bg-lime-200/15" /></div>
          <div className="mt-4 ml-auto h-5 w-2/3 rounded-full bg-fuchsia-200/10" />
        </div>
        <div className="relative flex h-20 w-20 items-center justify-center rounded-full border border-fuchsia-200/60 bg-fuchsia-300/10 shadow-[0_0_35px_rgba(241,91,194,0.3)]"><Bot size={30} className="text-fuchsia-100" /><span className="absolute -right-2 top-1 h-3 w-3 rounded-full bg-lime-200 shadow-[0_0_13px_rgba(190,255,143,0.9)]" /></div>
      </div>
    );
  }

  return (
    <div className="relative flex h-full min-h-[250px] items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_25%_30%,rgba(190,255,143,0.18),transparent_27%),linear-gradient(135deg,#0d1516,#100917)]">
      <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'linear-gradient(rgba(190,255,143,.12) 1px, transparent 1px), linear-gradient(90deg, rgba(190,255,143,.12) 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
      <div className="relative flex items-center gap-2">
        {([['01', true], ['02', false], ['03', false]] as Array<[string, boolean]>).map(([label, active], index) => <div key={label} className="flex items-center gap-2"><div className={`flex h-12 w-12 items-center justify-center rounded-xl border ${active ? 'border-lime-200 bg-lime-200/15 text-lime-100' : 'border-white/15 bg-white/[0.04] text-slate-400'} font-mono text-xs`}>{label}</div>{index < 2 && <span className="h-px w-5 bg-fuchsia-200/50" />}</div>)}
      </div>
      <div className="absolute bottom-5 left-5 flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-lime-200"><ListChecks size={14} /> linked-list logic</div>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="relative scroll-mt-20 bg-[#08070d] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <SectionHeading
            eyebrow="Project nebula"
            title="Small universes I have started to build."
            detail="Academic work, a real first project space, and an honest look at what is still taking shape."
            number="005 / PROJECTS"
          />
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {projects.map((project, index) => (
            <Reveal key={project.title} className={index === 2 ? 'lg:col-span-2' : ''} delay={index * 100}>
              <article className={`group overflow-hidden rounded-3xl border border-white/10 bg-[#0d0913] transition-all duration-500 hover:-translate-y-1 hover:border-fuchsia-200/45 ${index === 2 ? 'grid lg:grid-cols-[1.05fr_0.95fr]' : ''}`}>
                <div className={index === 2 ? 'lg:order-2' : ''}><ProjectVisual project={project} /></div>
                <div className="flex flex-col justify-between p-7 sm:p-9">
                  <div>
                    <div className="flex items-start justify-between gap-5">
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.17em] text-fuchsia-200">{project.category}</p>
                        <h3 className="mt-3 text-2xl font-semibold tracking-tight text-white">{project.title}</h3>
                      </div>
                      {project.visual === 'garden' ? <Leaf size={20} className="text-lime-200" /> : project.visual === 'library' ? <Bot size={20} className="text-fuchsia-200" /> : <Check size={20} className="text-lime-200" />}
                    </div>
                    <p className="mt-5 max-w-xl text-sm leading-7 text-slate-400">{project.description}</p>
                  </div>
                  <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                    <div className="flex flex-wrap gap-2">{project.tags.map((tag) => <span key={tag} className="rounded-full border border-white/10 px-2.5 py-1 text-[10px] text-slate-400">{tag}</span>)}</div>
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-lime-200">{project.status} <ArrowUpRight size={13} /></span>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
