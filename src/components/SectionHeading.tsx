type Props = {
  eyebrow: string;
  title: string;
  detail?: string;
  number?: string;
};

export default function SectionHeading({ eyebrow, title, detail, number }: Props) {
  return (
    <div className="flex items-end justify-between gap-8">
      <div>
        <p className="font-mono text-[10px] font-bold uppercase tracking-[0.25em] text-lime-200">{eyebrow}</p>
        <h2 className="mt-4 max-w-3xl text-4xl font-semibold leading-tight tracking-[-0.04em] text-white sm:text-5xl">{title}</h2>
        {detail && <p className="mt-4 max-w-xl text-sm leading-7 text-slate-400">{detail}</p>}
      </div>
      {number && <span className="hidden font-mono text-xs text-fuchsia-200/60 sm:block">{number}</span>}
    </div>
  );
}
