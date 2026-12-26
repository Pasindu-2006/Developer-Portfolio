import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { navLinks, personal } from "../data/content.js";
import { useActiveSection } from "../hooks/useActiveSection.js";

const drawerVariants = {
  hidden: { opacity: 0, y: -14, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.32,
      ease: [0.16, 1, 0.3, 1],
      staggerChildren: 0.045,
      delayChildren: 0.05,
    },
  },
  exit: {
    opacity: 0,
    y: -10,
    scale: 0.98,
    transition: { duration: 0.2, ease: [0.22, 1, 0.36, 1] },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -12 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.28, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function Navbar({ theme = "light", onToggleTheme }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef(null);
  const reduce = useReducedMotion();
  const active = useActiveSection(navLinks.map((l) => l.id));
  const isDark = theme === "dark";

  const pillLinks = navLinks.filter((l) => l.id !== "home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 768) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  const go = (id) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  };

  return (
      <motion.header
          ref={headerRef}
          initial={reduce ? false : { y: -48, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-x-0 top-0 z-50 px-4 pt-3 sm:px-6 sm:pt-4"
      >
        <nav
            aria-label="Primary navigation"
            className={`mx-auto flex h-14 max-w-5xl items-center justify-between gap-2 rounded-full px-2.5 transition-all duration-300 sm:px-3.5 lg:gap-3 ${
                scrolled
                    ? "border border-line bg-surface-3/90 shadow-[0_12px_36px_-12px_rgba(15,23,42,0.16)] backdrop-blur-xl dark:shadow-black/55"
                    : "border border-transparent bg-transparent shadow-none"
            }`}
        >
          {/* Brand */}
          <button
              type="button"
              onClick={() => go("home")}
              className="group flex shrink-0 items-center gap-2.5 rounded-full py-1 pl-1 pr-2"
              aria-label={`${personal.name} — back to top`}
          >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-ink font-mono text-xs font-bold tracking-tight text-surface transition-transform duration-200 group-hover:scale-105">
            {personal.initials}
          </span>
            <span className="font-display text-[15px] font-bold tracking-tight text-ink">
            {personal.firstName}
              <span className="text-violet-dot">.</span>
          </span>
          </button>

          {/* Desktop nav links */}
          <ul className="hidden items-center gap-0.5 md:flex lg:gap-1">
            {pillLinks.map((link) => {
              const isActive = active === link.id;
              return (
                  <li key={link.id}>
                    <button
                        type="button"
                        onClick={() => go(link.id)}
                        aria-current={isActive ? "true" : undefined}
                        className={`relative whitespace-nowrap rounded-full px-2.5 py-1.5 text-[13px] font-medium transition-colors duration-200 lg:px-3.5 lg:text-sm ${
                            isActive ? "text-ink" : "text-muted hover:text-ink"
                        }`}
                    >
                      {isActive && (
                          <motion.span
                              layoutId="nav-pill-active"
                              className={`absolute inset-0 rounded-full transition-colors ${
                                  scrolled
                                      ? "bg-surface-2"
                                      : "border border-line/60 bg-surface-3/80 shadow-2xs backdrop-blur-md"
                              }`}
                              transition={{ type: "spring", stiffness: 400, damping: 32 }}
                          />
                      )}
                      <span className="relative z-10">{link.label}</span>
                    </button>
                  </li>
              );
            })}
          </ul>

          {/* Right actions */}
          <div className="flex shrink-0 items-center gap-1.5 lg:gap-2">
            {/* Theme switcher */}
            <button
                type="button"
                onClick={onToggleTheme}
                aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
                title={isDark ? "Switch to light theme" : "Switch to dark theme"}
                className={`inline-flex h-9 min-w-9 items-center justify-center gap-1.5 rounded-full px-2.5 text-xs font-semibold text-ink-soft transition-colors duration-200 hover:text-ink lg:px-3 ${
                    scrolled
                        ? "border border-line bg-surface-2/85 hover:bg-surface-4"
                        : "border border-line/70 bg-surface-3/80 shadow-2xs backdrop-blur-md hover:bg-surface-3"
                }`}
            >
              <motion.span
                  key={theme}
                  initial={reduce ? false : { rotate: -55, opacity: 0, scale: 0.7 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  transition={{ duration: 0.25 }}
                  className="material-symbols-rounded text-[16px]"
              >
                {isDark ? "light_mode" : "dark_mode"}
              </motion.span>
              <span className="hidden sm:inline md:hidden lg:inline">
              {isDark ? "Light" : "Dark"}
            </span>
            </button>

            {/* Tablet and desktop CV button */}
            <a
                href={personal.cvUrl}
                download="Pasindu-Manodya-CV.pdf"
                aria-label="Download CV"
                className="bg-blue-gradient hidden h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 text-xs font-semibold text-white shadow-[0_6px_18px_-4px_rgba(37,99,235,0.45)] transition-all duration-200 hover:brightness-110 active:scale-[0.98] sm:inline-flex lg:px-4"
            >
              <span className="material-symbols-rounded text-[16px]">download</span>
              <span className="lg:hidden">CV</span>
              <span className="hidden lg:inline">Download CV</span>
            </a>

            {/* Mobile hamburger button with smooth icon morph animation */}
            <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                aria-label={open ? "Close menu" : "Open menu"}
                className={`relative flex h-9 w-9 items-center justify-center rounded-full text-ink transition-transform active:scale-95 md:hidden ${
                    scrolled
                        ? "border border-line bg-surface-2"
                        : "border border-line/70 bg-surface-3/80 shadow-2xs backdrop-blur-md"
                }`}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                    key={open ? "close" : "menu"}
                    initial={reduce ? false : { rotate: open ? -90 : 90, opacity: 0, scale: 0.7 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={reduce ? undefined : { rotate: open ? 90 : -90, opacity: 0, scale: 0.7 }}
                    transition={{ duration: 0.2 }}
                    className="material-symbols-rounded text-[20px]"
                >
                  {open ? "close" : "menu"}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
        </nav>

        {/* Refined Mobile Slide-down Drawer with fluid spring animation */}
        <AnimatePresence>
          {open && (
              <motion.div
                  variants={drawerVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  className="mx-auto mt-2 max-w-5xl overflow-hidden rounded-3xl border border-line bg-surface-3/95 p-4 shadow-2xl shadow-slate-900/10 backdrop-blur-2xl dark:shadow-black/60 md:hidden"
              >
                {/* Drawer header identity badge */}
                <div className="mb-2.5 flex items-center justify-between border-b border-line px-2 pb-3">
                  <div className="flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-md bg-ink font-mono text-[10px] font-bold text-surface">
                  {personal.initials}
                </span>
                    <span className="text-xs font-semibold text-ink">{personal.name}</span>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-muted">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    {personal.location}
              </span>
                </div>

                {/* Nav list with staggered item entrance */}
                <ul className="space-y-1">
                  {pillLinks.map((link) => {
                    const isActive = active === link.id;
                    return (
                        <motion.li key={link.id} variants={itemVariants}>
                          <motion.button
                              type="button"
                              whileTap={{ scale: 0.98 }}
                              onClick={() => go(link.id)}
                              className={`group flex w-full items-center justify-between rounded-2xl px-3.5 py-3 text-left text-sm font-medium transition-all ${
                                  isActive
                                      ? "bg-accent-soft text-accent"
                                      : "text-ink-soft hover:bg-surface-2 hover:text-ink"
                              }`}
                          >
                      <span className="flex items-center gap-3">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-line bg-surface-2 text-accent transition-transform duration-200 group-hover:scale-105">
                          <span className="material-symbols-rounded text-[18px]">
                            {link.icon}
                          </span>
                        </span>
                        <span>{link.label}</span>
                      </span>

                            <div className="flex items-center gap-2">
                              {isActive && (
                                  <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                              )}
                              <span className="material-symbols-rounded text-[16px] text-faint transition-transform duration-200 group-hover:translate-x-0.5">
                          arrow_outward
                        </span>
                            </div>
                          </motion.button>
                        </motion.li>
                    );
                  })}
                </ul>

                {/* Action footer in drawer */}
                <motion.div variants={itemVariants} className="mt-3 border-t border-line pt-3">
                  <a
                      href={personal.cvUrl}
                      download="Pasindu-Manodya-CV.pdf"
                      onClick={() => setOpen(false)}
                      className="bg-blue-gradient flex w-full items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold text-white shadow-[0_8px_20px_-6px_rgba(37,99,235,0.45)] transition-all hover:brightness-110 active:scale-[0.98]"
                  >
                    <span className="material-symbols-rounded text-[18px]">download</span>
                    Download CV (PDF)
                  </a>
                </motion.div>
              </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
  );
}