import { Link } from './Link';
import { COMPANY_PHONE_DISPLAY, COMPANY_TEL } from '@/lib/constants';
import { trackContact } from '@/lib/tracking';
import { Phone, Paintbrush } from 'lucide-react';

export function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-sand-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-lg bg-gold-gradient flex items-center justify-center">
            <Paintbrush className="w-5 h-5 text-charcoal-800" />
          </div>
          <div className="flex flex-col leading-tight">
            <span className="font-extrabold text-base text-charcoal-900">
              شركة نخبة الألوان
            </span>
            <span className="text-[11px] font-medium text-gold-700">
              للدهانات والديكور
            </span>
          </div>
        </Link>
        <nav className="hidden md:flex items-center gap-8">
          <Link to="/" className="text-charcoal-700 hover:text-gold-600 font-medium transition-colors">
            طلب عرض سعر
          </Link>
          <Link to="/services" className="text-charcoal-700 hover:text-gold-600 font-medium transition-colors">
            خدماتنا والتواصل
          </Link>
        </nav>
        <a
          href={COMPANY_TEL}
          onClick={() => trackContact('call')}
          className="flex items-center gap-2 bg-charcoal-900 text-white px-4 py-2 rounded-lg hover:bg-charcoal-700 transition-colors font-semibold text-sm"
          dir="ltr"
        >
          <Phone className="w-4 h-4" />
          {COMPANY_PHONE_DISPLAY}
        </a>
      </div>
      {/* Mobile nav */}
      <div className="md:hidden flex border-t border-sand-200">
        <Link
          to="/"
          className="flex-1 text-center py-2.5 text-sm font-semibold text-charcoal-700 hover:bg-sand-50 transition-colors"
        >
          طلب عرض سعر
        </Link>
        <Link
          to="/services"
          className="flex-1 text-center py-2.5 text-sm font-semibold text-charcoal-700 hover:bg-sand-50 transition-colors border-r border-sand-200"
        >
          خدماتنا
        </Link>
      </div>
    </header>
  );
}
