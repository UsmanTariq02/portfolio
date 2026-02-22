"use client";

import { CheckCircle2, Github, Linkedin, Mail } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Reveal } from "@/components/animations/Reveal";
import { Section } from "@/components/ui/Section";
import { portfolioData } from "@/data/portfolio";

type ContactState = {
  name: string;
  email: string;
  message: string;
};

export function Contact() {
  const [form, setForm] = useState<ContactState>({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Partial<ContactState>>({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  function validate(values: ContactState) {
    const next: Partial<ContactState> = {};
    if (!values.name.trim()) next.name = "Name is required";
    if (!/^\S+@\S+\.\S+$/.test(values.email)) next.email = "Valid email is required";
    if (values.message.trim().length < 10) next.message = "Message must be at least 10 characters";
    return next;
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validation = validate(form);
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    setLoading(true);
    setSubmitted(false);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });

      if (!res.ok) throw new Error("Request failed");
      setSubmitted(true);
      setForm({ name: "", email: "", message: "" });
    } catch {
      window.location.href = `mailto:${portfolioData.profile.email}?subject=Portfolio Inquiry from ${encodeURIComponent(
        form.name
      )}&body=${encodeURIComponent(form.message)}%0A%0AFrom:%20${encodeURIComponent(form.email)}`;
    } finally {
      setLoading(false);
    }
  }

  return (
    <Section id="contact" title="Contact" subtitle="Tell me about your product, timeline, and goals.">
      <div className="grid gap-6 lg:grid-cols-2">
        <Reveal>
          <form onSubmit={onSubmit} className="space-y-4 rounded-2xl border border-border bg-card/70 p-5">
            <label className="grid gap-1 text-sm">
              <span className="text-fg/75">Name</span>
              <input
                value={form.name}
                onChange={(event) => setForm((prev) => ({ ...prev, name: event.target.value }))}
                className="h-11 rounded-xl border border-border bg-bg/80 px-3 outline-none transition focus:border-accent"
                placeholder="Your full name"
                name="name"
                aria-invalid={!!errors.name}
              />
              {errors.name ? <span className="text-xs text-rose-400">{errors.name}</span> : null}
            </label>

            <label className="grid gap-1 text-sm">
              <span className="text-fg/75">Email</span>
              <input
                value={form.email}
                onChange={(event) => setForm((prev) => ({ ...prev, email: event.target.value }))}
                className="h-11 rounded-xl border border-border bg-bg/80 px-3 outline-none transition focus:border-accent"
                placeholder="you@company.com"
                name="email"
                type="email"
                aria-invalid={!!errors.email}
              />
              {errors.email ? <span className="text-xs text-rose-400">{errors.email}</span> : null}
            </label>

            <label className="grid gap-1 text-sm">
              <span className="text-fg/75">Message</span>
              <textarea
                value={form.message}
                onChange={(event) => setForm((prev) => ({ ...prev, message: event.target.value }))}
                className="min-h-32 rounded-xl border border-border bg-bg/80 px-3 py-2 outline-none transition focus:border-accent"
                placeholder="What are you building?"
                name="message"
                aria-invalid={!!errors.message}
              />
              {errors.message ? <span className="text-xs text-rose-400">{errors.message}</span> : null}
            </label>

            <button
              type="submit"
              disabled={loading}
              className="inline-flex h-11 items-center justify-center rounded-full border border-accent/40 bg-accent px-5 text-sm font-medium text-black transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {loading ? "Sending..." : "Send Message"}
            </button>

            {submitted ? (
              <p className="inline-flex items-center gap-2 text-sm text-success">
                <CheckCircle2 className="h-4 w-4" /> Message sent successfully.
              </p>
            ) : null}
          </form>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="rounded-2xl border border-border bg-card/60 p-5">
            <h3 className="text-lg font-semibold text-fg">Connect</h3>
            <p className="mt-2 text-sm text-fg/75">
              Prefer direct contact? Reach out via email or socials.
            </p>
            <div className="mt-5 grid gap-3 text-sm">
              <a
                href={portfolioData.profile.socials[0]?.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-bg/70 px-3 py-2 text-fg/80 transition hover:border-accent/60"
              >
                <Github className="h-4 w-4" /> GitHub
              </a>
              <a
                href={portfolioData.profile.socials[1]?.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-bg/70 px-3 py-2 text-fg/80 transition hover:border-accent/60"
              >
                <Linkedin className="h-4 w-4" /> LinkedIn
              </a>
              <a
                href={`mailto:${portfolioData.profile.email}`}
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-bg/70 px-3 py-2 text-fg/80 transition hover:border-accent/60"
              >
                <Mail className="h-4 w-4" /> {portfolioData.profile.email}
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
