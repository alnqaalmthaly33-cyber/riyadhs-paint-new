import { COMPANY_WHATSAPP } from '@/lib/constants';
import { DEV_WHATSAPP } from '@/lib/constants';
import { trackContact } from '@/lib/tracking';
import { Link } from './Link';
import { Paintbrush, Phone, MessageCircle } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-charcoal-900 text-sand-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-10 mb-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg bg-gold-gradient flex items-center justify-center">
                <Paintbrush className="w-5 h-5 text-charcoal-800" />
              </div>
              <div className="flex flex-col leading-tight">
                <span className="font-extrabold text-lg text-white">شركة نخبة الألوان</span>
                <span className="text-xs font-medium text-gold-400">للدهانات والديكور</span>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-sand-200/80">
              خدمات دهانات وتشطيبات احترافية في جميع أحياء مدينة الرياض،
              بجودة عالية وأسعار منافسة.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-white mb-4">روابط سريعة</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="hover:text-gold-400 transition-colors">
                  طلب عرض سعر
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-gold-400 transition-colors">
                  خدماتنا والتواصل
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-white mb-4">تواصل معنا</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href="tel:+966548817541"
                  onClick={() => trackContact('call')}
                  className="flex items-center gap-2 hover:text-gold-400 transition-colors"
                >
                  <Phone className="w-4 h-4 text-gold-400" />
                  <span dir="ltr">+966 54 881 7541</span>
                </a>
              </li>
              <li>
                <a
                  href={COMPANY_WHATSAPP}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackContact('whatsapp')}
                  className="flex items-center gap-2 hover:text-gold-400 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-gold-400" />
                  واتساب الشركة
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 pt-6 text-center">
          <a
            href={DEV_WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block text-xs text-sand-200/60 hover:text-gold-400 transition-colors"
          >
            <span className="block tracking-wide opacity-80 mb-0.5">
              Designed &amp; Developed by
            </span>
            <span className="font-semibold">تصميم وتطوير المواقع</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
