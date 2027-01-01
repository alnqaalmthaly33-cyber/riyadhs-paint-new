import { CTAButtons } from '@/components/CTAButtons';
import { Link } from '@/components/Link';
import { trackContact } from '@/lib/tracking';
import { COMPANY_TEL } from '@/lib/constants';
import {
  Home,
  Building2,
  PaintRoller,
  Sparkles,
  Layers,
  RefreshCw,
  Phone,
  ArrowLeft,
  CheckCircle2,
} from 'lucide-react';

const SERVICES = [
  {
    icon: Home,
    title: 'دهانات داخلية للمنازل والفلل',
    desc: 'دهانات غرف وصالات ومجالس بجودة عالية وألوان ثابتة، مع تغطية كاملة وحماية للأثاث والأرضيات.',
    img: 'https://images.pexels.com/photos/6312361/pexels-photo-6312361.jpeg?auto=compress&cs=tinysrgb&w=900',
  },
  {
    icon: PaintRoller,
    title: 'دهانات خارجية',
    desc: 'دهانات واجهات وحوش وعمالق مقاومة للشمس والأمطار والغبار، تحافظ على رونق المبنى لسنوات.',
    img: 'https://images.pexels.com/photos/7031594/pexels-photo-7031594.jpeg?auto=compress&cs=tinysrgb&w=900',
  },
  {
    icon: Building2,
    title: 'دهانات شقق وعمائر',
    desc: 'تنفيذ مشاريع كاملة للشقق والعمائر السكنية بفرق عمل مجهزة وسرعة في الإنجاز وأسعار منافسة.',
    img: 'https://images.pexels.com/photos/8146336/pexels-photo-8146336.jpeg?auto=compress&cs=tinysrgb&w=900',
  },
  {
    icon: Sparkles,
    title: 'دهانات ديكورية ومودرن',
    desc: 'أفكار ديكورية عصرية: استايل، ديكورات جدران مميزة، وتنسيق ألوان يعكس ذوقك الخاص.',
    img: 'https://images.pexels.com/photos/19899076/pexels-photo-19899076.jpeg?auto=compress&cs=tinysrgb&w=900',
  },
  {
    icon: Layers,
    title: 'معالجة وتجهيز الجدران',
    desc: 'إصلاح الشقوق والتشققات، معجونة وبرومة وتسوية كاملة للجدران، لناتج نهائي ملساء ومتين.',
    img: 'https://images.pexels.com/photos/5691495/pexels-photo-5691495.jpeg?auto=compress&cs=tinysrgb&w=900',
  },
  {
    icon: RefreshCw,
    title: 'تجديد وإعادة دهان المنازل',
    desc: 'نجدد منزلك بأقل وقت وإزعاج: إزالة الدهانات القديمة، تجهيز، وإعادة دهان بلمسة عصرية.',
    img: 'https://images.pexels.com/photos/6764270/pexels-photo-6764270.jpeg?auto=compress&cs=tinysrgb&w=900',
  },
];

const GALLERY = [
  {
    src: 'https://images.pexels.com/photos/41491649/pexels-photo-41491649.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'صالة طعام بدهانات بيج فاخرة',
  },
  {
    src: 'https://images.pexels.com/photos/6538933/pexels-photo-6538933.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'ديكور داخلي مع لوحة فنية على الجدار',
  },
  {
    src: 'https://images.pexels.com/photos/7031603/pexels-photo-7031603.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'غرفة فارغة بعد الدهان والتجهيز',
  },
  {
    src: 'https://images.pexels.com/photos/5583116/pexels-photo-5583116.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'دهان جدار بالرولة أثناء التنفيذ',
  },
  {
    src: 'https://images.pexels.com/photos/7045316/pexels-photo-7045316.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'ديكور داخلي عصري بلمسات خشبية',
  },
  {
    src: 'https://images.pexels.com/photos/36153946/pexels-photo-36153946.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'فريق عمل أثناء تنفيذ أعمال الدهانات',
  },
];

