// ============================================================================
// MUPLTEC — Conversion Tracking
// Privacy-safe analytics hooks only: pushes events to window.dataLayer and
// forwards them to gtag / Meta pixel when those libraries are installed.
// No IDs, scripts or personal data are embedded here.
// ============================================================================

export function trackEvent(event, params = {}) {
  if (!event) return;

  const clean = Object.fromEntries(
    Object.entries(params).filter(([, value]) => value !== undefined && value !== null && value !== '')
  );
  const payload = { event, ...clean };

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(payload);

  if (typeof window.gtag === 'function') window.gtag('event', event, clean);
  if (typeof window.fbq === 'function') window.fbq('trackCustom', event, clean);
}

export class Tracking {
  constructor() {
    document.addEventListener('click', (e) => {
      const target = e.target instanceof Element ? e.target.closest('[data-track]') : null;
      if (!target) return;

      trackEvent(target.dataset.track, {
        cta_location: target.dataset.trackLocation,
        cta_text: (target.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 80),
        cta_target: target.getAttribute('href') || undefined,
      });
    });
  }
}
