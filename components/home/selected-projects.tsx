import Link from "next/link";
import { featuredProjects, projectUrl } from "@/lib/projects";
import { Arrow } from "@/components/icons";
import { ProjectDiagram } from "@/components/projects/diagram";

export function SelectedProjects() {
  return (
    <section
      id="projects"
      className="edge py-12 md:py-16"
      aria-labelledby="projects-title"
    >
      <div className="mb-7 flex items-center justify-between gap-4 md:mb-9">
        <h2
          id="projects-title"
          className="font-display text-[clamp(1.65rem,7.6vw,2rem)] md:text-[clamp(2rem,3.45vw,3.5rem)] leading-none tracking-[-0.04em]"
        >
          Selected projects
        </h2>
        <Link
          href="/projects"
          className="group inline-flex shrink-0 items-center gap-2 text-sm font-medium transition-colors hover:text-oxblood md:text-[15px]"
        >
          All projects{" "}
          <Arrow className="size-5 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
      <ul className="grid gap-5 md:grid-cols-3 lg:gap-7">
        {featuredProjects.map((project) => (
          <li key={project.name}>
            <a
              href={projectUrl(project)}
              target="_blank"
              rel="noreferrer"
              className="group flex h-full flex-col rounded-md border border-ink-softrule bg-paper-light/50 p-6 transition-colors hover:border-ink-rule hover:bg-paper-light md:p-5 lg:p-7"
            >
              <div className="mb-6 flex items-start justify-between">
                <ProjectDiagram repo={project.repo} />
                <Arrow className="size-6 -rotate-45 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-oxblood" />
              </div>
              <h3 className="font-display text-[clamp(1.625rem,2.5vw,2.35rem)] leading-tight tracking-[-0.035em]">
                {project.name}
              </h3>
              <p className="mb-6 mt-2.5 leading-[1.55] text-ink-muted lg:text-base">
                {project.summary}
              </p>
              <div className="mt-auto font-mono text-[11px] uppercase tracking-[0.1em] text-ink-faint">
                {project.tech.join(" · ")}
              </div>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