export function ServicesPage() {
  return (
    <div className="animate-fade-in">
      {/* Hero */}
      <section className="bg-charcoal-900 py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl md:text-5xl font-extrabold text-white leading-snug mb-4">
            خدماتنا الدهانية والتشطيبات بالرياض
          </h1>
          <p className="text-lg text-sand-200 max-w-2xl mx-auto leading-relaxed mb-8">
            حلول دهانات متكاملة لكل احتياجات منزلك: من المعالجة والتجهيز حتى
            اللمسة الأخيرة، بجودة ثابتة ونتائج راقية.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a
              href={COMPANY_TEL}
              onClick={() => trackContact('call')}
              className="flex items-center justify-center gap-2 bg-gold-500 hover:bg-gold-400 text-white font-bold px-8 py-4 rounded-xl transition-all duration-200 shadow-lg"
            >
              <Phone className="w-5 h-5" />
              اتصل بنا الآن
            </a>
            <Link
              to="/"
              className="flex items-center justify-center gap-2 border-2 border-white/70 text-white hover:bg-white hover:text-charcoal-900 font-bold px-8 py-4 rounded-xl transition-all duration-200"
            >
              اطلب عرض سعر
              <ArrowLeft className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Services grid */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-extrabold text-charcoal-900 mb-4">
              ماذا نقدم لك؟
            </h2>
            <p className="text-charcoal-500 max-w-xl mx-auto">
              ست خدمات رئيسية تغطي كل ما يحتاجه منزلك من الدهانات والمعالجة،
              في جميع أحياء الرياض.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map(({ icon: Icon, title, desc, img }) => (
              <article
                key={title}
                className="group bg-white rounded-2xl overflow-hidden border border-sand-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
              >
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={img}
                    alt={title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/50 to-transparent" />
                  <div className="absolute bottom-4 right-4 w-11 h-11 rounded-xl bg-gold-gradient flex items-center justify-center shadow-lg">
                    <Icon className="w-5 h-5 text-charcoal-800" />
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="font-bold text-lg text-charcoal-900 mb-2">{title}</h3>
                  <p className="text-sm text-charcoal-500 leading-relaxed flex-1">{desc}</p>
                  <Link
                    to="/"
                    className="mt-4 inline-flex items-center gap-1.5 text-gold-700 font-bold text-sm hover:text-gold-800 transition-colors"
                  >
                    اطلب هذه الخدمة
                    <ArrowLeft className="w-4 h-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-16 md:py-20 bg-sand-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-extrabold text-charcoal-900 mb-4">
              من أعمالنا
            </h2>
            <p className="text-charcoal-500 max-w-xl mx-auto">
              لمحات من جودة التنفيذ والاهتمام بالتفاصيل في مشاريعنا داخل الرياض.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {GALLERY.map(({ src, alt }) => (
              <img
                key={src}
                src={src}
                alt={alt}
                loading="lazy"
                className="w-full h-40 md:h-56 object-cover rounded-2xl shadow-md hover:scale-[1.02] transition-transform duration-300"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Why us */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-charcoal-900 leading-snug mb-6">
                ما يميزنا في كل مشروع
              </h2>
              <ul className="space-y-4">
                {[
                  'فريق عمل مدرب وذو خبرة في جميع أنواع الدهانات',
                  'الالتزام الكامل بمواعيد البداية والتسليم',
                  'استخدام خامات أصلية من علامات تجارية موثوقة',
                  'نظافة تامة في موقع العمل بعد انتهاء المهمة',
                  'أسعار واضحة وشفافة بدون رسوم مخفية',
                ].map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-gold-500 shrink-0 mt-0.5" />
                    <span className="text-charcoal-700 leading-relaxed">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-charcoal-900 rounded-3xl p-8 md:p-10 text-center">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">
                جاهزون لخدمتك في أي حي بالرياض
              </h3>
              <p className="text-sand-200 mb-8 leading-relaxed">
                اتصل بنا الآن أو راسلنا على واتساب، وسنساعدك في اختيار الخدمة
                المناسبة وتحديد الموعد فورًا.
              </p>
              <CTAButtons variant="outline" whatsappMessage="مرحباً، أرغب في طلب خدمة دهانات بالرياض." />
              <Link
                to="/"
                className="mt-6 inline-flex items-center gap-2 text-gold-400 font-bold hover:text-gold-300 transition-colors"
              >
                أو اطلب عرض سعر مكتوب
                <ArrowLeft className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
