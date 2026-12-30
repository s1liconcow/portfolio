"use client";

import { useState } from "react";
import { Arrow } from "@/components/icons";
import { github, projects, projectUrl, type Project } from "@/lib/projects";

type Filter = "All" | Project["category"];
const filters: Filter[] = ["All", ...new Set(projects.map((p) => p.category))];

function ProjectLink({
  name,
  href,
  label,
}: {
  name: string;
  href: string;
  label: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="group inline-flex items-center gap-1.5 py-1.5 text-sm font-medium transition-colors hover:text-oxblood"
    >
      {label}
      <span className="sr-only"> for {name}</span>
      <Arrow className="size-4 -rotate-45 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </a>
  );
}

export function ProjectList() {
  const [active, setActive] = useState<Filter>("All");
  const visible = projects.filter(
    (p) => active === "All" || p.category === active,
  );

  return (
    <>
      <div
        role="group"
        aria-label="Filter projects by category"
        className="flex flex-wrap gap-x-5 gap-y-2 border-b border-ink-rule pb-4 md:gap-x-9"
      >
        {filters.map((filter) => (
          <button
            key={filter}
            type="button"
            aria-pressed={filter === active}
            onClick={() => setActive(filter)}
            className="border-b-2 border-transparent py-2 text-sm font-medium text-ink-muted transition-colors hover:text-oxblood aria-pressed:border-vermilion aria-pressed:text-ink md:text-base"
          >
            {filter}
          </button>
        ))}
        <p
          role="status"
          className="sr-only ml-auto self-center font-mono text-xs text-ink-faint lg:not-sr-only lg:ml-auto"
        >
          {visible.length} {visible.length === 1 ? "entry" : "entries"}
        </p>
      </div>

      <ul>
        {visible.map((project) => (
          <li
            key={project.name}
            className="grid gap-y-4 border-b border-ink-softrule py-8 md:grid-cols-[minmax(0,4fr)_minmax(0,6fr)] md:gap-x-10 md:py-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,6fr)_auto]"
          >
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink-faint">
                {project.year} · {project.category}
              </p>
              <h2 className="mt-2 font-display text-[clamp(1.9rem,3vw,2.8rem)] leading-[1.06] tracking-[-0.035em]">
                <a
                  href={projectUrl(project)}
                  target="_blank"
                  rel="noreferrer"
                  className="transition-colors hover:text-oxblood"
                >
                  {project.name}
                </a>
              </h2>
            </div>
            <div className="max-w-[65ch]">
              <p className="text-[17px] font-medium leading-snug lg:text-lg">
                {project.summary}
              </p>
              <p className="mt-2.5 text-ink-muted">{project.detail}</p>
              <p className="mt-4 font-mono text-xs text-ink-faint">
                {project.tech.join(" · ")}
              </p>
            </div>
            <div className="flex items-start gap-6 self-start md:col-start-2 lg:col-start-auto lg:min-w-24 lg:flex-col lg:items-end lg:gap-1">
              {project.site && (
                <ProjectLink
                  name={project.name}
                  href={project.site}
                  label={
                    project.category === "Publications" ? "Read" : "Website"
                  }
                />
              )}
              {project.repo && (
                <ProjectLink
                  name={project.name}
                  href={`${github}/${project.repo}`}
                  label="GitHub"
                />
              )}
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
