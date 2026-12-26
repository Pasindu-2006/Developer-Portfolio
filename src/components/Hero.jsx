import { motion, useReducedMotion } from "motion/react";
import { personal } from "../data/content.js";
import { ToolBrandIcon } from "./BrandIcons.jsx";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.06 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

export default function Hero() {
  const reduce = useReducedMotion();

  const scrollTo = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden pt-24 pb-12 sm:pt-28 sm:pb-14"
      aria-label="Introduction"
    >
      {/* Subtle ambient light */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_65%_55%_at_50%_20%,black,transparent)]" />
        <motion.div
          animate={reduce ? undefined : { x: [0, 30, 0], y: [0, -20, 0] }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-24 left-1/4 h-80 w-80 rounded-full bg-electric-500/8 blur-[110px] dark:bg-electric-500/18"
        />
        <motion.div
          animate={reduce ? undefined : { x: [0, -30, 0], y: [0, 20, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-12 right-1/4 h-72 w-72 rounded-full bg-violet-glow/8 blur-[110px] dark:bg-violet-glow/16"
        />
      </div>

      {/* Main centered copy */}
      <div className="relative mx-auto w-full max-w-4xl px-5 text-center sm:px-8">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="flex flex-col items-center"
        >
          {/* Top pill badge */}
          <motion.div variants={item}>
            <span className="inline-flex max-w-full flex-wrap items-center justify-center gap-2 rounded-full border border-accent/25 bg-surface-3 px-4 py-1.5 text-xs font-medium text-muted shadow-[0_4px_16px_-6px_rgba(37,99,235,0.18)] dark:shadow-none">
              <span className="bg-blue-gradient h-2 w-2 rounded-full" aria-hidden="true" />
              <span>{personal.badgeText}</span>
            </span>
          </motion.div>

          {/* Main Display Name */}
          <motion.h1
            variants={item}
            className="mt-7 font-display text-[clamp(2.5rem,7vw,4.5rem)] font-bold leading-[1.06] tracking-[-0.035em] text-ink"
          >
            {personal.firstName}{" "}
            <span className="text-blue-gradient">
              {personal.name.replace(`${personal.firstName} `, "")}
            </span>
            <span className="text-violet-dot">.</span>
          </motion.h1>

          {/* Monospace Blue Role Line */}
          <motion.p
            variants={item}
            className="mt-4 font-mono text-xs font-medium leading-relaxed text-accent sm:text-[15px]"
          >
            {personal.title}
          </motion.p>

          {/* Welcome Introduction */}
          <motion.p
            variants={item}
            className="mt-6 max-w-2xl text-[15px] leading-[1.75] text-muted sm:text-[17px]"
          >
            {personal.intro}
          </motion.p>

          {/* Primary Actions */}
          <motion.div
            variants={item}
            className="mt-9 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row"
          >
            <button
              type="button"
              onClick={() => scrollTo("projects")}
              className="bg-blue-gradient group inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_28px_-8px_rgba(37,99,235,0.5)] transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110 active:scale-[0.98] sm:w-auto"
            >
              Explore My Projects
              <span className="material-symbols-rounded text-[18px] transition-transform duration-200 group-hover:translate-x-0.5">
                arrow_forward
              </span>
            </button>
            <button
              type="button"
              onClick={() => scrollTo("contact")}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-line bg-surface-3 px-6 py-3.5 text-sm font-semibold text-ink shadow-xs transition-all duration-200 hover:border-ink/20 hover:bg-surface-2 hover:-translate-y-0.5 active:scale-[0.98] sm:w-auto"
            >
              <span className="material-symbols-rounded text-[18px] text-ink-soft">mail</span>
              Contact Me
            </button>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom Core Stack Strip — wider container so all 8 items sit on one single row on desktop */}
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="relative mx-auto mt-14 w-full max-w-6xl px-5 sm:mt-16 sm:px-8"
      >
        <div className="border-t border-line pt-7">
          <div className="flex flex-col items-center justify-center gap-x-6 gap-y-3 xl:flex-row">
            <span className="shrink-0 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-faint">
              Core Stack
            </span>
            <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2.5 lg:gap-x-6">
              {personal.coreStack.map((tech) => (
                <li
                  key={tech.label}
                  className="inline-flex items-center gap-2 whitespace-nowrap text-[13px] font-medium text-muted transition-colors hover:text-ink"
                >
                  <ToolBrandIcon name={tech.label} id={tech.label} className="h-4 w-4 shrink-0" />
                  {tech.label}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
