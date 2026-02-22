"use client";

import Image from "next/image";
import { AnimatePresence, m } from "framer-motion";
import { X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Reveal } from "@/components/animations/Reveal";
import { Section } from "@/components/ui/Section";
import { portfolioData } from "@/data/portfolio";
import type { Project } from "@/lib/types";

export function Projects() {
  const categories = useMemo(
    () => ["All", ...Array.from(new Set(portfolioData.projects.map((project) => project.category)))],
    []
  );
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const filtered = useMemo(
    () =>
      selectedCategory === "All"
        ? portfolioData.projects
        : portfolioData.projects.filter((project) => project.category === selectedCategory),
    [selectedCategory]
  );

  useEffect(() => {
    if (!activeProject) return;
    function onEsc(event: KeyboardEvent) {
      if (event.key === "Escape") setActiveProject(null);
    }

    window.addEventListener("keydown", onEsc);
    return () => window.removeEventListener("keydown", onEsc);
  }, [activeProject]);

  return (
    <Section id="projects" title="Featured Projects" subtitle="A selection of products with measurable impact.">
      <div className="mb-6 flex flex-wrap gap-2">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setSelectedCategory(category)}
            className={`rounded-full border px-4 py-2 text-xs font-medium uppercase tracking-wide transition ${
              selectedCategory === category
                ? "border-accent/70 bg-accent/20 text-fg"
                : "border-border bg-card/60 text-fg/70 hover:border-accent/50"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        {filtered.map((project, index) => (
          <Reveal key={project.title} delay={index * 0.06}>
            <m.article
              whileHover={{ y: -6, scale: 1.01 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card/70 p-4 backdrop-blur-md transition duration-300 hover:border-accent/60"
            >
              <div className="relative h-44 overflow-hidden rounded-xl border border-border">
                <Image
                  src={project.image}
                  alt={`${project.title} preview`}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
                <m.div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 w-24 -skew-x-12 bg-white/15 blur-xl"
                  initial={{ x: "-140%" }}
                  whileHover={{ x: "620%" }}
                  transition={{ duration: 0.9, ease: "easeInOut" }}
                />
              </div>
              <div className="pt-4">
                <h3 className="text-xl font-semibold text-fg">{project.title}</h3>
                <p className="mt-2 text-sm text-fg/70">{project.description}</p>
                <p className="mt-3 text-sm text-accent">{project.metrics}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.tech.map((tag) => (
                    <span key={tag} className="rounded-full border border-border bg-bg/70 px-2.5 py-1 text-xs text-fg/75">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="mt-4 flex items-center gap-3">
                  <p className="text-xs text-fg/60">{project.category}</p>
                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    className="ml-auto rounded-full border border-border bg-bg/70 px-3 py-1 text-xs text-fg/80 hover:border-accent/60"
                  >
                    Details
                  </button>
                </div>
              </div>
            </m.article>
          </Reveal>
        ))}
      </div>

      <AnimatePresence>
        {activeProject ? (
          <m.div
            className="fixed inset-0 z-[80] grid place-items-center bg-black/70 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
            aria-modal="true"
            role="dialog"
            aria-label="Project details"
          >
            <m.div
              className="w-full max-w-2xl rounded-2xl border border-border bg-bg p-6"
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(event) => event.stopPropagation()}
            >
              <div className="mb-4 flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-accent">{activeProject.category}</p>
                  <h3 className="mt-1 text-2xl font-semibold text-fg">{activeProject.title}</h3>
                  <p className="mt-2 text-sm text-fg/75">{activeProject.role}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  className="rounded-full border border-border p-2 text-fg/75 hover:text-fg"
                  aria-label="Close project details"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="relative mb-4 h-52 overflow-hidden rounded-xl border border-border">
                <Image
                  src={activeProject.image}
                  alt={`${activeProject.title} detail image`}
                  fill
                  sizes="(min-width: 1024px) 768px, 100vw"
                  className="object-cover"
                />
              </div>

              <p className="text-sm text-fg/75">{activeProject.description}</p>
              <p className="mt-3 text-sm font-medium text-accent">{activeProject.metrics}</p>

              <ul className="mt-4 grid gap-2 text-sm text-fg/75">
                {activeProject.highlights.map((item) => (
                  <li key={item} className="rounded-lg border border-border bg-card/50 px-3 py-2">
                    {item}
                  </li>
                ))}
              </ul>
            </m.div>
          </m.div>
        ) : null}
      </AnimatePresence>
    </Section>
  );
}
