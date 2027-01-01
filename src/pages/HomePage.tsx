import { QuoteForm } from '@/components/QuoteForm';
import { CTAButtons } from '@/components/CTAButtons';
import { Link } from '@/components/Link';
import { trackContact } from '@/lib/tracking';
import { COMPANY_TEL } from '@/lib/constants';
import {
  Phone,
  MapPin,
  ShieldCheck,
  Clock,
  Award,
  Sparkles,
  ArrowLeft,
  Palette,
} from 'lucide-react';

const HERO_IMG =
  'https://images.pexels.com/photos/41491649/pexels-photo-41491649.jpeg?auto=compress&cs=tinysrgb&w=1600';
const ABOUT_IMG =
  'https://images.pexels.com/photos/6538933/pexels-photo-6538933.jpeg?auto=compress&cs=tinysrgb&w=1200';
const GALLERY = [
  'https://images.pexels.com/photos/19899076/pexels-photo-19899076.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/6312361/pexels-photo-6312361.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/7031603/pexels-photo-7031603.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/5583116/pexels-photo-5583116.jpeg?auto=compress&cs=tinysrgb&w=800',
];

const FEATURES = [
  {
    icon: Award,
    title: 'جودة تفوق التوقعات',
    desc: 'نهتم بأدق التفاصيل من التجهيز حتى آخر طبقة، لنتيجة تليق بمنزلك.',
  },
  {
    icon: Clock,
    title: 'التزام بالمواعيد',
    desc: 'نحترم وقتك وننجز العمل في المدة المتفق عليها دون تأخير.',
  },
  {
    icon: ShieldCheck,
    title: 'خامات أصلية مضمونة',
    desc: 'نستخدم دهانات عالمية آمنة وثابتة اللون لسنوات طويلة.',
  },
  {
    icon: Sparkles,
    title: 'نظافة وتشطيب راقٍ',
    desc: 'نغطي الأثاث والأرضيات ونترك منزلك نظيفًا وجاهزًا للسكن.',
  },
];

