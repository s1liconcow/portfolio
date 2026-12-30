import Link from "next/link";
import { github } from "@/lib/projects";
import { Arrow } from "./icons";

export function Footer() {
  return (
    <footer className="edge border-t border-ink-softrule bg-paper-deep/50">
      <div className="flex flex-wrap items-center justify-between gap-6 py-10 md:py-12">
        <a
          href="mailto:hello@challoner.dev"
          className="inline-flex items-center gap-2 font-display text-[clamp(1.5rem,3vw,2.75rem)] tracking-tight hover:text-oxblood"
        >
          hello@challoner.dev{" "}
          <Arrow className="size-6 -rotate-45 text-vermilion" />
        </a>
        <div className="flex flex-wrap items-center gap-6 text-[15px] font-medium">
          <Link className="hover:text-oxblood" href="/about">
            About
          </Link>
          <Link className="hover:text-oxblood" href="/consulting">
            Consulting
          </Link>
          <a
            className="inline-flex items-center gap-1 hover:text-oxblood"
            href={github}
            target="_blank"
            rel="noreferrer"
          >
            GitHub <Arrow className="size-4 -rotate-45" />
          </a>
          <a
            className="inline-flex items-center gap-1 hover:text-oxblood"
            href="https://www.linkedin.com/in/david-challoner-1b002511/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn <Arrow className="size-4 -rotate-45" />
          </a>
        </div>
      </div>
      <div className="flex flex-wrap justify-between gap-4 border-t border-ink-softrule py-6 font-mono text-[11px] uppercase tracking-[0.09em] text-ink-faint">
        <p>© {new Date().getFullYear()} David Challoner</p>
        <p>Los Angeles, CA</p>
      </div>
    </footer>
  );
}
