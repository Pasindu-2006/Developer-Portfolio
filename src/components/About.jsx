import { about, education, personal } from "../data/content.js";
import { images } from "../data/images.js";
import SectionTitle from "./SectionTitle.jsx";
import Reveal from "./Reveal.jsx";

/**
 * 2nd Section — About Me.
 * Clean minimal editorial layout matching the crisp UI:
 * - Left: unobstructed portrait image card + identity meta + CV download
 * - Right: bio narrative, technical interests, and clean Education cards
 */
export default function About() {
  return (
    <section
      id="about"
      className="relative scroll-mt-24 overflow-x-clip border-t border-line bg-surface-2/40 py-20 sm:py-24"
      aria-label="About me"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionTitle
          eyebrow="About Me"
          title="Curious about what runs"
          highlight="behind the screen"
          description="Specializing in Cybersecurity at SLIIT, building modern interfaces and automating cloud deployments."
        />

        <div className="mt-12 grid items-start gap-8 lg:grid-cols-[340px_1fr] lg:gap-10">
          {/* ---- Left side: Clean Portrait Card + Download CV ---- */}
          <Reveal>
            <div className="mx-auto w-full max-w-sm lg:sticky lg:top-24 lg:max-w-none">
              <div className="relative overflow-hidden rounded-3xl border border-line bg-surface-3 p-3.5 shadow-[0_12px_36px_-14px_rgba(15,23,42,0.1)] dark:shadow-none">
                <div
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-blue-500/60 to-transparent"
                  aria-hidden="true"
                />
                <div className="aspect-[4/4.2] overflow-hidden rounded-2xl bg-surface-2">
                  <img
                    src={images.profile}
                    alt={`Portrait of ${personal.name}`}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>

                <div className="px-2 pt-4 pb-2">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-display text-lg font-bold tracking-tight text-ink">
                        {personal.name}
                      </h3>
                      <p className="mt-0.5 text-xs font-medium text-muted">
                        BSc (Hons) IT · Cybersecurity
                      </p>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-line bg-surface-2 px-2.5 py-1 text-[11px] font-medium text-ink-soft">
                      <span className="material-symbols-rounded text-[13px] text-accent">
                        location_on
                      </span>
                      {personal.location}
                    </span>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-line pt-4">
                    <a
                      href={personal.cvUrl}
                      download="Pasindu-Manodya-CV.pdf"
                      className="bg-blue-gradient inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold text-white shadow-[0_8px_20px_-6px_rgba(37,99,235,0.45)] transition-all duration-200 hover:brightness-110 active:scale-[0.98]"
                    >
                      <span className="material-symbols-rounded text-[16px]">download</span>
                      Download CV
                      <span className="rounded bg-white/20 px-1.5 py-0.5 font-mono text-[10px]">
                        PDF
                      </span>
                    </a>
                    <a
                      href={personal.cvPreviewUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-line bg-surface-2 px-3.5 py-2.5 text-xs font-semibold text-ink-soft transition-colors hover:border-ink/20 hover:text-ink"
                    >
                      <span className="material-symbols-rounded text-[16px]">open_in_new</span>
                      View
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* ---- Right side: Bio Card + Technical Interests + Education Cards ---- */}
          <div className="space-y-6">
            {/* Bio + Technical Interests */}
            <Reveal delay={0.06}>
              <div className="relative overflow-hidden rounded-3xl border border-line bg-surface-3 p-6 shadow-[0_10px_32px_-14px_rgba(15,23,42,0.08)] sm:p-8 dark:shadow-none">
                <div
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-blue-500/50 to-transparent"
                  aria-hidden="true"
                />
                <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-faint">
                  <span className="material-symbols-rounded text-[16px] text-accent">person</span>
                  Background &amp; Focus
                </div>

                <div className="mt-4 space-y-4">
                  {about.paragraphs.map((p, i) => (
                    <p key={i} className="text-[15px] leading-[1.75] text-muted">
                      {p}
                    </p>
                  ))}
                </div>

                <div className="mt-6 border-t border-line pt-5">
                  <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-faint">
                    Technical Interests
                  </h3>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {about.interests.map((interest) => (
                      <li
                        key={interest}
                        className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface-2 px-3.5 py-1.5 text-xs font-medium text-ink-soft transition-colors hover:border-accent/40 hover:text-ink"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                        {interest}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>

            {/* Education Cards */}
            <Reveal delay={0.12}>
              <div>
                <div className="mb-3.5 flex items-center justify-between px-1">
                  <h3 className="flex items-center gap-2 font-display text-base font-bold text-ink">
                    <span className="material-symbols-rounded text-[19px] text-accent">school</span>
                    Education
                  </h3>
                  <span className="font-mono text-[11px] text-faint">Academic Timeline</span>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  {education.map((edu) => (
                    <article
                      key={edu.id}
                      className="flex flex-col justify-between rounded-2xl border border-line bg-surface-3 p-5 shadow-[0_8px_28px_-14px_rgba(15,23,42,0.08)] transition-all duration-200 hover:border-accent/35 dark:shadow-none"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent-soft text-accent">
                            <span className="material-symbols-rounded text-[19px]">{edu.icon}</span>
                          </span>
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                              edu.status === "Current"
                                ? "bg-emerald-500/12 text-emerald-700 dark:text-emerald-300"
                                : "border border-line bg-surface-2 text-muted"
                            }`}
                          >
                            {edu.status}
                          </span>
                        </div>

                        <p className="mt-4 font-mono text-[11px] font-semibold text-accent">
                          {edu.period}
                        </p>
                        <h4 className="mt-1.5 font-display text-base font-bold leading-snug text-ink">
                          {edu.degree}
                        </h4>
                        <p className="mt-1 text-xs font-medium text-ink-soft">
                          {edu.institution}
                        </p>
                      </div>

                      <p className="mt-3 border-t border-line pt-3 text-xs leading-relaxed text-muted">
                        {edu.description}
                      </p>
                    </article>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
