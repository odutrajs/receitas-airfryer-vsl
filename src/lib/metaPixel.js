export function trackMeta(event, params) {
  if (typeof window === 'undefined' || typeof window.fbq !== 'function') return;
  if (params) {
    window.fbq('track', event, params);
    return;
  }
  window.fbq('track', event);
}
