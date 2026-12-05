import { memo, useState } from 'react';
import { Calendar, CheckCircle2, Clock, MessageCircle, Phone, Users } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurant';
import { Reveal } from './Reveal';
import { useInView } from '../hooks/useInView';
import { useLanguage } from '../i18n/LanguageContext';

interface ReservationForm {
  name: string;
  phone: string;
  date: string;
  time: string;
  guestIndex: number;
  requests: string;
}

const TIME_SLOTS = [
  '11:30 AM',
  '12:30 PM',
  '1:30 PM',
  '2:30 PM',
  '7:00 PM',
  '7:30 PM',
  '8:00 PM',
  '8:30 PM',
  '9:00 PM',
  '9:30 PM',
  '10:00 PM',
  '10:30 PM',
];

function getTodayDateString() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export const ReservationSection = memo(function ReservationSection() {
  const { t } = useLanguage();
  const today = getTodayDateString();
  const { ref: leftRef, isInView: leftVisible } = useInView<HTMLDivElement>();

  const [form, setForm] = useState<ReservationForm>({
    name: '',
    phone: '',
    date: today,
    time: '8:00 PM',
    guestIndex: 3,
    requests: '',
  });
  const [errorKey, setErrorKey] = useState<'name' | 'phone' | 'date' | null>(null);
  const [submittedRequest, setSubmittedRequest] = useState<ReservationForm | null>(null);

  const errorMessage =
    errorKey === 'name'
      ? t.reservation.form.errorName
      : errorKey === 'phone'
      ? t.reservation.form.errorPhone
      : errorKey === 'date'
      ? t.reservation.form.errorDate
      : null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorKey(null);

    const trimmedName = form.name.trim();
    const digitsOnly = form.phone.replace(/\D/g, '');

    if (trimmedName.length < 2) {
      setErrorKey('name');
      return;
    }
    if (digitsOnly.length < 10) {
      setErrorKey('phone');
      return;
    }
    if (!form.date || form.date < today) {
      setErrorKey('date');
      return;
    }

    setSubmittedRequest({ ...form, name: trimmedName });
  };

  const getGuestLabel = (idx: number) =>
    t.reservation.form.guestOptions[idx] || t.reservation.form.guestOptions[3];

  const buildWhatsAppHref = (req: ReservationForm) => {
    const lines = [
      t.reservation.submitted.whatsappHeader,
      t.reservation.submitted.whatsappIntro,
      `• ${t.reservation.form.nameLabel.replace(' *', '')}: ${req.name}`,
      `• ${t.reservation.submitted.mobileLabel}: ${req.phone}`,
      `• ${t.reservation.submitted.dateLabel}: ${req.date}`,
      `• ${t.reservation.submitted.timeLabel}: ${req.time}`,
      `• ${t.reservation.submitted.guestsLabel}: ${getGuestLabel(req.guestIndex)}`,
      req.requests.trim()
        ? `• ${t.reservation.submitted.requestsLabel}: ${req.requests.trim()}`
        : '',
      t.reservation.submitted.whatsappFooter,
    ].filter(Boolean);
    return `https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=${encodeURIComponent(
      lines.join('\n')
    )}`;
  };

  return (
    <section id="reserve" className="perf-section py-16 sm:py-24 lg:py-28 bg-[#FAF8F3] text-[#181A18]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Hospitality Guidance & Direct Options */}
          <div
            ref={leftRef}
            className={`lg:col-span-5 min-w-0 space-y-8 reveal-up ${leftVisible ? 'is-visible' : ''}`}
          >
            <div className="space-y-4">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#977234]">
                {t.reservation.eyebrow}
              </p>
              <h2
                className="font-display font-semibold text-[#0E241C] leading-[1.12]"
                style={{
                  fontSize: 'clamp(1.9rem, 3.6vw, 3.2rem)',
                  textWrap: 'balance',
                }}
              >
                {t.reservation.headline}
              </h2>
              <p className="text-base text-[#595E59] leading-relaxed">
                {t.reservation.introBefore}
                <strong className="font-medium text-[#0E241C]">{RESTAURANT_INFO.name}</strong>
                {t.reservation.introMiddle}
                <span className="font-medium text-[#0E241C] tabular-nums">
                  11:00 AM – 11:30 PM
                </span>
                {t.reservation.introAfter}
              </p>
            </div>

            <div className="luxury-card-light p-5 bg-[#F6F2EA] border border-[#C8B89E]/75 rounded-sm space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#977234]">
                {t.reservation.noticeTitle}
              </p>
              <p className="text-sm text-[#323632] leading-relaxed">{t.reservation.noticeBody}</p>
            </div>

            <div className="space-y-3 pt-2 border-t border-[#DFD5C5]">
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#8D7C64]">
                {t.reservation.directDeskLabel}
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href={RESTAURANT_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-semibold tracking-wider uppercase bg-[#0E241C] text-[#FAF8F3] hover:bg-[#153328] transition-colors rounded-sm tabular-nums whitespace-normal sm:whitespace-nowrap text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8914D]"
                >
                  <Phone className="w-4 h-4 text-[#D4B47B] shrink-0" aria-hidden="true" />
                  <span>{t.reservation.callBtn}</span>
                </a>

                <a
                  href={`https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=${encodeURIComponent(
                    t.reservation.whatsappGeneralMessage
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-semibold tracking-wider uppercase border border-[#0E241C]/30 text-[#0E241C] hover:bg-[#ECE4D6] transition-colors rounded-sm whitespace-normal sm:whitespace-nowrap text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8914D]"
                >
                  <MessageCircle className="w-4 h-4 text-[#977234] shrink-0" aria-hidden="true" />
                  <span>{t.reservation.whatsappDeskBtn}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Reservation Form or Prepared Request Card */}
          <Reveal delayMs={120} durationMs={820} className="lg:col-span-7 min-w-0">
            {submittedRequest ? (
              <div className="bg-[#0E241C] text-[#FAF8F3] border border-[#D4B47B]/40 p-5 sm:p-10 rounded-sm space-y-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-6 h-6 text-[#D4B47B] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="space-y-1 min-w-0">
                    <p className="text-xs uppercase tracking-[0.16em] text-[#E5CFA2]">
                      {t.reservation.submitted.statusLabel}
                    </p>
                    <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#FAF8F3] break-words">
                      {t.reservation.submitted.thankYouPrefix} {submittedRequest.name}
                    </h3>
                  </div>
                </div>

                <p className="text-sm text-[#ECE4D6]/90 leading-relaxed">
                  {t.reservation.submitted.disclaimerBefore}
                  <strong>{t.reservation.submitted.disclaimerStrong}</strong>
                  {t.reservation.submitted.disclaimerAfter}
                </p>

                <dl className="grid sm:grid-cols-2 gap-4 p-4 sm:p-5 bg-[#153328] border border-[#D4B47B]/25 rounded-sm text-sm">
                  <div className="min-w-0">
                    <dt className="text-xs text-[#D4B47B] uppercase tracking-wider">
                      {t.reservation.submitted.mobileLabel}
                    </dt>
                    <dd className="mt-1 tabular-nums text-[#FAF8F3] break-words">
                      {submittedRequest.phone}
                    </dd>
                  </div>
                  <div className="min-w-0">
                    <dt className="text-xs text-[#D4B47B] uppercase tracking-wider">
                      {t.reservation.submitted.guestsLabel}
                    </dt>
                    <dd className="mt-1 tabular-nums text-[#FAF8F3]">
                      {getGuestLabel(submittedRequest.guestIndex)}
                    </dd>
                  </div>
                  <div className="min-w-0">
                    <dt className="text-xs text-[#D4B47B] uppercase tracking-wider">
                      {t.reservation.submitted.dateLabel}
                    </dt>
                    <dd className="mt-1 tabular-nums text-[#FAF8F3]">{submittedRequest.date}</dd>
                  </div>
                  <div className="min-w-0">
                    <dt className="text-xs text-[#D4B47B] uppercase tracking-wider">
                      {t.reservation.submitted.timeLabel}
                    </dt>
                    <dd className="mt-1 tabular-nums text-[#FAF8F3]">{submittedRequest.time}</dd>
                  </div>
                  {submittedRequest.requests.trim() && (
                    <div className="sm:col-span-2 min-w-0">
                      <dt className="text-xs text-[#D4B47B] uppercase tracking-wider">
                        {t.reservation.submitted.requestsLabel}
                      </dt>
                      <dd className="mt-1 text-[#ECE4D6] break-words">
                        {submittedRequest.requests}
                      </dd>
                    </div>
                  )}
                </dl>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={buildWhatsAppHref(submittedRequest)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3.5 text-xs font-semibold tracking-wider uppercase bg-[#D4B47B] text-[#0E241C] hover:bg-[#E5CFA2] transition-colors rounded-sm whitespace-normal sm:whitespace-nowrap text-center"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{t.reservation.submitted.sendWhatsappBtn}</span>
                  </a>

                  <a
                    href={RESTAURANT_INFO.phoneHref}
                    className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3.5 text-xs font-semibold tracking-wider uppercase border border-[#D4B47B]/55 text-[#FAF8F3] hover:bg-[#FAF8F3]/10 transition-colors rounded-sm whitespace-normal sm:whitespace-nowrap text-center tabular-nums"
                  >
                    <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{t.reservation.submitted.callBtn}</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setSubmittedRequest(null)}
                    className="px-4 py-3 text-xs font-medium text-[#DFD5C5] hover:text-[#FAF8F3] underline underline-offset-4"
                  >
                    {t.reservation.submitted.editBtn}
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="bg-[#F6F2EA] border border-[#C8B89E] p-5 sm:p-10 rounded-sm space-y-6"
              >
                {errorMessage && (
                  <div
                    role="alert"
                    className="p-3.5 bg-[#0E241C] text-[#FAF8F3] border border-[#D4B47B] rounded-sm text-sm"
                  >
                    {errorMessage}
                  </div>
                )}

                <div className="grid sm:grid-cols-2 gap-5">
                  <label className="block min-w-0 space-y-1.5">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#0E241C]">
                      {t.reservation.form.nameLabel}
                    </span>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder={t.reservation.form.namePlaceholder}
                      className="w-full min-w-0 max-w-full px-4 py-3 text-sm bg-[#FAF8F3] border border-[#C8B89E] rounded-sm text-[#181A18] placeholder:text-[#8D7C64] focus:outline-none focus:border-[#0E241C]"
                    />
                  </label>

                  <label className="block min-w-0 space-y-1.5">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#0E241C]">
                      {t.reservation.form.phoneLabel}
                    </span>
                    <input
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder={t.reservation.form.phonePlaceholder}
                      className="w-full min-w-0 max-w-full px-4 py-3 text-sm bg-[#FAF8F3] border border-[#C8B89E] rounded-sm text-[#181A18] placeholder:text-[#8D7C64] tabular-nums focus:outline-none focus:border-[#0E241C]"
                    />
                  </label>

                  <label className="block min-w-0 space-y-1.5">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#0E241C] flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-[#977234] shrink-0" aria-hidden="true" />
                      {t.reservation.form.dateLabel}
                    </span>
                    <input
                      type="date"
                      required
                      min={today}
                      value={form.date}
                      onChange={(e) => setForm({ ...form, date: e.target.value })}
                      className="block w-full min-w-0 max-w-full px-4 py-3 text-sm bg-[#FAF8F3] border border-[#C8B89E] rounded-sm text-[#181A18] tabular-nums focus:outline-none focus:border-[#0E241C]"
                    />
                  </label>

                  <label className="block min-w-0 space-y-1.5">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#0E241C] flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#977234] shrink-0" aria-hidden="true" />
                      {t.reservation.form.timeLabel}
                    </span>
                    <select
                      value={form.time}
                      onChange={(e) => setForm({ ...form, time: e.target.value })}
                      className="w-full min-w-0 max-w-full px-4 py-3 text-sm bg-[#FAF8F3] border border-[#C8B89E] rounded-sm text-[#181A18] tabular-nums focus:outline-none focus:border-[#0E241C]"
                    >
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="block min-w-0 space-y-1.5 sm:col-span-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#0E241C] flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5 text-[#977234] shrink-0" aria-hidden="true" />
                      {t.reservation.form.guestsLabel}
                    </span>
                    <select
                      value={form.guestIndex}
                      onChange={(e) => setForm({ ...form, guestIndex: Number(e.target.value) })}
                      className="w-full min-w-0 max-w-full px-4 py-3 text-sm bg-[#FAF8F3] border border-[#C8B89E] rounded-sm text-[#181A18] tabular-nums focus:outline-none focus:border-[#0E241C]"
                    >
                      {t.reservation.form.guestOptions.map((opt, idx) => (
                        <option key={opt} value={idx}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="block min-w-0 space-y-1.5 sm:col-span-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#0E241C]">
                      {t.reservation.form.requestsLabel}
                    </span>
                    <textarea
                      rows={3}
                      value={form.requests}
                      onChange={(e) => setForm({ ...form, requests: e.target.value })}
                      placeholder={t.reservation.form.requestsPlaceholder}
                      className="w-full min-w-0 max-w-full px-4 py-3 text-sm bg-[#FAF8F3] border border-[#C8B89E] rounded-sm text-[#181A18] placeholder:text-[#8D7C64] focus:outline-none focus:border-[#0E241C]"
                    />
                  </label>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="w-full sm:w-auto px-6 sm:px-8 py-4 text-xs font-semibold tracking-wider uppercase bg-[#0E241C] text-[#FAF8F3] hover:bg-[#153328] transition-colors rounded-sm whitespace-normal sm:whitespace-nowrap text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8914D]"
                  >
                    {t.reservation.form.submitBtn}
                  </button>

                  <span className="text-xs text-[#595E59]">
                    {t.reservation.form.requiresConfirmationNote}
                  </span>
                </div>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
});
