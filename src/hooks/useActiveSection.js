import { useEffect, useState } from "react";

/**
 * Tracks which page section is currently in view (scroll-spy).
 * Uses viewport coordinates + bottom-of-page detection so the last section
 * activates reliably even on short screens.
 */
export function useActiveSection(ids, offset = 150) {
  const [active, setActive] = useState(ids[0] ?? "home");

  useEffect(() => {
    const onScroll = () => {
      if (
        ids.length > 0 &&
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40
      ) {
        setActive(ids[ids.length - 1]);
        return;
      }

      const y = window.scrollY + offset;
      let current = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + window.scrollY;
        if (top <= y) current = id;
      }
      setActive(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [ids, offset]);

  return active;
}
