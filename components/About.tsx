import { Reveal } from "@/components/animations/Reveal";
import { Section } from "@/components/ui/Section";
import { portfolioData } from "@/data/portfolio";

export function About() {
  return (
    <Section id="about" title="About" subtitle="A product-focused engineer blending systems thinking with clean execution.">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {portfolioData.stats.map((stat, index) => (
          <Reveal key={stat.label} delay={index * 0.05}>
            <article className="rounded-2xl border border-border bg-card/70 p-6 backdrop-blur-md transition hover:-translate-y-1 hover:border-accent/55">
              <p className="text-3xl font-semibold text-fg">{stat.value}</p>
              <p className="mt-2 text-sm text-fg/70">{stat.label}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
