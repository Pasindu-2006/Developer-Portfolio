import { toolsList } from "../data/content.js";
import SectionTitle from "./SectionTitle.jsx";
import { ToolBrandIcon } from "./BrandIcons.jsx";

// Split tools into two rows for a rich, balanced continuous slideshow
const rowOne = [
  toolsList.find((t) => t.id === "docker"),
  toolsList.find((t) => t.id === "aws-ec2"),
  toolsList.find((t) => t.id === "github-actions"),
  toolsList.find((t) => t.id === "jenkins"),
  toolsList.find((t) => t.id === "linux"),
  toolsList.find((t) => t.id === "bash"),
].filter(Boolean);

const rowTwo = [
  toolsList.find((t) => t.id === "git"),
  toolsList.find((t) => t.id === "vscode"),
  toolsList.find((t) => t.id === "cursor"),
  toolsList.find((t) => t.id === "jira"),
  toolsList.find((t) => t.id === "mysql"),
  { id: "react", name: "React.js", role: "Component architecture & UI", category: "frontend" },
  { id: "tailwind", name: "Tailwind CSS", role: "Modern utility-first styling", category: "frontend" },
];

function ToolSlideCard({ tool }) {
  return (
    <div className="group/card flex w-[280px] shrink-0 items-center gap-3.5 rounded-2xl border border-line bg-surface-3 p-4 shadow-[0_6px_22px_-10px_rgba(15,23,42,0.08)] transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-lg hover:shadow-blue-600/10 dark:shadow-none sm:w-[310px]">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-line bg-surface-2 p-2.5 transition-transform duration-300 group-hover/card:scale-110">
        <ToolBrandIcon name={tool.name} id={tool.id} className="h-7 w-7" />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <h3 className="truncate font-display text-sm font-bold text-ink">
            {tool.name}
          </h3>
        </div>
        <p className="mt-0.5 line-clamp-1 text-xs text-muted">
          {tool.role}
        </p>
      </div>
    </div>
  );
}

export default function Tools() {
  return (
    <section
      id="tools"
      className="relative scroll-mt-24 overflow-hidden border-y border-line bg-surface-2/40 py-20 sm:py-24"
      aria-label="Tools and technologies"
    >
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <SectionTitle
          eyebrow="Tools & Stack"
          title="Daily tools &"
          highlight="technologies"
          description="A continuous showcase of the platforms, container systems, and automation utilities I use every day — featuring official Docker and AWS cloud tooling."
        />

        {/* Status pill showing hover-to-pause */}
        <div className="mt-8 flex justify-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface-3 px-3.5 py-1 text-xs font-medium text-faint shadow-2xs">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" aria-hidden="true" />
            <span>Right to Left Slideshow · Hover anywhere to pause</span>
          </span>
        </div>
      </div>

      {/* ---- Continuous Right-to-Left Slideshow (Marquee) with Pause on Hover ---- */}
      <div className="pause-hover relative mt-10 overflow-hidden py-3">
        {/* Left & Right edge gradient fade masks */}
        <div
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-surface to-transparent sm:w-28"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-surface to-transparent sm:w-28"
          aria-hidden="true"
        />

        {/* Track 1: DevOps & Cloud focused (Docker, AWS, Actions, Jenkins, Linux, Bash) */}
        <div className="flex overflow-hidden">
          <div className="animate-marquee-rtl flex items-center gap-4 pr-4">
            {rowOne.map((tool) => (
              <ToolSlideCard key={`r1-a-${tool.id}`} tool={tool} />
            ))}
            {/* Seamless duplicate for continuous loop */}
            {rowOne.map((tool) => (
              <ToolSlideCard key={`r1-b-${tool.id}`} tool={tool} />
            ))}
          </div>
        </div>

        {/* Track 2: Dev tools & UI stack (Git, VS Code, Cursor, Jira, MySQL, React, Tailwind) */}
        <div className="mt-4 flex overflow-hidden">
          <div className="animate-marquee-rtl-slow flex items-center gap-4 pr-4">
            {rowTwo.map((tool) => (
              <ToolSlideCard key={`r2-a-${tool.id}`} tool={tool} />
            ))}
            {/* Seamless duplicate for continuous loop */}
            {rowTwo.map((tool) => (
              <ToolSlideCard key={`r2-b-${tool.id}`} tool={tool} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
