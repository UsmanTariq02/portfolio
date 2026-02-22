import type { PropsWithChildren } from "react";
import clsx from "clsx";
import { Container } from "@/components/ui/Container";

type SectionProps = PropsWithChildren<{
  id: string;
  title: string;
  subtitle?: string;
  className?: string;
}>;

export function Section({ id, title, subtitle, className, children }: SectionProps) {
  return (
    <section id={id} className={clsx("scroll-mt-28 py-16 sm:py-24", className)}>
      <Container>
        <div className="mb-10 max-w-2xl">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.22em] text-accent">{id}</p>
          <h2 className="text-3xl font-semibold tracking-tight text-fg sm:text-4xl">{title}</h2>
          {subtitle ? <p className="mt-3 text-base text-fg/75">{subtitle}</p> : null}
        </div>
        {children}
      </Container>
    </section>
  );
}
