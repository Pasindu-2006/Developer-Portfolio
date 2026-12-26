import { useEffect } from "react";
import { motion, useReducedMotion } from "motion/react";
import { categoryLabels } from "../data/content.js";
import { getProjectImage, isConfiguredUrl } from "../data/images.js";
import { GitHubIcon } from "./SocialIcons.jsx";

/**
 * Project overview modal with blurred backdrop.
 */
export default function ProjectModal({ project, projects = [], onSelect, onClose }) {
  const reduce = useReducedMotion();

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  if (!project) return null;
  const imageSrc = getProjectImage(project.image);
  const hasRepo = isConfiguredUrl(project.githubUrl);
  const hasDemo = isConfiguredUrl(project.liveUrl);
  const currentIndex = projects.findIndex((item) => item.id === project.id);
  const prevProject = currentIndex > 0 ? projects[currentIndex - 1] : null;
  const nextProject =
    currentIndex >= 0 && currentIndex < projects.length - 1 ? projects[currentIndex + 1] : null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22 }}
      className="fixed inset-0 z-[80] flex items-end justify-center sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`${project.name} — project overview`}
    >
      {/* Blurred backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-slate-950/55 backdrop-blur-md"
        aria-hidden="true"
      />

      {/* Panel */}
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 40, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={reduce ? undefined : { opacity: 0, y: 30, scale: 0.97 }}
        transition={{ type: "spring", stiffness: 320, damping: 30 }}
        className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl border border-line bg-surface-3 shadow-2xl shadow-black/30 sm:rounded-3xl"
      >
        {/* Header image */}
        <div className="relative aspect-[16/8] overflow-hidden">
          <img
            src={imageSrc}
            alt={`${project.name} — project preview`}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface-3 via-surface-3/15 to-transparent" />
          <button
            type="button"
            onClick={onClose}
            autoFocus
            aria-label="Close project overview"
            className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-slate-950/75 text-white backdrop-blur transition-transform duration-200 hover:scale-105"
          >
            <span className="material-symbols-rounded text-[20px]">close</span>
          </button>
          <span className="absolute bottom-4 left-5 inline-flex items-center gap-1.5 rounded-full border border-line bg-surface-3/90 px-3 py-1.5 text-xs font-semibold text-accent backdrop-blur">
            <span className="material-symbols-rounded text-[14px]">label</span>
            {categoryLabels[project.category] ?? project.category}
          </span>
          {project.featured && (
            <span className="bg-blue-gradient absolute bottom-4 right-5 inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold text-white shadow-sm shadow-blue-600/30">
              <span className="material-symbols-rounded text-[14px]">star</span>
              Featured
            </span>
          )}
        </div>

        {/* Body */}
        <div className="p-6 sm:p-8">
          <h3 className="font-display text-2xl font-bold tracking-tight text-ink">
            {project.name}
          </h3>

          <h4 className="mt-6 font-mono text-[11px] font-semibold uppercase tracking-widest text-faint">
            Project Overview
          </h4>
          <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-base">
            {project.overview ?? project.description}
          </p>

          {project.highlights && project.highlights.length > 0 && (
            <>
              <h4 className="mt-6 font-mono text-[11px] font-semibold uppercase tracking-widest text-faint">
                Project Highlights
              </h4>
              <ul className="mt-2.5 space-y-2">
                {project.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-2 text-sm text-ink-soft">
                    <span className="material-symbols-rounded mt-0.5 text-[17px] text-accent">
                      check_circle
                    </span>
                    {highlight}
                  </li>
                ))}
              </ul>
            </>
          )}

          <h4 className="mt-6 font-mono text-[11px] font-semibold uppercase tracking-widest text-faint">
            Technologies Used
          </h4>
          <ul className="mt-2.5 flex flex-wrap gap-1.5">
            {project.technologies.map((tech) => (
              <li
                key={tech}
                className="rounded-md border border-line bg-surface-2 px-2.5 py-1 text-xs font-medium text-ink-soft"
              >
                {tech}
              </li>
            ))}
          </ul>

          {/* Actions & Prev/Next */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-6">
            <div className="flex flex-wrap items-center gap-2.5">
              {hasRepo ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-blue-gradient inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-blue-600/25 transition-all duration-200 hover:brightness-110 active:scale-[0.98]"
                >
                  <GitHubIcon className="h-4 w-4" />
                  View on GitHub
                </a>
              ) : (
                <span
                  aria-disabled="true"
                  title="Add repository URL in src/data/content.js"
                  className="inline-flex cursor-not-allowed items-center gap-2 rounded-xl border border-line bg-surface-2 px-4 py-2.5 text-sm font-medium text-faint"
                >
                  <GitHubIcon className="h-4 w-4 opacity-60" />
                  Repository Soon
                </span>
              )}
              {hasDemo && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-line bg-surface-2 px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-ink/20"
                >
                  <span className="material-symbols-rounded text-[18px]">open_in_new</span>
                  Live Demo
                </a>
              )}
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-surface-2 px-4 py-2.5 text-sm font-semibold text-ink-soft transition-colors hover:text-ink"
              >
                <span className="material-symbols-rounded text-[18px]">close</span>
                Close
              </button>
            </div>

            {projects.length > 1 && onSelect && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={!prevProject}
                  onClick={() => prevProject && onSelect(prevProject)}
                  aria-label="Previous project"
                  className="inline-flex items-center gap-1 rounded-xl border border-line bg-surface-2 px-3 py-2 text-xs font-semibold text-ink-soft transition-colors hover:border-accent/40 hover:text-ink disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <span className="material-symbols-rounded text-[16px]">arrow_back</span>
                  Prev
                </button>
                <button
                  type="button"
                  disabled={!nextProject}
                  onClick={() => nextProject && onSelect(nextProject)}
                  aria-label="Next project"
                  className="inline-flex items-center gap-1 rounded-xl border border-line bg-surface-2 px-3 py-2 text-xs font-semibold text-ink-soft transition-colors hover:border-accent/40 hover:text-ink disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Next
                  <span className="material-symbols-rounded text-[16px]">arrow_forward</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
