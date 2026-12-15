import { useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, Github, Linkedin, Loader2, Mail, MapPin, Send } from 'lucide-react';
import { profile } from '@/data/portfolio';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

type Status = 'idle' | 'sending' | 'sent' | 'error';

export default function Contact() {
  const [status, setStatus] = useState<Status>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get('name') ?? '').trim();
    const email = String(data.get('email') ?? '').trim();
    const message = String(data.get('message') ?? '').trim();

    if (!name || !email || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus('error');
      setErrorMessage('Please enter your name, a valid email address, and a message.');
      return;
    }

    setStatus('sending');
    setErrorMessage('');
    const { supabase } = await import('@/lib/supabase');
    const { error } = await supabase.from('contact_messages').insert({ name, email, message });

    if (error) {
      setStatus('error');
      setErrorMessage('Your message could not be sent right now. Please try again or email me directly.');
      return;
    }

    setStatus('sent');
    form.reset();
  }

  return (
    <section id="contact" className="relative scroll-mt-20 overflow-hidden bg-[#0d0913] py-24 sm:py-32">
      <div className="absolute -right-40 top-10 h-96 w-96 rounded-full bg-fuchsia-500/10 blur-[120px]" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <SectionHeading
            eyebrow="Contact"
            title="Let’s talk about an opportunity."
            detail="For an internship conversation, a digital project or simply to exchange ideas, send a message and I will get back to you."
            number="006 / CONTACT"
          />
        </Reveal>

        <div className="mt-14 grid gap-12 lg:grid-cols-[0.78fr_1.22fr] lg:gap-20">
          <Reveal>
            <div className="space-y-8">
              <div className="flex items-start gap-4"><Mail size={18} className="mt-1 text-lime-200" /><div><p className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">Email</p><a href={`mailto:${profile.email}`} className="mt-2 block text-sm text-slate-200 transition-colors hover:text-fuchsia-200">{profile.email}</a></div></div>
              <div className="flex items-start gap-4"><MapPin size={18} className="mt-1 text-lime-200" /><div><p className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">Location</p><p className="mt-2 text-sm text-slate-200">{profile.location}</p></div></div>
              <div className="border-t border-white/10 pt-7"><p className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">Find me around the web</p><div className="mt-4 flex gap-3">{profile.socials.map((social) => <a key={social.label} href={social.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-xs text-slate-300 transition-all hover:border-fuchsia-200/50 hover:text-fuchsia-200">{social.label === 'LinkedIn' ? <Linkedin size={14} /> : <Github size={14} />} {social.label}</a>)}</div></div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            {status === 'sent' ? (
              <div className="neon-border flex min-h-[350px] flex-col items-center justify-center rounded-3xl bg-fuchsia-300/[0.04] p-10 text-center"><CheckCircle2 size={42} className="text-lime-200" /><h3 className="mt-5 text-xl font-semibold text-white">Message received.</h3><p className="mt-3 max-w-sm text-sm leading-6 text-slate-400">Thank you for reaching out. I will come back to you soon.</p><button onClick={() => setStatus('idle')} className="mt-7 text-xs font-semibold uppercase tracking-[0.14em] text-fuchsia-200 hover:text-white">Send another message</button></div>
            ) : (
              <form onSubmit={handleSubmit} className="neon-border rounded-3xl bg-white/[0.025] p-6 sm:p-8" noValidate>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div><label htmlFor="name" className="mb-2 block font-mono text-[10px] uppercase tracking-[0.16em] text-slate-500">Name</label><input id="name" name="name" type="text" required placeholder="Your name" className="w-full rounded-xl border border-white/10 bg-[#08070d]/60 px-4 py-3 text-sm text-white placeholder-slate-600 outline-none transition-colors focus:border-fuchsia-200/60 focus:ring-2 focus:ring-fuchsia-300/10" /></div>
                  <div><label htmlFor="email" className="mb-2 block font-mono text-[10px] uppercase tracking-[0.16em] text-slate-500">Email</label><input id="email" name="email" type="email" required placeholder="you@example.com" className="w-full rounded-xl border border-white/10 bg-[#08070d]/60 px-4 py-3 text-sm text-white placeholder-slate-600 outline-none transition-colors focus:border-fuchsia-200/60 focus:ring-2 focus:ring-fuchsia-300/10" /></div>
                </div>
                <div className="mt-5"><label htmlFor="message" className="mb-2 block font-mono text-[10px] uppercase tracking-[0.16em] text-slate-500">Message</label><textarea id="message" name="message" required rows={6} placeholder="Tell me about your internship or project..." className="w-full resize-y rounded-xl border border-white/10 bg-[#08070d]/60 px-4 py-3 text-sm leading-6 text-white placeholder-slate-600 outline-none transition-colors focus:border-fuchsia-200/60 focus:ring-2 focus:ring-fuchsia-300/10" /></div>
                {status === 'error' && <p className="mt-5 flex items-center gap-2 rounded-xl border border-red-400/25 bg-red-400/10 px-4 py-3 text-xs text-red-200" role="alert"><AlertCircle size={15} />{errorMessage}</p>}
                <button type="submit" disabled={status === 'sending'} className="mt-6 inline-flex items-center gap-2 rounded-full bg-fuchsia-300 px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] text-[#1b0a1d] transition-all hover:bg-fuchsia-200 disabled:cursor-not-allowed disabled:opacity-60">{status === 'sending' ? <><Loader2 size={15} className="animate-spin" /> Sending</> : <><Send size={15} /> Send message</>}</button>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
