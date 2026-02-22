import { Reveal } from "@/components/animations/Reveal";
import { Section } from "@/components/ui/Section";
import { portfolioData } from "@/data/portfolio";

export function Experience() {
  return (
    <Section id="experience" title="Experience" subtitle="Recent roles and outcome-focused responsibilities.">
      <div className="relative grid gap-5 before:absolute before:left-3 before:top-2 before:h-[calc(100%-1rem)] before:w-px before:bg-border">
        {portfolioData.experience.map((item, index) => (
          <Reveal key={`${item.company}-${item.role}`} delay={index * 0.08}>
            <article className="relative ml-8 rounded-2xl border border-border bg-card/60 p-5">
              <span className="absolute -left-[2.18rem] top-6 h-4 w-4 rounded-full border border-accent bg-bg" />
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-lg font-semibold text-fg">{item.role}</h3>
                <span className="rounded-full border border-border px-3 py-1 text-xs text-fg/70">
                  {item.start} - {item.end}
                </span>
              </div>
              <p className="mt-1 text-sm text-accent">{item.company}</p>
              <ul className="mt-3 grid gap-2 text-sm text-fg/75">
                {item.bullets.map((bullet) => (
                  <li key={bullet} className="rounded-lg border border-border bg-bg/60 px-3 py-2">
                    {bullet}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
