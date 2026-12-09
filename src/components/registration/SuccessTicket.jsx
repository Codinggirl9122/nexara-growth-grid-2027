import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  CheckCircle2,
  Calendar,
  Clock,
  MapPin,
  Phone,
  Mail,
  Copy,
  Check,
  UserPlus,
  Sparkles,
} from 'lucide-react'
import { EVENT_INFO } from '../../data/eventConfig'
import NexaraLogo from '../NexaraLogo'

export default function SuccessTicket({ registration, onRegisterAnother }) {
  const [copied, setCopied] = useState(false)

  const handleCopyId = async () => {
    try {
      await navigator.clipboard.writeText(registration.registrationId)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      // Clipboard may be unavailable in restricted contexts; ignore silently
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="space-y-6"
    >
      {/* Animated Confirmation Banner */}
      <div className="text-center">
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 0.1 }}
          className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#061B42] to-[#0755B8] text-[#F5D98D] ring-4 ring-[#D9AA43]/30 shadow-lg"
        >
          <CheckCircle2 className="h-8 w-8" />
        </motion.div>

        <h3 className="mt-3 font-[family-name:var(--font-display)] text-xl sm:text-2xl font-extrabold text-[#061B42]">
          Welcome, {registration.fullName}! You&apos;re on the Guest List!
        </h3>
        <p className="mt-1.5 mx-auto max-w-lg text-xs sm:text-sm leading-relaxed text-[#061B42]/80">
          Thank you for registering for{' '}
          <span className="font-semibold text-[#061B42]">Nexara Network – Growth Grid 2027</span>.
          Your seat is officially reserved, and we will be eagerly looking forward to welcoming you on{' '}
          <span className="font-semibold text-[#0755B8]">{EVENT_INFO.date}</span> at{' '}
          <span className="font-semibold text-[#061B42]">{EVENT_INFO.venueName}</span>.
        </p>

        {registration.emailSent ? (
          <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-[#0755B8]/25 bg-[#F5F9FF] px-4 py-1.5 text-xs font-semibold text-[#0755B8]">
            <Mail className="h-3.5 w-3.5 text-[#D9AA43]" />
            <span>
              Confirmation pass sent to <strong className="text-[#061B42]">{registration.emailAddress}</strong>
            </span>
          </div>
        ) : (
          <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-[#D9AA43]/40 bg-[#F5D98D]/15 px-4 py-1.5 text-xs font-semibold text-[#061B42]">
            <span>Please save or screenshot your Registration ID below for check-in</span>
          </div>
        )}
      </div>

      {/* Event-Ticket-Inspired Card */}
      <div className="overflow-hidden rounded-3xl border border-[#D9AA43]/55 bg-white shadow-[0_24px_60px_-18px_rgba(6,27,66,0.22)]">
        {/* Top Navy Ticket Header */}
        <div className="relative bg-nexara-hero px-5 py-4 sm:px-6 sm:py-5 text-white">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <NexaraLogo className="h-10 sm:h-11 w-auto mb-2" />
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F5D98D]">
                <Sparkles className="h-3.5 w-3.5" />
                Official Delegate Pass
              </span>
              <h4 className="mt-1 font-[family-name:var(--font-display)] text-xl sm:text-2xl font-bold tracking-tight">
                {EVENT_INFO.eventName}
              </h4>
              <p className="mt-0.5 text-xs tracking-[0.2em] uppercase text-[#35A9F5]">
                {EVENT_INFO.tagline}
              </p>
            </div>

            <div className="rounded-2xl border border-[#D9AA43]/55 bg-[#061B42]/80 px-4 py-3 text-left sm:text-right">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F5D98D]">
                Unique Registration ID
              </p>
              <div className="mt-1 flex items-center sm:justify-end gap-2">
                <span className="font-mono text-base sm:text-lg font-bold tracking-wider text-white">
                  {registration.registrationId}
                </span>
                <button
                  type="button"
                  onClick={handleCopyId}
                  aria-label="Copy Registration ID"
                  className="inline-flex items-center justify-center rounded-md border border-white/20 bg-white/10 p-1.5 text-[#F5D98D] hover:bg-white/20 transition cursor-pointer"
                >
                  {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Perforated Divider */}
        <div className="relative flex items-center bg-white">
          <span className="-ml-3 h-6 w-6 rounded-full border border-[#D9AA43]/40 bg-[#F5F9FF]" />
          <div className="flex-1 border-t-2 border-dashed border-[#061B42]/15 mx-2" />
          <span className="-mr-3 h-6 w-6 rounded-full border border-[#D9AA43]/40 bg-[#F5F9FF]" />
        </div>

        {/* Ticket Body */}
        <div className="px-6 py-6 sm:px-8 space-y-5">
          {/* Delegate Summary */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 rounded-2xl bg-[#F5F9FF] p-4 border border-[#0755B8]/12">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#0755B8]">
                Primary Delegate
              </p>
              <p className="mt-0.5 text-sm font-bold text-[#061B42]">
                {registration.fullName}
              </p>
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#0755B8]">
                Organization
              </p>
              <p className="mt-0.5 text-sm font-bold text-[#061B42]">
                {registration.companyName || 'Individual Attendee'}
              </p>
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#0755B8]">
                Seat Count
              </p>
              <p className="mt-0.5 text-sm font-bold text-[#061B42]">
                {registration.attendeesCount}{' '}
                {registration.attendeesCount === '1' ? 'Attendee' : 'Attendees'}
              </p>
            </div>
          </div>

          {registration.additionalAttendees?.length > 0 && (
            <div className="rounded-xl border border-[#061B42]/10 px-4 py-3 text-xs text-[#061B42]/80">
              <span className="font-semibold text-[#061B42]">Accompanying Delegates: </span>
              {registration.additionalAttendees.join(', ')}
            </div>
          )}

          {/* Event Logistics */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div className="flex items-start gap-3">
              <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-[#0755B8]" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#061B42]/55">
                  Event Date &amp; Time
                </p>
                <p className="font-semibold text-[#061B42]">{EVENT_INFO.date}</p>
                <p className="mt-0.5 flex items-center gap-1.5 text-xs text-[#061B42]/75">
                  <Clock className="h-3.5 w-3.5 text-[#D9AA43]" />
                  {EVENT_INFO.time}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0755B8]" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#061B42]/55">
                  Venue
                </p>
                <p className="font-semibold text-[#061B42]">{EVENT_INFO.venueName}</p>
                <p className="mt-0.5 text-xs leading-relaxed text-[#061B42]/75">
                  {EVENT_INFO.venueAddress}
                </p>
              </div>
            </div>
          </div>

          {/* Contact Desk */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 rounded-xl border border-[#D9AA43]/30 bg-[#F5D98D]/12 px-4 py-3 text-xs text-[#061B42]">
            <span className="font-semibold">Need assistance or group pass changes?</span>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href={EVENT_INFO.phoneHref}
                className="inline-flex items-center gap-1.5 font-semibold text-[#0755B8] hover:underline"
              >
                <Phone className="h-3.5 w-3.5" />
                {EVENT_INFO.phone}
              </a>
              <a
                href={EVENT_INFO.emailHref}
                className="inline-flex items-center gap-1.5 font-semibold text-[#0755B8] hover:underline"
              >
                <Mail className="h-3.5 w-3.5" />
                {EVENT_INFO.email}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Register Another Attendee Button */}
      <div className="flex justify-center pt-2">
        <button
          type="button"
          onClick={onRegisterAnother}
          className="inline-flex items-center gap-2 rounded-xl border border-[#0755B8]/30 bg-white px-6 py-3.5 text-sm font-bold text-[#061B42] shadow-sm hover:border-[#D9AA43] hover:bg-[#F5F9FF] transition cursor-pointer"
        >
          <UserPlus className="h-4 w-4 text-[#0755B8]" />
          Register Another Attendee
        </button>
      </div>
    </motion.div>
  )
}
