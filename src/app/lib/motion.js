export const motion = {
  ease: "power3.out",
  micro: 0.22,
  reveal: 0.75,
  transition: 1.1,
  cinematic: 1.6,
};

export const reducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
