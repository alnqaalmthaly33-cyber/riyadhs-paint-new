import { COMPANY_TEL, COMPANY_PHONE_DISPLAY, whatsappWithMessage } from '@/lib/constants';
import { trackContact } from '@/lib/tracking';
import { Phone, MessageCircle } from 'lucide-react';

interface CTAButtonsProps {
  whatsappMessage?: string;
  variant?: 'primary' | 'outline';
}

export function CTAButtons({
  whatsappMessage = 'مرحباً، أرغب في الاستفسار عن خدمات الدهانات.',
  variant = 'primary',
}: CTAButtonsProps) {
  const isOutline = variant === 'outline';
  const callClasses = isOutline
    ? 'border-2 border-charcoal-900 text-charcoal-900 hover:bg-charcoal-900 hover:text-white'
    : 'bg-charcoal-900 text-white hover:bg-charcoal-700';
  const waClasses = isOutline
    ? 'border-2 border-gold-500 text-gold-700 hover:bg-gold-500 hover:text-white'
    : 'bg-gold-500 text-white hover:bg-gold-600';

  return (
    <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
      <a
        href={COMPANY_TEL}
        onClick={() => trackContact('call')}
        className={`flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold transition-all duration-200 ${callClasses}`}
      >
        <Phone className="w-5 h-5" />
        اتصل بنا الآن
      </a>
      <a
        href={whatsappWithMessage(whatsappMessage)}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackContact('whatsapp')}
        className={`flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold transition-all duration-200 ${waClasses}`}
      >
        <MessageCircle className="w-5 h-5" />
        تواصل معنا عبر واتساب
      </a>
    </div>
  );
}
