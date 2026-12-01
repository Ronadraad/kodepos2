import { useEffect } from 'react';
import Lenis from 'lenis';

let instance: Lenis | null = null;

/** Dipakai komponen lain (mis. ScrollToTop) untuk mengontrol scroll saat Lenis aktif. */
export function getLenis() {
  return instance;
}

export function SmoothScroll() {
  useEffect(() => {
    // Hormati pengguna yang mematikan animasi di sistemnya
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    // Sentuhan (HP) tetap memakai scroll bawaan browser: paling ringan & terasa natural.
    const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    instance = lenis;

    let raf = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      instance = null;
    };
  }, []);

  return null;
}
