"use client";

import { m, useReducedMotion } from "framer-motion";
import { Reveal } from "@/components/animations/Reveal";
import { Section } from "@/components/ui/Section";
import { portfolioData } from "@/data/portfolio";

export function Skills() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <Section id="skills" title="Tech Stack" subtitle="A practical stack for shipping robust user-facing systems.">
      <div className="grid gap-5 md:grid-cols-3">
        {portfolioData.skills.map((category, index) => (
          <Reveal key={category.title} delay={index * 0.08}>
            <article className="rounded-2xl border border-border bg-card/65 p-5">
              <h3 className="mb-4 text-lg font-semibold text-fg">{category.title}</h3>
              <div className="space-y-3">
                {category.items.map((item) => (
                  <div key={item.name}>
                    <div className="mb-1 flex items-center justify-between text-xs text-fg/75">
                      <span>{item.name}</span>
                      <span>{item.level ? `${item.level}%` : ""}</span>
                    </div>
                    <div className="h-2 rounded-full bg-bg/80">
                      <m.div
                        className="h-full rounded-full bg-gradient-to-r from-accent to-cyan-400"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${item.level ?? 70}%` }}
                        viewport={{ once: true, amount: 0.5 }}
                        transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.8, ease: "easeOut" }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
