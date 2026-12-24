import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CalendarCheck2, Mail, MapPin, Phone, Sparkles, X } from 'lucide-react'
import { EVENT_INFO } from '../data/eventConfig'
import NexaraLogo from './NexaraLogo'

export default function ThankYouModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="thank-you-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#04122D]/75 backdrop-blur-sm p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.26, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl border border-[#D9AA43]/75 bg-white shadow-[0_28px_70px_-15px_rgba(4,18,45,0.65)]"
          >
            {/* Navy & Gold Header */}
            <div className="relative bg-gradient-to-r from-[#04122D] via-[#061B42] to-[#073B84] px-5 pt-5 pb-4 sm:px-7 sm:pt-6 sm:pb-5 border-b-2 border-[#D9AA43] text-center text-white">
              <button
                type="button"
                onClick={onClose}
                aria-label="Close thank you popup"
                className="absolute right-3.5 top-3.5 flex h-8 w-8 items-center justify-center rounded-full border border-[#D9AA43]/50 bg-[#04122D]/75 text-[#F5D98D] hover:bg-[#0755B8] hover:text-white transition cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex justify-center mb-2.5">
                <NexaraLogo className="h-9 sm:h-10 w-auto" />
              </div>

              <div className="inline-flex items-center gap-1.5 rounded-full border border-[#D9AA43]/60 bg-[#04122D]/70 px-3 py-0.5 text-[10px] font-bold uppercase tracking-[0.2em] text-[#F5D98D]">
                <Sparkles className="h-3 w-3 text-[#F5D98D]" />
                Event Concluded • 23 Dec 2026
              </div>

              <h2
                id="thank-you-modal-title"
                className="mt-2 font-[family-name:var(--font-display)] text-xl sm:text-2xl font-extrabold leading-snug text-white"
              >
                Thank You for Making{' '}
                <span className="bg-gradient-to-r from-[#F5D98D] via-[#D9AA43] to-[#F5D98D] bg-clip-text text-transparent">
                  GROWTH GRID 2027
                </span>{' '}
                a Grand Success!
              </h2>
            </div>

            {/* Body */}
            <div className="px-5 py-5 sm:px-7 sm:py-6 text-center text-[#061B42]">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-[#0755B8]/20 bg-[#F5F9FF] px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#0755B8]">
                <CalendarCheck2 className="h-3.5 w-3.5 text-[#D9AA43]" />
                Registrations Are Now Closed
              </div>

              <p className="mt-3.5 text-sm leading-relaxed text-[#061B42]/90">
                <strong>NEXARA NETWORK – GROWTH GRID 2027</strong> has successfully concluded.
                We extend our deepest gratitude to all our esteemed guests, industry leaders,
                partners, sponsors, and team members for making the official launch of{' '}
                <strong>{EVENT_INFO.launchProduct}</strong> an unforgettable milestone.
              </p>

              <p className="mt-2.5 text-xs sm:text-[13px] leading-relaxed text-[#061B42]/75">
                Registrations are no longer active as the event has concluded. For post-event
                inquiries, collaborations, or {EVENT_INFO.launchProduct} demos, please reach out to
                our team anytime.
              </p>

              {/* Venue & Date Mini Box */}
              <div className="mt-4 rounded-xl border border-[#D9AA43]/40 bg-[#F5F9FF] px-4 py-3 text-left text-xs text-[#061B42]/85 space-y-1.5">
                <div className="flex items-start gap-2">
                  <CalendarCheck2 className="h-3.5 w-3.5 mt-0.5 shrink-0 text-[#0755B8]" />
                  <span>
                    <strong>Held On:</strong> {EVENT_INFO.date} ({EVENT_INFO.time})
                  </span>
                </div>
                <div className="flex items-start gap-2">
                  <MapPin className="h-3.5 w-3.5 mt-0.5 shrink-0 text-[#0755B8]" />
                  <span>
                    <strong>Venue:</strong> {EVENT_INFO.venueName}, Greater Noida West
                  </span>
                </div>
              </div>

              {/* Contact Links */}
              <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5 text-xs">
                <a
                  href={EVENT_INFO.phoneHref}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#0755B8]/20 bg-white px-3 py-1.5 font-semibold text-[#061B42] hover:border-[#D9AA43] hover:text-[#0755B8] transition"
                >
                  <Phone className="h-3.5 w-3.5 text-[#0755B8]" />
                  {EVENT_INFO.phone}
                </a>
                <a
                  href={EVENT_INFO.emailHref}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#0755B8]/20 bg-white px-3 py-1.5 font-semibold text-[#061B42] hover:border-[#D9AA43] hover:text-[#0755B8] transition"
                >
                  <Mail className="h-3.5 w-3.5 text-[#0755B8]" />
                  {EVENT_INFO.email}
                </a>
              </div>

              <div className="mt-5">
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full sm:w-auto inline-flex items-center justify-center rounded-xl bg-gold-gradient px-7 py-2.5 text-xs sm:text-sm font-extrabold tracking-wide text-[#061B42] shadow-[0_8px_20px_-6px_rgba(217,170,67,0.75)] ring-1 ring-[#F5D98D] hover:brightness-105 active:scale-[0.99] transition cursor-pointer"
                >
                  Continue to Event Page
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
