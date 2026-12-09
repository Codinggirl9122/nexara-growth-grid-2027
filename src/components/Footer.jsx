import { Phone, Mail } from 'lucide-react'
import { EVENT_INFO } from '../data/eventConfig'
import NexaraLogo from './NexaraLogo'

export default function Footer() {
  return (
    <footer id="contact" className="relative bg-[#061B42] text-white overflow-hidden">
      {/* Curved Navy & Gold Top Wave Ribbon */}
      <div className="bg-[#E5EFFF]" aria-hidden="true">
        <svg
          viewBox="0 0 1440 72"
          className="block w-full h-7 sm:h-9"
          preserveAspectRatio="none"
          fill="none"
        >
          <path
            d="M0 52 C360 8 1080 8 1440 52 L1440 72 L0 72 Z"
            fill="#061B42"
          />
          <path
            d="M0 52 C360 8 1080 8 1440 52"
            stroke="url(#footerGoldWave)"
            strokeWidth="3.5"
          />
          <defs>
            <linearGradient id="footerGoldWave" x1="0" y1="32" x2="1440" y2="32" gradientUnits="userSpaceOnUse">
              <stop stopColor="#D9AA43" />
              <stop offset="0.5" stopColor="#F5D98D" />
              <stop offset="1" stopColor="#D9AA43" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="mx-auto max-w-4xl px-4 sm:px-6 pt-4 pb-7 text-center">
        <div className="flex justify-center">
          <NexaraLogo className="h-12 sm:h-14 w-auto" />
        </div>

        <div className="mt-4 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 text-xs sm:text-sm">
          <a
            href={EVENT_INFO.phoneHref}
            className="inline-flex items-center gap-2 font-semibold text-white hover:text-[#F5D98D] transition-colors"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#D9AA43]/65 bg-[#04122D] text-[#F5D98D]">
              <Phone className="h-3.5 w-3.5" />
            </span>
            <span>{EVENT_INFO.phone}</span>
          </a>

          <span className="hidden sm:inline-block h-4 w-px bg-[#D9AA43]/45" aria-hidden="true" />

          <a
            href={EVENT_INFO.emailHref}
            className="inline-flex items-center gap-2 font-semibold text-white hover:text-[#F5D98D] transition-colors"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#D9AA43]/65 bg-[#04122D] text-[#F5D98D]">
              <Mail className="h-3.5 w-3.5" />
            </span>
            <span>{EVENT_INFO.email}</span>
          </a>
        </div>

        <div className="mt-4 flex items-center justify-center gap-3">
          <span className="h-[1px] w-8 sm:w-16 bg-gradient-to-r from-transparent to-[#D9AA43]/80" />
          <p className="text-xs sm:text-sm italic font-medium text-[#F5F9FF]">
            {EVENT_INFO.footerTagline}
          </p>
          <span className="h-[1px] w-8 sm:w-16 bg-gradient-to-l from-transparent to-[#D9AA43]/80" />
        </div>

        <p className="mt-3.5 text-[10px] text-[#F5F9FF]/55">
          © 2026 Nexara Network. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
