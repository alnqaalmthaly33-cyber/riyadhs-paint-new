declare global {
  interface Window {
    ttq?: {
      track: (event: string, params?: Record<string, unknown>) => void;
      page: () => void;
      load: (pixelId: string) => void;
    };
    TiktokAnalyticsObject?: string;
  }
}

const PIXEL_ID = ''; // ضع رقم TikTok Pixel ID هنا بعد الحصول عليه من TikTok Events Manager
const TRACKING_ENABLED = PIXEL_ID !== '';
const firedEvents = new Set<string>();

function fireOnce(key: string, fn: () => void) {
  if (firedEvents.has(key)) return;
  firedEvents.add(key);
  fn();
}

/** PageView: once per page route, fires on both pages, mobile + desktop */
export function trackPageView(route: string) {
  fireOnce(`PageView:${route}`, () => {
    if (!TRACKING_ENABLED) return;
    window.ttq?.page();
  });
}

/** Contact: fires on call or WhatsApp clicks, once per contact type */
export function trackContact(method: 'call' | 'whatsapp') {
  fireOnce(`Contact:${method}`, () => {
    if (!TRACKING_ENABLED) return;
    window.ttq?.track('Contact', { method });
  });
}

/** SubmitForm: fires when the quote form is submitted */
export function trackSubmitForm(serviceType: string) {
  fireOnce('SubmitForm', () => {
    if (!TRACKING_ENABLED) return;
    window.ttq?.track('SubmitForm', { service_type: serviceType });
  });
}

/** Lead: fires when the customer completes the quote request */
export function trackLead(serviceType: string) {
  fireOnce('Lead', () => {
    if (!TRACKING_ENABLED) return;
    window.ttq?.track('Lead', { service_type: serviceType });
  });
}

export { TRACKING_ENABLED, PIXEL_ID };
