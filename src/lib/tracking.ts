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

const PIXEL_ID: string = 'DCS3V43C77U0G7I7VPR0'; // TikTok Pixel ID من TikTok Events Manager
const TRACKING_ENABLED = PIXEL_ID.length > 0;

/** PageView: يُرسل عند فتح كل صفحة (الرئيسية / خدماتنا) */
export function trackPageView(route: string) {
  if (!TRACKING_ENABLED) return;
  window.ttq?.page();
}

/**
 * Contact: حدث قياسي في تيك توك — الضغط على الاتصال أو الواتساب.
 * يُرسل عند كل ضغطة (بدون منع تكرار) حتى تُحسب كل محاولة تواصل.
 */
export function trackContact(method: 'call' | 'whatsapp') {
  if (!TRACKING_ENABLED) return;
  window.ttq?.track('Contact', { method });
}

/**
 * SubmitForm: حدث قياسي في تيك توك — إرسال نموذج طلب السعر.
 * يُرسل عند كل إرسال ناجح للفورم مع نوع الخدمة المختارة.
 */
export function trackSubmitForm(serviceType: string) {
  if (!TRACKING_ENABLED) return;
  window.ttq?.track('SubmitForm', { service_type: serviceType });
}

/**
 * Lead / CompletePayment: حدث التحويل الرئيسي لحملات المبيعات.
 * يُطلق عند إرسال الفورم وتحويل العميل إلى واتساب — وهو الحدث الذي
 * ستختاره كهدف تحويل (Conversion) عند إنشاء حملة المبيعات في تيك توك.
 */
export function trackLead(serviceType: string) {
  if (!TRACKING_ENABLED) return;
  window.ttq?.track('Lead', { service_type: serviceType });
  window.ttq?.track('CompletePayment', { service_type: serviceType });
}

export { TRACKING_ENABLED, PIXEL_ID };
