import { useEffect, useState } from 'react';

/**
 * Shared by every moving thing on the site. It starts by itself, stops while
 * offscreen or in a hidden tab, and stays still when the visitor prefers reduced
 * motion, unless they press Play.
 *
 * `on` is what the button shows; `running` is whether to move right now.
 */
export default function useAutoplay(ref, threshold = 0) {
  const [on, setOn] = useState(true);
  const [inView, setInView] = useState(false);
  const [tabVisible, setTabVisible] = useState(true);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onMotion = () => setOn(!reduced.matches);
    const onTab = () => setTabVisible(!document.hidden);
    if (reduced.matches) onMotion();
    onTab();
    reduced.addEventListener('change', onMotion);
    document.addEventListener('visibilitychange', onTab);
    return () => {
      reduced.removeEventListener('change', onMotion);
      document.removeEventListener('visibilitychange', onTab);
    };
  }, []);

  useEffect(() => {
    if (!ref.current) return undefined;
    const observer = new IntersectionObserver(
      (entries) => setInView(entries[entries.length - 1].isIntersecting),
      { threshold }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref, threshold]);

  return { on, running: on && inView && tabVisible, toggle: () => setOn((was) => !was) };
}
