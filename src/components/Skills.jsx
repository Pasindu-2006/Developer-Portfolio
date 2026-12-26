import { motion, useReducedMotion } from "motion/react";
import { skillCategories } from "../data/content.js";
import SectionTitle from "./SectionTitle.jsx";

export default function Skills() {
  const reduce = useReducedMotion();

  return (
    <section
      id="skills"
      className="relative scroll-mt-24 overflow-hidden py-20 sm:py-24"
      aria-label="Technical skills"
    >
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <SectionTitle
          eyebrow="Technical Skills"
          title="Tools & technologies"
          highlight="I work with"
          description="A categorized view of my current stack across DevOps, programming, frontend, tooling, and security — no inflated percentages, just the tools I actually build with."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((cat, i) => (
            <motion.article
              key={cat.id}
              initial={reduce ? false : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.45, delay: (i % 3) * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="group relative flex flex-col rounded-2xl border border-line bg-surface-3 p-6 shadow-[0_8px_28px_-14px_rgba(15,23,42,0.08)] transition-all duration-300 hover:-translate-y-1 hover:border-accent/35 hover:shadow-lg hover:shadow-blue-600/5 dark:shadow-none"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-soft text-accent transition-transform duration-300 group-hover:scale-105">
                  <span className="material-symbols-rounded text-[22px]">{cat.icon}</span>
                </span>
                <span className="font-mono text-[11px] font-medium text-faint">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>

              <h3 className="mt-4 font-display text-lg font-bold text-ink">{cat.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{cat.description}</p>

              <ul className="mt-5 flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-lg border border-line bg-surface-2 px-2.5 py-1 text-xs font-medium text-ink-soft transition-colors duration-200 hover:border-accent/35 hover:text-ink"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}

          {/* Closing card */}
          <motion.article
            initial={reduce ? false : { opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.45, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="bg-blue-wash relative flex flex-col justify-between overflow-hidden rounded-2xl border border-accent/25 p-6"
          >
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-blue-gradient"
              aria-hidden="true"
            />
            <div>
              <span className="bg-blue-gradient flex h-11 w-11 items-center justify-center rounded-xl text-white shadow-md shadow-blue-600/25">
                <span className="material-symbols-rounded text-[22px]">rocket_launch</span>
              </span>
              <h3 className="mt-4 font-display text-lg font-bold text-ink">Always learning</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Deepening my practical experience across containerized deployments, CI/CD
                automation, DevSecOps, and responsive frontend engineering.
              </p>
            </div>
            <a
              href="#projects"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent transition-colors hover:text-accent-hover"
            >
              See it in my projects
              <span className="material-symbols-rounded text-[17px]">arrow_forward</span>
            </a>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