export function HomePage() {
  return (
    <div className="animate-fade-in">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={HERO_IMG}
            alt="ديكور داخلي فاخر بدهانات راقية"
            className="w-full h-full object-cover"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-charcoal-900/90 via-charcoal-900/70 to-charcoal-900/40" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 lg:py-36">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur border border-gold-400/40 text-gold-200 px-4 py-1.5 rounded-full text-sm font-semibold mb-6">
              <MapPin className="w-4 h-4" />
              نخدم جميع أحياء مدينة الرياض
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-[1.25] mb-6">
              جدّد منزلك بلمسة فخامة مع أفضل خدمات الدهانات بالرياض
            </h1>
            <p className="text-lg md:text-xl text-sand-100 leading-relaxed mb-8">
              فريق محترف متخصص في الدهانات الداخلية والخارجية والديكورات المودرن،
              بخامات أصلية ونتائج ثابتة تدوم لسنوات. اطلب عرض سعر مجاني اليوم.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#quote-form"
                className="flex items-center justify-center gap-2 bg-gold-500 hover:bg-gold-400 text-white text-lg font-bold px-8 py-4 rounded-xl transition-all duration-200 shadow-xl shadow-gold-600/30"
              >
                اطلب عرض السعر الآن
              </a>
              <a
                href={COMPANY_TEL}
                onClick={() => trackContact('call')}
                className="flex items-center justify-center gap-2 border-2 border-white/70 text-white hover:bg-white hover:text-charcoal-900 text-lg font-bold px-8 py-4 rounded-xl transition-all duration-200"
              >
                <Phone className="w-5 h-5" />
                اتصل بنا الآن
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURES.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="bg-sand-50 border border-sand-200 rounded-2xl p-6 hover:shadow-lg hover:border-gold-300 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-gold-gradient flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-charcoal-800" />
                </div>
                <h3 className="font-bold text-charcoal-900 mb-2">{title}</h3>
                <p className="text-sm text-charcoal-500 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About + gallery */}
      <section className="py-16 md:py-20 bg-sand-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-flex items-center gap-2 text-gold-700 font-bold text-sm mb-4">
              <Palette className="w-5 h-5" />
              لماذا يختارنا عملاء الرياض؟
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-charcoal-900 leading-snug mb-6">
              مهارة في التنفيذ، وذوق راقٍ في اختيار الألوان
            </h2>
            <p className="text-charcoal-600 leading-relaxed mb-4">
              نحن فريق متخصص في أعمال الدهانات والتشطيبات بمدينة الرياض. نؤمن أن
              الدهان ليس مجرد لون على الجدار، بل هو الانطباع الأول عن منزلك ومكانة
              اهتمامك بالتفاصيل. لذلك نبدأ دائمًا بمعالجة الجدران وتجهيزها بشكل
              مثالي قبل أي خطوة، ثم ننسّق معك الألوان واللمسات التي تناسب ذوقك.
            </p>
            <p className="text-charcoal-600 leading-relaxed mb-8">
              عاملينا في جميع أحياء الرياض: من الفلل والقصور إلى الشقق والعمائر،
              مع التزام كامل بالنظافة والمواعيد والأسعار العادلة.
            </p>
            <CTAButtons whatsappMessage="مرحباً، أرغب في الاستفسار عن خدمات الدهانات الداخلية." />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <img
              src={ABOUT_IMG}
              alt="غرفة معيشة بدهانات فاخرة"
              className="col-span-2 rounded-2xl shadow-lg w-full h-56 md:h-64 object-cover"
              loading="lazy"
            />
            {GALLERY.slice(0, 2).map((src, i) => (
              <img
                key={src}
                src={src}
                alt={i === 0 ? 'ديكور داخلي عصري' : 'تشطيب جدار بدهانات راقية'}
                className="rounded-2xl shadow-md w-full h-40 md:h-48 object-cover hover:scale-[1.02] transition-transform duration-300"
                loading="lazy"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Quote form */}
      <section id="quote-form" className="py-16 md:py-24 bg-white scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-start">
          <div className="lg:sticky lg:top-28">
            <span className="inline-block bg-gold-100 text-gold-800 font-bold text-sm px-4 py-1.5 rounded-full mb-4">
              عرض سعر مجاني
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-charcoal-900 leading-snug mb-6">
              اطلب عرض سعر الآن وسنعاود الاتصال بك في أسرع وقت
            </h2>
            <p className="text-charcoal-600 leading-relaxed mb-8">
              املأ النموذج بياناتك وسيتم إرسال طلبك مباشرة إلى واتساب الشركة،
              وسيتواصل معك فريقنا لمعاينة الموقع وتحديد السعر النهائي.
            </p>
            <div className="bg-sand-50 border border-sand-200 rounded-2xl p-6 space-y-4">
              {[
                'معاينة وتسعير دقيق بدون التزام',
                'استشارة مجانية في اختيار الألوان',
                'أسعار خاصة لعمائر وشقق كاملة',
              ].map((point) => (
                <div key={point} className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-gold-500/15 flex items-center justify-center shrink-0">
                    <span className="w-2 h-2 rounded-full bg-gold-500" />
                  </span>
                  <span className="text-charcoal-700 font-medium text-sm">{point}</span>
                </div>
              ))}
            </div>
          </div>
          <QuoteForm />
        </div>
      </section>

      {/* Link to services */}
      <section className="py-14 bg-charcoal-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-right">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
              تعرّف على جميع خدماتنا بالتفصيل
            </h2>
            <p className="text-sand-200">
              دهانات داخلية وخارجية، ديكورات مودرن، معالجة جدران، وتجديد شامل.
            </p>
          </div>
          <Link
            to="/services"
            className="flex items-center gap-2 bg-gold-500 hover:bg-gold-400 text-white font-bold px-8 py-4 rounded-xl transition-all duration-200 shadow-lg shrink-0"
          >
            صفحة خدماتنا والتواصل
            <ArrowLeft className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
