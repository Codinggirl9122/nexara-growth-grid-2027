import { HeartHandshake, Phone } from 'lucide-react'
import { EVENT_INFO } from '../data/eventConfig'
import NexaraLogo from './NexaraLogo'

export default function Navbar({ onOpenThankYou }) {
  const handleThankYouClick = (e) => {
    e.preventDefault()
    if (onOpenThankYou) {
      onOpenThankYou()
      return
    }
    const el = document.getElementById('register')
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <header className="sticky top-0 z-50 bg-gradient-to-r from-[#04122D] via-[#061B42] to-[#04122D] border-b border-[#D9AA43]/65 shadow-[0_8px_24px_-10px_rgba(4,18,45,0.75)]">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 sm:px-6 h-14 sm:h-[66px]">
        <a
          href="#top"
          aria-label="Nexara Network Growth Grid 2027"
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#35A9F5] rounded-lg py-0.5"
        >
          <NexaraLogo className="h-10 sm:h-12 w-auto" />
        </a>

        <div className="flex items-center gap-3 sm:gap-4">
          <a
            href={EVENT_INFO.phoneHref}
            className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold text-[#F5F9FF]/90 hover:text-[#F5D98D] transition-colors"
          >
            <Phone className="h-3.5 w-3.5 text-[#D9AA43]" />
            <span>{EVENT_INFO.phone}</span>
          </a>

          <button
            type="button"
            onClick={handleThankYouClick}
            className="inline-flex items-center gap-1.5 rounded-full bg-gold-gradient px-3.5 py-1.5 text-[11px] sm:text-xs font-bold tracking-wide text-[#061B42] shadow-[0_4px_14px_-4px_rgba(217,170,67,0.65)] ring-1 ring-[#F5D98D] hover:brightness-105 active:scale-[0.98] transition cursor-pointer"
          >
            <HeartHandshake className="h-3.5 w-3.5" />
            <span>Thank You Note</span>
          </button>
        </div>
      </div>
    </header>
  )
}
