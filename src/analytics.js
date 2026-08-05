import { getAnalytics, isSupported, logEvent } from 'firebase/analytics';
import { app } from './firebase';

let analyticsPromise;

function getAnalyticsInstance() {
  if (typeof window === 'undefined') {
    return Promise.resolve(null);
  }

  analyticsPromise ??= isSupported()
    .then((supported) => supported ? getAnalytics(app) : null)
    .catch(() => null);

  return analyticsPromise;
}

export function trackEvent(name, params = {}) {
  getAnalyticsInstance().then((analytics) => {
    if (analytics) {
      logEvent(analytics, name, params);
    }
  });
}

export function trackPageView({ path, title }) {
  trackEvent('page_view', {
    page_location: window.location.href,
    page_path: path,
    page_title: title,
  });
}