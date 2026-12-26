import { motion, useReducedMotion } from "motion/react";
import { navLinks, personal, socials } from "../data/content.js";
import { isConfiguredUrl } from "../data/images.js";
import { SocialIcon } from "./SocialIcons.jsx";

const FOCUS_AREAS = [
  { label: "DevOps & Cloud", target: "skills" },
  { label: "CI/CD Automation", target: "tools" },
  { label: "React & Tailwind CSS", target: "projects" },
  { label: "Cybersecurity", target: "about" },
];

export default function Footer() {
  const reduce = useReducedMotion();
  const year = new Date().getFullYear();

  const scrollTo = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });

  return (
    <footer
      className="relative border-t border-line bg-surface-2/60"
      aria-label="Footer"
    >
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand & summary */}
          <div className="space-y-3.5">
            <button
              type="button"
              onClick={() => scrollTo("home")}
              className="group flex items-center gap-2.5"
              aria-label="Back to top"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-ink font-mono text-xs font-bold text-surface transition-transform duration-200 group-hover:scale-105">
                {personal.initials}
              </span>
              <span className="font-display text-base font-bold tracking-tight text-ink">
                {personal.name}
                <span className="text-violet-dot">.</span>
              </span>
            </button>

            <p className="text-xs leading-relaxed text-muted">
              {personal.title}
            </p>

            <p className="flex items-center gap-1.5 text-xs text-faint">
              <span className="material-symbols-rounded text-[15px] text-accent">location_on</span>
              {personal.location}
            </p>

            {/* Social icons */}
            <div className="flex items-center gap-2 pt-1">
              {socials.map((s) => {
                const configured = isConfiguredUrl(s.url);
                if (!configured) {
                  return (
                    <span
                      key={s.id}
                      role="link"
                      aria-disabled="true"
                      tabIndex={0}
                      title={`${s.label} — add profile URL in src/data/content.js`}
                      aria-label={`${s.label} profile coming soon`}
                      className="flex h-8 w-8 cursor-not-allowed items-center justify-center rounded-lg border border-line bg-surface-3/60 text-faint opacity-60"
                    >
                      <SocialIcon id={s.icon} className="h-4 w-4" />
                    </span>
                  );
                }
                return (
                  <a
                    key={s.id}
                    href={s.url}
                    target={s.url.startsWith("mailto") ? undefined : "_blank"}
                    rel="noreferrer"
                    aria-label={`${personal.name} on ${s.label}`}
                    title={s.label}
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-line bg-surface-3 text-ink-soft transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/40 hover:text-ink"
                  >
                    <SocialIcon id={s.icon} className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick links */}
          <nav aria-label="Footer navigation">
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-widest text-faint">
              Navigation
            </h3>
            <ul className="mt-3.5 space-y-2">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => scrollTo(link.id)}
                    className="text-xs text-muted transition-colors hover:text-accent"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* Focus Areas */}
          <div>
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-widest text-faint">
              Focus Areas
            </h3>
            <ul className="mt-3.5 space-y-2">
              {FOCUS_AREAS.map((item) => (
                <li key={item.label}>
                  <button
                    type="button"
                    onClick={() => scrollTo(item.target)}
                    className="inline-flex items-center gap-1.5 text-xs text-muted transition-colors hover:text-accent"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info & back to top button */}
          <div className="space-y-3">
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-widest text-faint">
              Direct Contact
            </h3>

            <a
              href={`mailto:${personal.email}`}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-ink transition-colors hover:text-accent"
            >
              <span className="material-symbols-rounded text-[15px] text-accent">mail</span>
              <span className="truncate">{personal.email}</span>
            </a>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => scrollTo("home")}
                className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-line bg-surface-3 px-3.5 text-xs font-medium text-ink-soft transition-colors hover:border-accent/35 hover:text-ink"
              >
                <span className="material-symbols-rounded text-[15px]">arrow_upward</span>
                Back to top
              </button>
            </div>
          </div>
        </div>

        {/* Bottom copyright line */}
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-line pt-5 text-xs text-faint sm:flex-row">
          <p>
            © {year} {personal.name}. All rights reserved.
          </p>
          {/*<motion.p*/}
          {/*  initial={reduce ? false : { opacity: 0 }}*/}
          {/*  whileInView={{ opacity: 1 }}*/}
          {/*  viewport={{ once: true }}*/}
          {/*  className="flex items-center gap-1.5"*/}
          {/*>*/}
          {/*  /!*Built with React, Tailwind CSS &amp; Motion*!/*/}
          {/*  <span className="material-symbols-rounded text-[14px] text-accent">code</span>*/}
          {/*</motion.p>*/}
        </div>
      </div>
    </footer>
  );
}
