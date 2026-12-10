"use client";

import { useState } from "react";
import { Discipline, Project } from "@/data/projects";

type FilterOption = "all" | Discipline;

export default function WorkShowcase({ projects }: { projects: Project[] }) {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("all");
  const filters: FilterOption[] = ["all", "physics", "code", "art"];

  const filteredProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((p) => p.disciplines.includes(activeFilter));

  return (
    <section id="work" className="py-12">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <h2 className="text-2xl font-semibold tracking-tight text-zinc-100">
          Selected Work
        </h2>
        <div className="flex flex-wrap gap-2" role="tablist">
          {filters.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`rounded-full border px-4 py-1.5 font-mono text-xs uppercase tracking-wider transition ${
                  isActive
                    ? "border-sky-400 bg-sky-400/15 text-sky-300"
                    : "border-white/15 bg-white/5 text-zinc-400 hover:border-white/30 hover:text-zinc-200"
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {filteredProjects.map((project) => (
          <article
            key={project.id}
            className="group rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-md transition hover:border-sky-400/40 hover:bg-white/[0.06]"
          >
            <div className="mb-3 flex items-center justify-between font-mono text-xs text-zinc-400">
              <span className="uppercase tracking-wider text-sky-300">
                {project.disciplines.join(" • ")}
              </span>
              <span>{project.year}</span>
            </div>
            <h3 className="mb-2 text-xl font-medium text-zinc-100 group-hover:text-sky-200">
              {project.title}
            </h3>
            <p className="text-sm leading-relaxed text-zinc-400">
              {project.summary}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
