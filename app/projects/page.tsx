import { Arrow, GitHubIcon } from "@/components/icons";
import { ProjectList } from "@/components/projects/list";
import { github } from "@/lib/projects";

export const metadata = {
  title: "Projects | David Challoner",
  description:
    "Software and publications by David Challoner, including tools for coding agents, storage infrastructure and access control.",
};

export default function ProjectsPage() {
  return (
    <div className="edge pb-20">
      <header className="flex flex-wrap items-end justify-between gap-5 pb-10 pt-12 md:pb-14 md:pt-20">
        <h1 className="font-display text-[clamp(4rem,8vw,8rem)] leading-none tracking-[-0.055em]">
          Projects<span className="text-vermilion">.</span>
        </h1>
        <a
          href={github}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 py-2 font-medium hover:text-oxblood"
        >
          <GitHubIcon /> s1liconcow <Arrow className="size-4 -rotate-45" />
        </a>
      </header>
      <ProjectList />
    </div>
  );
}
