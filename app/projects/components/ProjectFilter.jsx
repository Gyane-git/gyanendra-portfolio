"use client";

import { useMemo, useState } from "react";
import ProjectCard from "@/app/projects/components/ProjectCard";

export default function ProjectFilter({ projects }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const categories = useMemo(() => ["All", ...new Set(projects.map((item) => item.category))], [projects]);

  const filtered = useMemo(() => {
    return projects.filter((item) => {
      const matchesCategory = category === "All" || item.category === category;
      const input = search.toLowerCase();
      const matchesSearch =
        item.title.toLowerCase().includes(input) ||
        item.summary.toLowerCase().includes(input) ||
        item.stack.join(" ").toLowerCase().includes(input);
      return matchesCategory && matchesSearch;
    });
  }, [category, projects, search]);

  return (
    <div>
      <div className="glass-card p-5 flex flex-col md:flex-row gap-3 md:items-center md:justify-between">
        <input
          className="bg-white/5 border border-white/20 rounded-xl px-4 py-3 w-full md:max-w-md outline-none focus:border-cyan-300"
          placeholder="Search projects by name or tech stack"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
        <div className="flex flex-wrap gap-2">
          {categories.map((option) => (
            <button
              key={option}
              onClick={() => setCategory(option)}
              className={`px-3 py-2 rounded-full text-sm border transition ${
                category === option
                  ? "bg-cyan-400/20 border-cyan-300 text-cyan-100"
                  : "border-white/20 text-slate-300 hover:border-cyan-300"
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      <div className="grid-2 mt-6">
        {filtered.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="glass-card p-6 mt-6 text-center muted">No projects matched your current filter.</div>
      ) : null}
    </div>
  );
}
