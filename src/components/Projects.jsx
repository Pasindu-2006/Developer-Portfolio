import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { projectFilters, projects } from "../data/content.js";
import SectionTitle from "./SectionTitle.jsx";
import ProjectCard from "./ProjectCard.jsx";
import ProjectModal from "./ProjectModal.jsx";

const SORT_OPTIONS = [
  { value: "default", label: "Featured first" },
  { value: "az", label: "Title: A – Z" },
  { value: "za", label: "Title: Z – A" },
];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [sortBy, setSortBy] = useState("default");
  const [selected, setSelected] = useState(null);
  const reduce = useReducedMotion();

  const categoryCounts = useMemo(() => {
    const counts = { all: projects.length };
    for (const p of projects) {
      counts[p.category] = (counts[p.category] ?? 0) + 1;
    }
    return counts;
  }, []);

  const visibleProjects = useMemo(() => {
    const byCategory =
      activeFilter === "all"
        ? [...projects]
        : projects.filter((p) => p.category === activeFilter);

    if (sortBy === "az") {
      byCategory.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === "za") {
      byCategory.sort((a, b) => b.name.localeCompare(a.name));
    } else {
      // Featured projects first, preserving data order
      byCategory.sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
    }
    return byCategory;
  }, [activeFilter, sortBy]);

  const activeLabel =
    projectFilters.find((f) => f.value === activeFilter)?.label ?? "Projects";

  return (
    <section
      id="projects"
      className="relative scroll-mt-24 overflow-hidden py-20 sm:py-24"
      aria-label="Projects"
    >
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <SectionTitle
          eyebrow="Projects"
          title="Selected work"
          highlight="end to end"
          description="A data-driven showcase of projects I've built — from automated cloud deployments to interactive frontend platforms. Filter by category or sort to explore."
        />

        {/* ---- Clean Category Pills + Normal Sorting ---- */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.45 }}
          className="mt-10 flex flex-col items-center justify-between gap-4 lg:flex-row"
        >
          <div
            className="flex flex-wrap items-center justify-center gap-2 lg:justify-start"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {projectFilters.map((filter) => {
              const isActive = filter.value === activeFilter;
              const count = categoryCounts[filter.value] ?? 0;
              return (
                <button
                  key={filter.value}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter.value)}
                  className={`relative inline-flex items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold transition-colors duration-200 sm:text-[13px] ${
                    isActive ? "text-white" : "text-muted hover:text-ink"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="filter-pill"
                      className="bg-blue-gradient absolute inset-0 rounded-full shadow-[0_6px_18px_-4px_rgba(37,99,235,0.45)]"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  {!isActive && (
                    <span className="absolute inset-0 rounded-full border border-line bg-surface-3 transition-colors duration-200 hover:border-accent/35" />
                  )}
                  <span className="material-symbols-rounded relative z-10 text-[16px]">
                    {filter.icon}
                  </span>
                  <span className="relative z-10">{filter.label}</span>
                  <span
                    className={`relative z-10 inline-flex min-w-[1.35rem] items-center justify-center rounded-full px-1.5 py-0.5 font-mono text-[11px] font-semibold ${
                      isActive
                        ? "bg-white/20 text-white"
                        : "border border-line bg-surface-2 text-faint"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Normal Sort Selector */}
          <div className="flex shrink-0 items-center gap-2">
            <label
              htmlFor="project-sort"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-faint"
            >
              <span className="material-symbols-rounded text-[16px] text-accent">sort</span>
              Sort
            </label>
            <select
              id="project-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort projects"
              className="cursor-pointer rounded-full border border-line bg-surface-3 px-3.5 py-2 text-xs font-semibold text-ink transition-colors hover:border-accent/40 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </motion.div>

        {/* ---- Project Grid ---- */}
        {visibleProjects.length > 0 ? (
          <motion.div layout className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {visibleProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onOpen={() => setSelected(project)}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            className="mx-auto mt-10 flex max-w-lg flex-col items-center rounded-3xl border border-dashed border-line bg-surface-3 px-6 py-14 text-center"
            role="status"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent-soft text-accent">
              <span className="material-symbols-rounded text-[26px]">layers</span>
            </span>
            <h3 className="mt-4 font-display text-lg font-bold text-ink">
              No {activeLabel.toLowerCase()} yet
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Full stack projects are planned next — this showcase is data-driven and updates
              automatically as new projects are added to{" "}
              <code className="font-mono text-xs text-ink-soft">src/data/content.js</code>.
            </p>
            <button
              type="button"
              onClick={() => setActiveFilter("all")}
              className="bg-blue-gradient mt-5 inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold text-white shadow-sm shadow-blue-600/20 transition-all hover:brightness-110"
            >
              <span className="material-symbols-rounded text-[16px]">apps</span>
              View all projects
            </button>
          </motion.div>
        )}
      </div>

      {/* ---- Project overview modal ---- */}
      <AnimatePresence>
        {selected && (
          <ProjectModal
            project={selected}
            projects={visibleProjects}
            onSelect={(proj) => setSelected(proj)}
            onClose={() => setSelected(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
