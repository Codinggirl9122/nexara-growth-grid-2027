import { motion } from 'framer-motion'
import { Calendar, Clock, MapPin } from 'lucide-react'
import { EVENT_INFO } from '../data/eventConfig'

export default function HeroSection() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-invitation-hero pt-5 pb-6 sm:pt-6 sm:pb-7 text-[#061B42]"
    >
      {/* Layered Flowing Top Corner Ribbons */}
      <svg
        viewBox="0 0 1440 240"
        className="pointer-events-none absolute top-0 inset-x-0 w-full h-24 sm:h-32 md:h-36"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M0 0 H450 C295 36 145 100 0 205 Z" fill="url(#cardLeftRoyal)" />
        <path d="M0 0 H360 C225 32 110 86 0 172 Z" fill="url(#cardLeftNavy)" />
        <path
          d="M0 205 C145 100 295 36 450 0"
          stroke="url(#cardGoldRibbon)"
          strokeWidth="4.5"
          strokeLinecap="round"
        />

        <path
          d="M1440 0 H990 C1155 28 1315 82 1440 172 Z"
          fill="url(#cardRightSky)"
          fillOpacity="0.2"
        />
        <path
          d="M1140 0 C1255 32 1355 82 1440 150"
          stroke="url(#cardGoldRibbon)"
          strokeOpacity="0.55"
          strokeWidth="2"
        />
        <path
          d="M1045 0 C1195 40 1330 100 1440 190"
          stroke="#35A9F5"
          strokeOpacity="0.26"
          strokeWidth="1.4"
        />
        <circle cx="1295" cy="44" r="2.8" fill="#35A9F5" fillOpacity="0.45" />
        <circle cx="1372" cy="80" r="3.2" fill="#D9AA43" fillOpacity="0.65" />

        <defs>
          <linearGradient id="cardLeftNavy" x1="0" y1="0" x2="320" y2="150" gradientUnits="userSpaceOnUse">
            <stop stopColor="#04122D" />
            <stop offset="1" stopColor="#061B42" />
          </linearGradient>
          <linearGradient id="cardLeftRoyal" x1="0" y1="0" x2="440" y2="170" gradientUnits="userSpaceOnUse">
            <stop stopColor="#0755B8" />
            <stop offset="1" stopColor="#35A9F5" />
          </linearGradient>
          <linearGradient id="cardRightSky" x1="990" y1="0" x2="1440" y2="160" gradientUnits="userSpaceOnUse">
            <stop stopColor="#35A9F5" />
            <stop offset="1" stopColor="#0755B8" />
          </linearGradient>
          <linearGradient id="cardGoldRibbon" x1="0" y1="205" x2="450" y2="0" gradientUnits="userSpaceOnUse">
            <stop stopColor="#C48E22" />
            <stop offset="0.5" stopColor="#F5D98D" />
            <stop offset="1" stopColor="#D9AA43" />
          </linearGradient>
        </defs>
      </svg>

      {/* Subtle Architectural Skyline Silhouette at Bottom Edges */}
      <svg
        viewBox="0 0 1440 140"
        className="pointer-events-none absolute bottom-0 inset-x-0 w-full h-16 sm:h-20 opacity-[0.06]"
        preserveAspectRatio="none"
        fill="#0755B8"
        aria-hidden="true"
      >
        <path d="M0 140 V58 H36 V32 H74 V74 H104 V20 H148 V86 H184 V48 H222 V140 Z M1218 140 V48 H1256 V86 H1292 V20 H1336 V74 H1366 V32 H1404 V58 H1440 V140 Z" />
      </svg>

      <div className="relative mx-auto max-w-3xl px-4 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
        >
          <p className="text-[10px] sm:text-[11px] font-bold tracking-[0.24em] uppercase text-[#0755B8]">
            Connect • Grow • Innovate
          </p>

          <div className="mt-1.5 flex items-center justify-center gap-2.5">
            <span className="h-[1.5px] w-8 sm:w-14 bg-gradient-to-r from-transparent to-[#D9AA43]" />
            <span className="text-[10px] sm:text-[11px] font-bold tracking-[0.22em] uppercase text-[#061B42]">
              EVENT CONCLUDED • THANK YOU FOR JOINING
            </span>
            <span className="h-[1.5px] w-8 sm:w-14 bg-gradient-to-l from-transparent to-[#D9AA43]" />
          </div>

          <h1 className="mt-1.5 font-[family-name:var(--font-display)] text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-tight leading-[1.05] text-[#061B42]">
            GROWTH GRID{' '}
            <span className="bg-gradient-to-b from-[#F5D98D] via-[#D9AA43] to-[#A67112] bg-clip-text text-transparent">
              2027
            </span>
          </h1>

          <div className="mt-2 inline-flex items-center justify-center rounded-full bg-gold-gradient px-5 py-1 shadow-[0_6px_16px_-6px_rgba(217,170,67,0.75)] ring-1 ring-[#F5D98D]">
            <span className="text-[11px] sm:text-xs font-extrabold tracking-[0.24em] text-[#061B42]">
              {EVENT_INFO.tagline}
            </span>
          </div>

          <p className="mt-2.5 mx-auto max-w-xl text-xs sm:text-sm leading-relaxed text-[#061B42]/85">
            Thank you for joining us at the official launch of Nexara&rsquo;s ambitious project &mdash; the{' '}
            <span className="inline-flex items-center rounded-full bg-gradient-to-r from-[#061B42] to-[#0755B8] px-2.5 py-0.5 text-[11px] sm:text-xs font-bold text-white shadow-sm align-baseline">
              {EVENT_INFO.launchProduct}
            </span>{' '}
            platform &mdash; as we embarked together on a journey of innovation, growth, and excellence.
          </p>
        </motion.div>

        {/* Compact EVENT DETAILS Card Strip */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.06 }}
          className="mt-5 relative rounded-2xl border border-[#D9AA43]/65 bg-white/95 backdrop-blur-sm px-3 pt-4 pb-3 sm:px-5 shadow-[0_14px_34px_-14px_rgba(6,27,66,0.16)]"
        >
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 inline-flex items-center rounded-full border border-[#D9AA43]/85 bg-gradient-to-r from-[#04122D] via-[#0755B8] to-[#04122D] px-4 py-0.5 shadow-sm">
            <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#F5D98D] whitespace-nowrap">
              EVENT SUMMARY • HELD ON
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#D9AA43]/40">
            <div className="flex flex-col items-center justify-center py-2 md:py-0.5 md:px-3">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#0755B8]/15 bg-[#F5F9FF]">
                <Calendar className="h-3.5 w-3.5 text-[#0755B8]" />
              </div>
              <p className="mt-1 font-[family-name:var(--font-display)] text-sm font-bold text-[#061B42]">
                23rd December 2026
              </p>
            </div>

            <div className="flex flex-col items-center justify-center py-2 md:py-0.5 md:px-3">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#0755B8]/15 bg-[#F5F9FF]">
                <Clock className="h-3.5 w-3.5 text-[#0755B8]" />
              </div>
              <p className="mt-1 font-[family-name:var(--font-display)] text-sm font-bold text-[#061B42]">
                {EVENT_INFO.time}
              </p>
            </div>

            <div className="flex flex-col items-center justify-center py-2 md:py-0.5 md:px-3">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#0755B8]/15 bg-[#F5F9FF]">
                <MapPin className="h-3.5 w-3.5 text-[#0755B8]" />
              </div>
              <p className="mt-1 text-[11px] font-extrabold tracking-wide uppercase text-[#061B42]">
                {EVENT_INFO.venueName}
              </p>
              <p className="mt-0.5 text-[10px] leading-snug text-[#061B42]/75 max-w-[230px]">
                {EVENT_INFO.venueAddress}
              </p>
            </div>
          </div>
        </motion.div>

        <p className="mt-3 text-[11px] sm:text-xs italic font-medium text-[#0755B8]/85">
          Your presence made this milestone event truly special as we continue shaping the future together.
        </p>
      </div>
    </section>
  )
}
