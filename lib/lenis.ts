import type Lenis from "lenis";

let instance: Lenis | null = null;

export function setLenis(lenis: Lenis | null) {
  instance = lenis;
}

export function getLenis(): Lenis | null {
  return instance;
}

/** Smooth-scrolls to a section, falling back to native scrollIntoView when Lenis isn't active. */
export function smoothScrollTo(target: string, offset = -72) {
  const lenis = getLenis();
  if (lenis) {
    lenis.scrollTo(target, { offset, duration: 1.4 });
    return;
  }
  document.querySelector(target)?.scrollIntoView({ behavior: "smooth" });
}
