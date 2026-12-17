// ============================================================================
// ATELIER NOUR — Utils / Breakpoints
// Responsive breakpoint helpers
// ============================================================================

export const BREAKPOINTS = {
  mobile: 480,
  tablet: 768,
  desktop: 1024,
  wide: 1360,
};

export const isMobile = () => window.matchMedia(`(max-width: ${BREAKPOINTS.mobile - 1}px)`).matches;
export const isTablet = () => window.matchMedia(`(min-width: ${BREAKPOINTS.tablet}) and (max-width: ${BREAKPOINTS.desktop - 1}px)`).matches;
export const isDesktop = () => window.matchMedia(`(min-width: ${BREAKPOINTS.desktop})`).matches;

export const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Debounce helper
export const debounce = (fn, wait) => {
  let t;
  return (...args) => {
    clearTimeout(t);
    t = setTimeout(() => fn(...args), wait);
  };
};

// Throttle helper
export const throttle = (fn, limit) => {
  let inThrottle;
  return (...args) => {
    if (!inThrottle) {
      fn(...args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
};
