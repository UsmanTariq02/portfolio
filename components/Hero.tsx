"use client";

import { m, useReducedMotion } from "framer-motion";
import { ArrowRight, Download, MapPin } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { Container } from "@/components/ui/Container";

export function Hero() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="home" className="relative overflow-hidden scroll-mt-24 pt-28 sm:pt-32">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-[32rem] w-[32rem] -translate-x-1/2 rounded-full bg-accent/25 blur-3xl" />
        <div className="absolute right-0 top-40 h-80 w-80 rounded-full bg-cyan-400/20 blur-3xl" />
        <div className="absolute inset-0 bg-soft-grid bg-[size:44px_44px] opacity-25" />
      </div>

      <Container className="pb-20">
        <m.div
          initial={prefersReducedMotion ? false : "hidden"}
          animate={prefersReducedMotion ? undefined : "show"}
          variants={{
            hidden: { opacity: 0, y: 16 },
            show: {
              opacity: 1,
              y: 0,
              transition: { staggerChildren: 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }
            }
          }}
          className="mx-auto flex max-w-4xl flex-col items-center text-center"
        >
          {!prefersReducedMotion ? (
            <>
              <m.div
                aria-hidden="true"
                className="absolute left-8 top-16 hidden rounded-full border border-border bg-card/70 px-3 py-1 text-xs text-fg/70 lg:block"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4.6, repeat: Infinity, ease: "easeInOut" }}
              >
                UX + Performance
              </m.div>
              <m.div
                aria-hidden="true"
                className="absolute right-10 top-28 hidden rounded-full border border-border bg-card/70 px-3 py-1 text-xs text-fg/70 lg:block"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
              >
                API + Product
              </m.div>
            </>
          ) : null}

          <m.p variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } }} className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-4 py-2 text-xs uppercase tracking-[0.22em] text-fg/75">
            <MapPin className="h-3.5 w-3.5" />
            {portfolioData.profile.location}
          </m.p>

          <m.h1 variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } }} className="text-balance text-4xl font-semibold tracking-tight text-fg sm:text-6xl">
            Building premium digital products with speed and precision.
          </m.h1>

          <m.p variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } }} className="mt-6 max-w-2xl text-base text-fg/70 sm:text-lg">
            I&apos;m {portfolioData.profile.name}, a {portfolioData.profile.title}. {portfolioData.profile.summary}
          </m.p>

          <m.div variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } }} className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <m.a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full border border-accent/50 bg-accent px-5 py-3 text-sm font-medium text-black transition hover:-translate-y-0.5 hover:shadow-glow"
              whileHover={prefersReducedMotion ? undefined : { y: -3, scale: 1.02 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
            >
              View Projects <ArrowRight className="h-4 w-4" />
            </m.a>
            <m.a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-5 py-3 text-sm font-medium text-fg transition hover:-translate-y-0.5 hover:border-accent/60"
              whileHover={prefersReducedMotion ? undefined : { y: -3, scale: 1.02 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
            >
              Let&apos;s Talk <Download className="h-4 w-4" />
            </m.a>
          </m.div>
        </m.div>
      </Container>
    </section>
  );
}
