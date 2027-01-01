import { useState } from 'react';
import { whatsappWithMessage } from '@/lib/constants';
import { trackSubmitForm, trackLead } from '@/lib/tracking';
import { CheckCircle2, Loader2, Send } from 'lucide-react';
import { Link } from './Link';

const SERVICE_TYPES = [
  'دهانات داخلية',
  'دهانات خارجية',
  'دهانات شقق وعمائر',
  'دهانات ديكورية ومودرن',
  'معالجة وتجهيز الجدران',
  'تجديد وإعادة دهان',
];

interface FormData {
  name: string;
  phone: string;
  district: string;
  serviceType: string;
  details: string;
}

const initialForm: FormData = {
  name: '',
  phone: '',
  district: '',
  serviceType: '',
  details: '',
};

export function QuoteForm() {
  const [form, setForm] = useState<FormData>(initialForm);
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  function update(field: keyof FormData, value: string) {
    setForm((f) => ({ ...f, [field]: value }));
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }));
  }

  function validate(): boolean {
    const next: Partial<Record<keyof FormData, string>> = {};
    if (!form.name.trim()) next.name = 'الاسم مطلوب';
    if (!/^[0-9+\s]{9,15}$/.test(form.phone.trim())) next.phone = 'أدخل رقم جوال صحيح';
    if (!form.district.trim()) next.district = 'الحي مطلوب';
    if (!form.serviceType) next.serviceType = 'اختر نوع الخدمة';
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate() || submitting) return;

    setSubmitting(true);
    trackSubmitForm(form.serviceType);

    const lines = [
      'طلب عرض سعر — خدمات دهانات بالرياض',
      '────────────────',
      `الاسم: ${form.name.trim()}`,
      `الجوال: ${form.phone.trim()}`,
      `الحي: ${form.district.trim()}`,
      `نوع الخدمة: ${form.serviceType}`,
    ];
    if (form.details.trim()) lines.push(`تفاصيل إضافية: ${form.details.trim()}`);

    // فتح واتساب مع بيانات الطلب جاهزة للإرسال
    window.location.href = whatsappWithMessage(lines.join('\n'));

    trackLead(form.serviceType);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      setForm(initialForm);
    }, 400);
  }

  const inputClasses =
    'w-full rounded-xl border border-sand-200 bg-white px-4 py-3 text-charcoal-900 placeholder:text-charcoal-300 focus:border-gold-400 focus:outline-none focus:ring-2 focus:ring-gold-200 transition';

  if (submitted) {
    return (
      <div className="bg-white rounded-2xl shadow-xl border border-sand-200 p-8 text-center animate-fade-in">
        <CheckCircle2 className="w-16 h-16 text-gold-500 mx-auto mb-4" />
        <h3 className="text-2xl font-bold text-charcoal-900 mb-2">تم تجهيز طلبك بنجاح</h3>
        <p className="text-charcoal-500 mb-6">
          تم تحويلك إلى واتساب مع بيانات طلبك. إذا لم تُفتح المحادثة، اضغط على الزر أدناه.
        </p>
        <a
          href={whatsappWithMessage('مرحباً، أرغب في طلب عرض سعر لخدمات الدهانات.')}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackSubmitForm(form.serviceType)}
          className="inline-flex items-center gap-2 bg-gold-500 hover:bg-gold-600 text-white font-bold px-8 py-3.5 rounded-xl transition"
        >
          فتح واتساب مرة أخرى
        </a>
        <button
          onClick={() => setSubmitted(false)}
          className="block mx-auto mt-4 text-charcoal-400 hover:text-charcoal-600 text-sm underline underline-offset-4 transition"
        >
          إرسال طلب آخر
        </button>
        <div className="mt-6 pt-6 border-t border-sand-200">
          <Link to="/services" className="text-gold-700 font-semibold hover:text-gold-800 transition">
            تصفح خدماتنا كاملة ←
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-2xl shadow-xl border border-sand-200 p-6 sm:p-8 space-y-5"
      noValidate
    >
      <div>
        <label className="block text-sm font-bold text-charcoal-800 mb-1.5" htmlFor="qf-name">
          اسم العميل <span className="text-red-500">*</span>
        </label>
        <input
          id="qf-name"
          type="text"
          value={form.name}
          onChange={(e) => update('name', e.target.value)}
          placeholder="اكتب اسمك الكريم"
          className={`${inputClasses} ${errors.name ? 'border-red-400' : ''}`}
        />
        {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
      </div>

      <div>
        <label className="block text-sm font-bold text-charcoal-800 mb-1.5" htmlFor="qf-phone">
          رقم الجوال <span className="text-red-500">*</span>
        </label>
        <input
          id="qf-phone"
          type="tel"
          inputMode="tel"
          dir="ltr"
          value={form.phone}
          onChange={(e) => update('phone', e.target.value)}
          placeholder="05xxxxxxxx"
          className={`${inputClasses} text-right ${errors.phone ? 'border-red-400' : ''}`}
        />
        {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
      </div>

      <div>
        <label className="block text-sm font-bold text-charcoal-800 mb-1.5" htmlFor="qf-district">
          الحي داخل الرياض <span className="text-red-500">*</span>
        </label>
        <input
          id="qf-district"
          type="text"
          value={form.district}
          onChange={(e) => update('district', e.target.value)}
          placeholder="مثال: حي النرجس، حي الياسمين..."
          className={`${inputClasses} ${errors.district ? 'border-red-400' : ''}`}
        />
        {errors.district && <p className="text-red-500 text-xs mt-1">{errors.district}</p>}
      </div>

      <div>
        <label className="block text-sm font-bold text-charcoal-800 mb-1.5" htmlFor="qf-service">
          نوع الخدمة المطلوبة <span className="text-red-500">*</span>
        </label>
        <select
          id="qf-service"
          value={form.serviceType}
          onChange={(e) => update('serviceType', e.target.value)}
          className={`${inputClasses} ${errors.serviceType ? 'border-red-400' : ''} ${!form.serviceType ? 'text-charcoal-300' : ''}`}
        >
          <option value="" disabled>
            اختر نوع الخدمة
          </option>
          {SERVICE_TYPES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        {errors.serviceType && <p className="text-red-500 text-xs mt-1">{errors.serviceType}</p>}
      </div>

      <div>
        <label className="block text-sm font-bold text-charcoal-800 mb-1.5" htmlFor="qf-details">
          تفاصيل إضافية <span className="text-charcoal-300 font-normal">(اختياري)</span>
        </label>
        <textarea
          id="qf-details"
          rows={3}
          value={form.details}
          onChange={(e) => update('details', e.target.value)}
          placeholder="اكتب أي تفاصيل إضافية: مساحة المكان، عدد الغرف، الوقت المناسب للتواصل..."
          className={`${inputClasses} resize-none`}
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full flex items-center justify-center gap-2 bg-gold-500 hover:bg-gold-600 disabled:opacity-70 text-white text-lg font-bold py-4 rounded-xl transition-all duration-200 shadow-lg shadow-gold-500/25 hover:shadow-xl hover:shadow-gold-500/30"
      >
        {submitting ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            جاري تجهيز الطلب...
          </>
        ) : (
          <>
            <Send className="w-5 h-5" />
            اطلب عرض السعر الآن
          </>
        )}
      </button>
      <p className="text-center text-xs text-charcoal-400">
        سيتم إرسال بياناتك مباشرة إلى واتساب الشركة للرد عليك بأسرع وقت
      </p>
    </form>
  );
}
