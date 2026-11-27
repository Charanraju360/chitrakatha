import { useEffect, useState } from 'react';

/**
 * Observes homepage exhibition rooms via IntersectionObserver
 * and returns the currently active section ID for header navigation state.
 */
export function useActiveSection(
  sectionIds: readonly string[],
  defaultId = 'home',
  enabled = true
): string {
  const [activeId, setActiveId] = useState<string>(defaultId);

  useEffect(() => {
    if (!enabled || typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      return;
    }

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observed = new Map<string, IntersectionObserverEntry>();

    const pickActiveSection = () => {
      const lastId = sectionIds[sectionIds.length - 1];
      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24;

      if (nearBottom && lastId) {
        const lastEl = document.getElementById(lastId);
        if (lastEl && lastEl.getBoundingClientRect().top < window.innerHeight) {
          setActiveId(lastId);
          return;
        }
      }

      if (window.scrollY < 40 && sectionIds[0]) {
        setActiveId(sectionIds[0]);
        return;
      }

      const intersecting = Array.from(observed.values()).filter((entry) => entry.isIntersecting);
      if (intersecting.length > 0) {
        intersecting.sort((a, b) => {
          const heightDiff = b.intersectionRect.height - a.intersectionRect.height;
          if (Math.abs(heightDiff) > 4) return heightDiff;
          return sectionIds.indexOf(a.target.id) - sectionIds.indexOf(b.target.id);
        });

        const topMatch = intersecting[0]?.target.id;
        if (topMatch) {
          setActiveId(topMatch);
        }
        return;
      }

      // Fallback when scrolling quickly between section boundaries: pick the last section
      // whose top edge has scrolled past the upper-third activation line.
      const focusLine = window.innerHeight * 0.35;
      let fallbackId = sectionIds[0] ?? defaultId;
      for (const el of elements) {
        if (el.getBoundingClientRect().top <= focusLine) {
          fallbackId = el.id;
        }
      }
      setActiveId(fallbackId);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.target.id) {
            observed.set(entry.target.id, entry);
          }
        }
        pickActiveSection();
      },
      {
        rootMargin: '-84px 0px -40% 0px',
        threshold: [0, 0.05, 0.15, 0.3, 0.5, 0.75, 1],
      }
    );

    elements.forEach((el) => observer.observe(el));

    const onScroll = () => {
      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24;
      if (nearBottom || window.scrollY < 40) {
        pickActiveSection();
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, [sectionIds, defaultId, enabled]);

  return activeId;
}
