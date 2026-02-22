"use client";

import { m, useReducedMotion } from "framer-motion";
import { Quote } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { Section } from "@/components/ui/Section";
import { portfolioData } from "@/data/portfolio";

export function Testimonials() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <Section id="testimonials" title="Testimonials" subtitle="What collaborators say about working together.">
      <div className="grid gap-4 md:grid-cols-3">
        {portfolioData.testimonials.map((item, index) => (
          <Reveal key={item.name} delay={index * 0.05}>
            <m.article
              whileHover={prefersReducedMotion ? undefined : { y: -6, rotateX: 1.2, rotateY: -1.2 }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
              className="relative overflow-hidden rounded-2xl border border-border bg-card/70 p-5 transition"
            >
              {!prefersReducedMotion ? (
                <m.div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 w-20 -skew-x-12 bg-white/10 blur-xl"
                  initial={{ x: "-160%" }}
                  whileHover={{ x: "680%" }}
                  transition={{ duration: 0.95, ease: "easeInOut" }}
                />
              ) : null}
              <Quote className="h-5 w-5 text-accent" />
              <p className="mt-3 text-sm text-fg/75">{item.quote}</p>
              <p className="mt-4 text-sm font-medium text-fg">{item.name}</p>
              <p className="text-xs text-fg/60">{item.role}</p>
            </m.article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
