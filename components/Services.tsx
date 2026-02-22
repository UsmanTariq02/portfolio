"use client";

import { m, useReducedMotion } from "framer-motion";
import { Reveal } from "@/components/animations/Reveal";
import { Section } from "@/components/ui/Section";
import { portfolioData } from "@/data/portfolio";
import { getIcon } from "@/lib/icons";

export function Services() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <Section
      id="services"
      title="Services"
      subtitle="Capabilities that cover discovery, delivery, and scale."
    >
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {portfolioData.services.map((service, index) => {
          const Icon = getIcon(service.icon);
          return (
            <Reveal key={service.title} delay={index * 0.05}>
              <m.article
                whileHover={
                  prefersReducedMotion
                    ? undefined
                    : { y: -6, rotateX: 1.5, rotateY: -1.5, transition: { duration: 0.2 } }
                }
                className="group rounded-2xl border border-border bg-card/60 p-6 transition duration-300 hover:border-accent/65 hover:shadow-glow"
              >
                <span className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-bg/70 text-accent transition group-hover:scale-105">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="text-lg font-medium text-fg">{service.title}</h3>
                <p className="mt-2 text-sm text-fg/70">{service.description}</p>
              </m.article>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
