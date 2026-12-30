import Image from "next/image";
import { Arrow, GitHubIcon, Sun } from "@/components/icons";
import { github } from "@/lib/projects";
import skyline from "@/assets/los-angeles.webp";

export function HomeHero() {
  return (
    <section className="masthead relative isolate overflow-hidden border-b border-ink-rule">
      <div className="edge">
        <div className="intro">
          <p className="flex items-center gap-2 sm:gap-2.5 font-mono text-[clamp(9px,2.85vw,12px)] font-medium uppercase tracking-[0.12em] sm:text-xs">
            <Sun />
            Security engineer <span className="text-ink-faint">/</span> Los
            Angeles, CA
          </p>
          <h1 className="byline font-display">
            David{" "}
            <span className="block italic">
              Challoner<span className="text-vermilion">.</span>
            </span>
          </h1>
          <p className="summary text-ink-muted">
            I work on access control and build tools for coding agents.
            Previously, I was a tech lead on Google’s Access SRE team.
          </p>
          <div className="mt-7 flex items-center gap-4 min-[360px]:gap-7 text-[15px] font-medium md:mt-8 md:gap-8">
            <a
              href="#projects"
              className="group flex items-center gap-3 sm:gap-4 rounded-[5px] bg-ink px-4 sm:px-5 py-3 text-paper transition-colors hover:bg-oxblood"
            >
              View projects{" "}
              <Arrow className="size-[18px] rotate-90 transition-transform group-hover:translate-y-0.5" />
            </a>
            <a
              href={github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 py-3 transition-colors hover:text-oxblood"
            >
              <GitHubIcon /> GitHub <Arrow className="size-4 -rotate-45" />
            </a>
          </div>
        </div>
      </div>
      <Image className="skyline" src={skyline} alt="" preload />
    </section>
  );
}
