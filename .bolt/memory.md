# Project memory

## Product intent & audience

- Marketing/static site (Vite + React, React Router with hash routing for GitHub Pages compatibility) for a luxury painting & finishing company in Riyadh, Saudi Arabia.
- Company name applied site-wide: **شركة نخبة الألوان للدهانات والديكور** (header with gold subline "للدهانات والديكور", footer, page title, share metadata).
- Primary traffic source: TikTok Ads; visitors must convert quickly to service requests via WhatsApp/call.
- Two pages: (1) Landing page with quote-request form (name, phone, neighborhood, service type, optional details) submitting via pre-filled WhatsApp message; (2) Services & contact page listing six services (interior, exterior, apartment/building, decorative/modern, wall prep, renovation) with photos.
- Contact: phone/WhatsApp +966548817541 (tel: and wa.me links). No backend, no auth, no dashboard — leads arrive via WhatsApp only.
- Footer attribution link ("Designed & Developed by — تصميم وتطوير المواقع") opens WhatsApp to the developer's number as a marketing channel; keep it subtle/professional.

## Brand personality & voice

- Luxurious, premium, trustworthy; Arabic-first copy targeting homeowners in Riyadh.
- No fake testimonials, reviews, or fabricated achievement numbers.

## Visual design & UX direction

- Palette: white, beige, gold accents, elegant gray tones. Modern premium aesthetic.
- Arabic typography (Tajawal), full RTL layout.
- Realistic high-quality photos of painting/interior work; no cartoon imagery.
- Mobile-first, fully responsive; fast loading prioritized (ad traffic).
- Floating action buttons (replacing earlier fixed bottom bar): circular WhatsApp button (WhatsApp green) + circular call button (brand gold), fixed bottom-corner on all pages/screens, visible while scrolling, light shadow, subtle scale on hover/tap. On larger screens each shows a small label ("اتصل الآن" / "تواصل واتساب"); mobile shows compact circular buttons only. Positioned above footer without covering key content.
- Clear CTAs: "اطلب عرض السعر الآن", "اتصل بنا الآن", "تواصل معنا عبر واتساب".

## Decisions, constraints & rationale

- Static build targeting GitHub Pages → hash-based routing (no server config needed).
- Form submission opens WhatsApp chat with form data — deliberate no-database choice.
- TikTok Pixel scaffolded: single placeholder for Pixel ID; events PageView, Contact (call/WhatsApp clicks), SubmitForm, Lead — with deduplication, across both pages and mobile; build verified passing.
- Stack constraints per `.bolt/prompt` (Tailwind, lucide-react, `@/` alias) apply.

## Open questions & assumptions

- TikTok Pixel ID not yet provided; tracking scaffolded pending insertion.
- Image assets sourced externally; final brand imagery/ownership unconfirmed.
- Arabic-only copy — no English version requested.