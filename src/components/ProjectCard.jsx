import { motion, useReducedMotion } from "motion/react";
import { categoryLabels } from "../data/content.js";
import { getProjectImage, isConfiguredUrl } from "../data/images.js";
import { GitHubIcon } from "./SocialIcons.jsx";

export default function ProjectCard({ project, onOpen }) {
  const reduce = useReducedMotion();
  const imageSrc = getProjectImage(project.image);
  const hasRepo = isConfiguredUrl(project.githubUrl);
  const hasDemo = isConfiguredUrl(project.liveUrl);

  return (
    <motion.article
      layout
      initial={reduce ? false : { opacity: 0, scale: 0.96, y: 16 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={reduce ? undefined : { opacity: 0, scale: 0.96, y: 16 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-surface-3 shadow-[0_8px_30px_-14px_rgba(15,23,42,0.08)] transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-xl hover:shadow-blue-600/8 dark:shadow-none"
    >
      {/* Cover */}
      <button
        type="button"
        onClick={onOpen}
        aria-label={`View ${project.name} overview`}
        className="relative block aspect-[16/9] w-full cursor-pointer overflow-hidden text-left"
      >
        <img
          src={imageSrc}
          alt={`${project.name} — project preview`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/45" />
        <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full border border-white/20 bg-slate-950/75 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur">
          <span className="material-symbols-rounded text-[13px]">label</span>
          {categoryLabels[project.category] ?? project.category}
        </span>
        {project.featured && (
          <span className="bg-blue-gradient absolute top-3 right-3 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold text-white shadow-sm shadow-blue-600/30">
            <span className="material-symbols-rounded text-[13px]">star</span>
            Featured
          </span>
        )}
        <span className="absolute inset-0 flex items-center justify-center bg-slate-950/35 opacity-0 backdrop-blur-[2px] transition-opacity duration-300 group-hover:opacity-100">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-surface-3 px-4 py-2 text-xs font-semibold text-ink shadow-lg">
            <span className="material-symbols-rounded text-[16px] text-accent">visibility</span>
            View Overview
          </span>
        </span>
      </button>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="font-display text-lg leading-snug font-bold text-ink transition-colors group-hover:text-accent">
          <button type="button" onClick={onOpen} className="text-left">
            {project.name}
          </button>
        </h3>

        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{project.description}</p>

        {/* Tech badges */}
        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies used">
          {project.technologies.map((tech) => (
            <li
              key={tech}
              className="rounded-md border border-line bg-surface-2 px-2.5 py-1 text-[11px] font-medium text-ink-soft"
            >
              {tech}
            </li>
          ))}
        </ul>

        {/* Actions */}
        <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-line pt-4">
          {hasRepo ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface-2 px-3 py-1.5 text-xs font-semibold text-ink-soft transition-colors hover:border-ink/20 hover:text-ink"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              GitHub
            </a>
          ) : (
            <span
              title="Add repository URL in src/data/content.js"
              aria-disabled="true"
              className="inline-flex cursor-not-allowed items-center gap-1.5 rounded-lg border border-line bg-surface-2/60 px-3 py-1.5 text-xs font-medium text-faint"
            >
              <GitHubIcon className="h-3.5 w-3.5 opacity-60" />
              Repo Soon
            </span>
          )}
          {hasDemo && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface-2 px-3 py-1.5 text-xs font-semibold text-ink-soft transition-colors hover:border-ink/20 hover:text-ink"
            >
              <span className="material-symbols-rounded text-[15px]">open_in_new</span>
              Live Demo
            </a>
          )}
          <button
            type="button"
            onClick={onOpen}
            className="ml-auto inline-flex items-center gap-1 text-xs font-semibold text-accent transition-all duration-200 hover:gap-1.5 hover:text-accent-hover"
          >
            View Project
            <span className="material-symbols-rounded text-[15px]">arrow_forward</span>
          </button>
        </div>
      </div>
    </motion.article>
  );
}
