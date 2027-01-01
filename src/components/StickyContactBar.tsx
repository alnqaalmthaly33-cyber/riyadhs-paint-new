import { COMPANY_TEL, whatsappWithMessage } from '@/lib/constants';
import { trackContact } from '@/lib/tracking';
import { Phone, MessageCircle } from 'lucide-react';

/** Floating call & WhatsApp buttons, always visible while scrolling on every screen. */
export function StickyContactBar() {
  return (
    <div className="fixed bottom-5 left-4 z-40 flex flex-col gap-3">
      <a
        href={whatsappWithMessage('مرحباً، أرغب في طلب عرض سعر لخدمات الدهانات.')}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackContact('whatsapp')}
        aria-label="تواصل معنا عبر واتساب"
        className="group flex items-center gap-2 bg-[#25D366] text-white rounded-full shadow-lg shadow-[#25D366]/30 hover:shadow-xl hover:scale-105 active:scale-95 transition-all duration-200"
      >
        <span className="hidden sm:inline pl-2 font-bold text-sm whitespace-nowrap">
          تواصل واتساب
        </span>
        <span className="w-12 h-12 sm:w-11 sm:h-11 flex items-center justify-center">
          <MessageCircle className="w-6 h-6" />
        </span>
      </a>
      <a
        href={COMPANY_TEL}
        onClick={() => trackContact('call')}
        aria-label="اتصل بنا الآن"
        className="group flex items-center gap-2 bg-gold-500 text-white rounded-full shadow-lg shadow-gold-600/30 hover:bg-gold-400 hover:shadow-xl hover:scale-105 active:scale-95 transition-all duration-200"
      >
        <span className="hidden sm:inline pl-2 font-bold text-sm whitespace-nowrap">
          اتصل الآن
        </span>
        <span className="w-12 h-12 sm:w-11 sm:h-11 flex items-center justify-center">
          <Phone className="w-6 h-6" />
        </span>
      </a>
    </div>
  );
}
