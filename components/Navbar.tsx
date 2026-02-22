"use client";

import clsx from "clsx";
import { AnimatePresence, m } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { sectionIds } from "@/data/portfolio";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { Container } from "@/components/ui/Container";

const linkLabel: Record<(typeof sectionIds)[number], string> = {
  home: "Home",
  about: "About",
  services: "Services",
  projects: "Projects",
  experience: "Experience",
  skills: "Skills",
  testimonials: "Testimonials",
  contact: "Contact"
};

export function Navbar() {
  const [active, setActive] = useState<(typeof sectionIds)[number]>("home");
  const [open, setOpen] = useState(false);

  const links = useMemo(
    () => sectionIds.map((id) => ({ id, label: linkLabel[id] })),
    []
  );

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target.id) {
          setActive(visible[0].target.id as (typeof sectionIds)[number]);
        }
      },
      {
        rootMargin: "-40% 0px -45% 0px",
        threshold: [0.2, 0.4, 0.7]
      }
    );

    sectionIds.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    function onEsc(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    window.addEventListener("keydown", onEsc);
    return () => window.removeEventListener("keydown", onEsc);
  }, [open]);

  function scrollToId(id: string) {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
      setOpen(false);
    }
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/60 bg-bg/75 backdrop-blur-xl">
      <Container className="flex h-16 items-center justify-between">
        <m.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
          className="text-left text-sm font-semibold tracking-[0.15em] text-fg"
          onClick={() => scrollToId("home")}
        >
          MUT
        </m.button>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
          {links.map((link) => {
            const isActive = active === link.id;
            return (
              <m.button
                whileHover={{ y: -1 }}
                key={link.id}
                onClick={() => scrollToId(link.id)}
                className={clsx(
                  "relative rounded-full px-4 py-2 text-sm transition-colors",
                  isActive ? "text-fg" : "text-fg/65 hover:text-fg"
                )}
                aria-current={isActive ? "page" : undefined}
              >
                {link.label}
                {isActive ? (
                  <m.span
                    layoutId="nav-indicator"
                    className="absolute inset-0 -z-10 rounded-full border border-border bg-card"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  />
                ) : null}
              </m.button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card/70 text-fg md:hidden"
            onClick={() => setOpen((prev) => !prev)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label="Toggle mobile menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </Container>

      <AnimatePresence>
        {open ? (
          <m.div
            id="mobile-menu"
            key="mobile-nav"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="border-t border-border/60 bg-bg/95 px-4 pb-5 pt-3 backdrop-blur-xl md:hidden"
          >
            <Container className="px-0">
              <nav className="grid gap-1" aria-label="Mobile navigation">
                {links.map((link) => (
                  <button
                    key={link.id}
                    onClick={() => scrollToId(link.id)}
                    className={clsx(
                      "rounded-xl px-3 py-2 text-left text-sm",
                      active === link.id ? "bg-card text-fg" : "text-fg/70"
                    )}
                  >
                    {link.label}
                  </button>
                ))}
              </nav>
            </Container>
          </m.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
