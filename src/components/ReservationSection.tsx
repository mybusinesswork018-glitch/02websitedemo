import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Calendar, CheckCircle2, Clock, MessageCircle, Phone, Users } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurant';

interface ReservationForm {
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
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

const GUEST_OPTIONS = ['1 Guest', '2 Guests', '3 Guests', '4 Guests', '5 Guests', '6 Guests', '8 Guests', '10+ Guests'];

function getTodayDateString() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function ReservationSection() {
  const prefersReducedMotion = useReducedMotion();
  const today = getTodayDateString();

  const [form, setForm] = useState<ReservationForm>({
    name: '',
    phone: '',
    date: today,
    time: '8:00 PM',
    guests: '4 Guests',
    requests: '',
  });
  const [error, setError] = useState<string | null>(null);
  const [submittedRequest, setSubmittedRequest] = useState<ReservationForm | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const trimmedName = form.name.trim();
    const digitsOnly = form.phone.replace(/\D/g, '');

    if (trimmedName.length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (digitsOnly.length < 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (!form.date || form.date < today) {
      setError('Please select today or an upcoming reservation date.');
      return;
    }

    setSubmittedRequest({ ...form, name: trimmedName });
  };

  const buildWhatsAppHref = (req: ReservationForm) => {
    const lines = [
      `Hello ${RESTAURANT_INFO.name},`,
      `I would like to request a table reservation:`,
      `• Name: ${req.name}`,
      `• Mobile: ${req.phone}`,
      `• Date: ${req.date}`,
      `• Preferred Time: ${req.time}`,
      `• Guests: ${req.guests}`,
      req.requests.trim() ? `• Special Requests: ${req.requests.trim()}` : '',
      `Kindly confirm availability.`,
    ].filter(Boolean);
    return `https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=${encodeURIComponent(
      lines.join('\n')
    )}`;
  };

  return (
    <section id="reserve" className="py-20 sm:py-28 bg-[#FAF8F3] text-[#181A18]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Hospitality Guidance & Direct Options */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-8"
          >
            <div className="space-y-4">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#977234]">
                Table Reservation Request
              </p>
              <h2
                className="font-display font-semibold text-[#0E241C] leading-[1.08]"
                style={{
                  fontSize: 'clamp(2.1rem, 3.8vw, 3.25rem)',
                  textWrap: 'balance',
                }}
              >
                Reserve Your Table
              </h2>
              <p className="text-base text-[#595E59] leading-relaxed">
                Prepare your table request for{' '}
                <strong className="font-medium text-[#0E241C]">{RESTAURANT_INFO.name}</strong>.
                We welcome diners every day from{' '}
                <span className="font-medium text-[#0E241C] tabular-nums">
                  11:00 AM – 11:30 PM
                </span>
                .
              </p>
            </div>

            <div className="p-5 bg-[#F6F2EA] border border-[#C8B89E]/75 rounded-sm space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#977234]">
                Confirmation Notice
              </p>
              <p className="text-sm text-[#323632] leading-relaxed">
                This website does not connect to an automated booking system. Submitting a request
                prepares your reservation details; final confirmation is provided directly by the
                restaurant via phone or WhatsApp.
              </p>
            </div>

            <div className="space-y-3 pt-2 border-t border-[#DFD5C5]">
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#8D7C64]">
                Direct Hospitality Desk
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href={RESTAURANT_INFO.phoneHref}
                  className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold tracking-wider uppercase bg-[#0E241C] text-[#FAF8F3] hover:bg-[#153328] transition-colors rounded-sm tabular-nums whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8914D]"
                >
                  <Phone className="w-4 h-4 text-[#D4B47B]" aria-hidden="true" />
                  <span>Call {RESTAURANT_INFO.phoneDisplay}</span>
                </a>

                <a
                  href={`https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=${encodeURIComponent(
                    `Hello ${RESTAURANT_INFO.name}, I would like to inquire about table availability.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold tracking-wider uppercase border border-[#0E241C]/30 text-[#0E241C] hover:bg-[#ECE4D6] transition-colors rounded-sm whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8914D]"
                >
                  <MessageCircle className="w-4 h-4 text-[#977234]" aria-hidden="true" />
                  <span>WhatsApp Desk</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Reservation Form or Prepared Request Card */}
          <div className="lg:col-span-7">
            {submittedRequest ? (
              <div className="bg-[#0E241C] text-[#FAF8F3] border border-[#D4B47B]/40 p-7 sm:p-10 rounded-sm space-y-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-6 h-6 text-[#D4B47B] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="space-y-1">
                    <p className="text-xs uppercase tracking-[0.16em] text-[#E5CFA2]">
                      Request Prepared · Pending Confirmation
                    </p>
                    <h3 className="font-display text-3xl font-medium text-[#FAF8F3]">
                      Thank you, {submittedRequest.name}
                    </h3>
                  </div>
                </div>

                <p className="text-sm text-[#ECE4D6]/90 leading-relaxed">
                  Your reservation is <strong>not yet confirmed</strong>. Please send these
                  details via WhatsApp or call the restaurant desk so our team can confirm your
                  table.
                </p>

                <dl className="grid sm:grid-cols-2 gap-4 p-5 bg-[#153328] border border-[#D4B47B]/25 rounded-sm text-sm">
                  <div>
                    <dt className="text-xs text-[#D4B47B] uppercase tracking-wider">Mobile</dt>
                    <dd className="mt-1 tabular-nums text-[#FAF8F3]">{submittedRequest.phone}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#D4B47B] uppercase tracking-wider">Guests</dt>
                    <dd className="mt-1 tabular-nums text-[#FAF8F3]">{submittedRequest.guests}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#D4B47B] uppercase tracking-wider">Date</dt>
                    <dd className="mt-1 tabular-nums text-[#FAF8F3]">{submittedRequest.date}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#D4B47B] uppercase tracking-wider">
                      Preferred Time
                    </dt>
                    <dd className="mt-1 tabular-nums text-[#FAF8F3]">{submittedRequest.time}</dd>
                  </div>
                  {submittedRequest.requests.trim() && (
                    <div className="sm:col-span-2">
                      <dt className="text-xs text-[#D4B47B] uppercase tracking-wider">
                        Special Requests
                      </dt>
                      <dd className="mt-1 text-[#ECE4D6]">{submittedRequest.requests}</dd>
                    </div>
                  )}
                </dl>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={buildWhatsAppHref(submittedRequest)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3.5 text-xs font-semibold tracking-wider uppercase bg-[#D4B47B] text-[#0E241C] hover:bg-[#E5CFA2] transition-colors rounded-sm whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Send Request via WhatsApp</span>
                  </a>

                  <a
                    href={RESTAURANT_INFO.phoneHref}
                    className="inline-flex items-center gap-2 px-6 py-3.5 text-xs font-semibold tracking-wider uppercase border border-[#D4B47B]/55 text-[#FAF8F3] hover:bg-[#FAF8F3]/10 transition-colors rounded-sm whitespace-nowrap tabular-nums"
                  >
                    <Phone className="w-4 h-4" aria-hidden="true" />
                    <span>Call {RESTAURANT_INFO.phoneDisplay}</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setSubmittedRequest(null)}
                    className="px-4 py-3 text-xs font-medium text-[#DFD5C5] hover:text-[#FAF8F3] underline underline-offset-4"
                  >
                    Edit Details
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="bg-[#F6F2EA] border border-[#C8B89E] p-6 sm:p-10 rounded-sm space-y-6"
              >
                {error && (
                  <div
                    role="alert"
                    className="p-3.5 bg-[#0E241C] text-[#FAF8F3] border border-[#D4B47B] rounded-sm text-sm"
                  >
                    {error}
                  </div>
                )}

                <div className="grid sm:grid-cols-2 gap-5">
                  <label className="block space-y-1.5">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#0E241C]">
                      Customer Name *
                    </span>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Enter your full name"
                      className="w-full px-4 py-3 text-sm bg-[#FAF8F3] border border-[#C8B89E] rounded-sm text-[#181A18] placeholder:text-[#8D7C64] focus:outline-none focus:border-[#0E241C]"
                    />
                  </label>

                  <label className="block space-y-1.5">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#0E241C]">
                      Mobile Number *
                    </span>
                    <input
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+91 98XXXXXXXX"
                      className="w-full px-4 py-3 text-sm bg-[#FAF8F3] border border-[#C8B89E] rounded-sm text-[#181A18] placeholder:text-[#8D7C64] tabular-nums focus:outline-none focus:border-[#0E241C]"
                    />
                  </label>

                  <label className="block space-y-1.5">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#0E241C] flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-[#977234]" aria-hidden="true" />
                      Reservation Date *
                    </span>
                    <input
                      type="date"
                      required
                      min={today}
                      value={form.date}
                      onChange={(e) => setForm({ ...form, date: e.target.value })}
                      className="w-full px-4 py-3 text-sm bg-[#FAF8F3] border border-[#C8B89E] rounded-sm text-[#181A18] tabular-nums focus:outline-none focus:border-[#0E241C]"
                    />
                  </label>

                  <label className="block space-y-1.5">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#0E241C] flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#977234]" aria-hidden="true" />
                      Preferred Time *
                    </span>
                    <select
                      value={form.time}
                      onChange={(e) => setForm({ ...form, time: e.target.value })}
                      className="w-full px-4 py-3 text-sm bg-[#FAF8F3] border border-[#C8B89E] rounded-sm text-[#181A18] tabular-nums focus:outline-none focus:border-[#0E241C]"
                    >
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="block space-y-1.5 sm:col-span-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#0E241C] flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5 text-[#977234]" aria-hidden="true" />
                      Number of Guests *
                    </span>
                    <select
                      value={form.guests}
                      onChange={(e) => setForm({ ...form, guests: e.target.value })}
                      className="w-full px-4 py-3 text-sm bg-[#FAF8F3] border border-[#C8B89E] rounded-sm text-[#181A18] tabular-nums focus:outline-none focus:border-[#0E241C]"
                    >
                      {GUEST_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="block space-y-1.5 sm:col-span-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#0E241C]">
                      Special Requests (Optional)
                    </span>
                    <textarea
                      rows={3}
                      value={form.requests}
                      onChange={(e) => setForm({ ...form, requests: e.target.value })}
                      placeholder="Seating preference, family celebration notes, or dietary considerations..."
                      className="w-full px-4 py-3 text-sm bg-[#FAF8F3] border border-[#C8B89E] rounded-sm text-[#181A18] placeholder:text-[#8D7C64] focus:outline-none focus:border-[#0E241C]"
                    />
                  </label>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="px-8 py-4 text-xs font-semibold tracking-wider uppercase bg-[#0E241C] text-[#FAF8F3] hover:bg-[#153328] transition-colors rounded-sm whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8914D]"
                  >
                    Reserve Your Table
                  </button>

                  <span className="text-xs text-[#595E59]">
                    Requires confirmation from the restaurant
                  </span>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
