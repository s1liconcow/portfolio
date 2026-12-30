import Link from "next/link";
import { Arrow } from "@/components/icons";

export function HomeFeatured() {
  return (
    <section className="edge">
      <div className="grid gap-6 border-t border-ink-softrule py-14 md:grid-cols-3 md:gap-7 md:py-20">
        <h2 className="font-display text-[clamp(1.85rem,3.45vw,3.5rem)] leading-none tracking-[-0.04em]">
          From the archive
        </h2>
        <div className="md:col-span-2">
          <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink-faint">
            The Site Reliability Workbook · Chapter 6 · 2018
          </p>
          <a
            href="https://sre.google/workbook/eliminating-toil/"
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-flex items-center gap-2 font-display text-4xl italic tracking-tight hover:text-oxblood"
          >
            Eliminating Toil{" "}
            <Arrow className="size-6 -rotate-45 text-vermilion" />
          </a>
          <p className="mt-4 max-w-[56ch] text-lg leading-relaxed text-ink-muted">
            Which tasks keep coming back, no matter how often you finish them? I
            wrote this chapter with fellow SREs at Google about how we measured
            that work and decided what to automate first.
          </p>
          <Link
            href="/articles"
            className="mt-7 inline-flex items-center gap-2 font-medium hover:text-oxblood"
          >
            All articles <Arrow className="size-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
