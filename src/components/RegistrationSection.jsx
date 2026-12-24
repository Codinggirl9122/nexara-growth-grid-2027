import { motion } from 'framer-motion'
import { CalendarCheck2, CheckCircle2, HeartHandshake, Mail, Phone, Sparkles } from 'lucide-react'
import { EVENT_INFO } from '../data/eventConfig'

export default function RegistrationSection({ onOpenThankYou }) {
  return (
    <section
      id="register"
      className="relative z-10 bg-invitation-stage pt-2 pb-12 sm:pb-14 scroll-mt-18"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4 }}
          className="overflow-hidden rounded-2xl border border-[#D9AA43]/55 bg-white shadow-[0_22px_55px_-18px_rgba(6,27,66,0.2)]"
        >
          {/* Card Header Banner */}
          <div className="bg-gradient-to-r from-[#04122D] via-[#061B42] to-[#073B84] px-5 py-3.5 sm:px-7 sm:py-4 border-b-2 border-[#D9AA43] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-white">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#F5D98D]">
                Registration Closed
              </p>
              <h2 className="mt-0.5 font-[family-name:var(--font-display)] text-lg sm:text-xl font-extrabold text-white">
                GROWTH GRID 2027 Has Concluded
              </h2>
            </div>
            <div className="inline-flex items-center gap-1.5 self-start sm:self-auto rounded-full border border-[#D9AA43]/50 bg-[#04122D]/65 px-3 py-1 text-[11px] font-semibold text-[#F5D98D]">
              <CalendarCheck2 className="h-3.5 w-3.5 text-[#35A9F5]" />
              Concluded • 23 Dec 2026
            </div>
          </div>

          {/* Respectful Event Concluded Body */}
          <div className="p-5 sm:p-8 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-[#D9AA43]/60 bg-gradient-to-br from-[#061B42] to-[#0755B8] text-[#F5D98D] shadow-[0_10px_25px_-10px_rgba(6,27,66,0.55)]">
              <CheckCircle2 className="h-7 w-7" />
            </div>

            <div className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-[#0755B8]/15 bg-[#F5F9FF] px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#0755B8]">
              <Sparkles className="h-3.5 w-3.5 text-[#D9AA43]" />
              Thank You for Your Overwhelming Response
            </div>

            <h3 className="mt-3 font-[family-name:var(--font-display)] text-xl sm:text-2xl font-extrabold text-[#061B42]">
              We Sincerely Appreciate Your Participation
            </h3>

            <p className="mt-3 mx-auto max-w-xl text-sm leading-relaxed text-[#061B42]/85">
              Our event <strong>{EVENT_INFO.brand} &ndash; {EVENT_INFO.eventName}</strong>, held on{' '}
              <strong>{EVENT_INFO.date}</strong> at <strong>{EVENT_INFO.venueName}</strong>, has now
              successfully concluded. Delegate registrations are officially closed.
            </p>

            <p className="mt-2.5 mx-auto max-w-xl text-xs sm:text-sm leading-relaxed text-[#061B42]/75">
              We express our heartfelt gratitude to every guest, ISP &amp; LCO leader, technology
              partner, sponsor, media partner, and team member who helped make the official launch
              of <strong>{EVENT_INFO.launchProduct}</strong> a remarkable success.
            </p>

            {/* Post-Event Next Steps */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
              <div className="rounded-xl border border-[#D9AA43]/35 bg-[#F5F9FF] p-4">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#0755B8]">
                  Interested in {EVENT_INFO.launchProduct}?
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#061B42]/80">
                  Missed the event or want a personalized walkthrough of {EVENT_INFO.launchProduct}?
                  Reach out to our team for post-event demos and partnership opportunities.
                </p>
              </div>

              <div className="rounded-xl border border-[#D9AA43]/35 bg-[#F5F9FF] p-4">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#0755B8]">
                  Connect With Team Nexara
                </p>
                <div className="mt-2 space-y-1.5 text-xs font-semibold text-[#061B42]">
                  <a
                    href={EVENT_INFO.phoneHref}
                    className="flex items-center gap-2 hover:text-[#0755B8] transition-colors"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#D9AA43]" />
                    <span>{EVENT_INFO.phone}</span>
                  </a>
                  <a
                    href={EVENT_INFO.emailHref}
                    className="flex items-center gap-2 hover:text-[#0755B8] transition-colors"
                  >
                    <Mail className="h-3.5 w-3.5 text-[#D9AA43]" />
                    <span>{EVENT_INFO.email}</span>
                  </a>
                </div>
              </div>
            </div>

            {onOpenThankYou && (
              <div className="mt-6">
                <button
                  type="button"
                  onClick={onOpenThankYou}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-gold-gradient px-6 py-2.5 text-xs sm:text-sm font-extrabold tracking-wide text-[#061B42] shadow-[0_8px_20px_-6px_rgba(217,170,67,0.7)] ring-1 ring-[#F5D98D] hover:brightness-105 active:scale-[0.99] transition cursor-pointer"
                >
                  <HeartHandshake className="h-4 w-4" />
                  View Thank You Note
                </button>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
