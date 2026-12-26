import { motion, useReducedMotion } from "motion/react";

/**
 * Reusable section heading with clean monospace eyebrow, crisp display title
 * (with optional blue-gradient highlight phrase), and subtitle.
 */
export default function SectionTitle({
  eyebrow,
  title,
  highlight,
  description,
  align = "center",
}) {
  const reduce = useReducedMotion();
  const alignCls = align === "center" ? "items-center text-center" : "items-start text-left";

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-70px" }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`flex flex-col gap-3.5 ${alignCls}`}
    >
      <span className="inline-flex items-center gap-2 rounded-full border border-accent/20 bg-surface-3 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-accent shadow-2xs">
        <span className="bg-blue-gradient h-2 w-2 rounded-full" aria-hidden="true" />
        {eyebrow}
      </span>
      <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
        {title}
        {highlight ? (
          <>
            {" "}
            <span className="text-blue-gradient">{highlight}</span>
          </>
        ) : null}
        <span className="text-violet-dot">.</span>
      </h2>
      {description && (
        <p className="max-w-2xl text-base leading-relaxed text-muted">{description}</p>
      )}
    </motion.div>
  );
}
