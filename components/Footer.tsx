import { portfolioData } from "@/data/portfolio";
import { Container } from "@/components/ui/Container";

export function Footer() {
  return (
    <footer className="border-t border-border py-8">
      <Container className="flex flex-col items-center justify-between gap-2 text-sm text-fg/60 sm:flex-row">
        <p>
          © {new Date().getFullYear()} {portfolioData.profile.name}. All rights reserved.
        </p>
        <p>Built with Next.js, TypeScript, Tailwind, and Framer Motion.</p>
      </Container>
    </footer>
  );
}
