import type { ReactNode } from "react";
import { Ridgeline } from "./icons";

type PageHeroProps = {
  eyebrow: string;
  title: ReactNode;
  subtitle: ReactNode;
  meta: { label: string; value: string }[];
};

export function PageHero({ eyebrow, title, subtitle, meta }: PageHeroProps) {
  return (
    <section className="edge py-12 md:py-16">
      <p className="flex items-center gap-2.5 font-mono text-xs font-medium uppercase tracking-[0.12em]">
        <Ridgeline /> {eyebrow}
      </p>
      <h1 className="mt-6 max-w-[22ch] font-display text-display-xl">
        {title}
      </h1>
      <div className="mt-7 max-w-[63ch] text-lg leading-relaxed text-ink-muted">
        {subtitle}
      </div>
      <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-ink-softrule pt-6 md:grid-cols-4">
        {meta.map(({ label, value }) => (
          <div key={label}>
            <dt className="mb-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-faint">
              {label}
            </dt>
            <dd className="font-display text-xl italic leading-tight">
              {value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
