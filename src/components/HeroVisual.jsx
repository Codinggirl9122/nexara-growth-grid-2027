import { motion } from 'framer-motion'
import { Cpu, Globe2, ShieldCheck } from 'lucide-react'

export default function HeroVisual() {
  return (
    <div className="relative mx-auto flex w-full max-w-[520px] items-center justify-center py-6 sm:py-10 select-none">
      {/* Ambient Radial Aura */}
      <div
        className="pointer-events-none absolute inset-4 rounded-full bg-[radial-gradient(circle_at_center,rgba(53,169,245,0.28)_0%,rgba(7,85,184,0.14)_48%,transparent_72%)] blur-2xl"
        aria-hidden="true"
      />

      {/* Main 3D-Inspired Globe & Orbit Container */}
      <div className="relative aspect-square w-[300px] sm:w-[400px] lg:w-[430px] flex items-center justify-center">
        {/* Outer Tilted Gold Orbit Ring */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 42, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-2 rounded-full border border-[#D9AA43]/35"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 h-3 w-3 rounded-full bg-[#F5D98D] shadow-[0_0_14px_#D9AA43]" />
          <span className="absolute bottom-5 right-7 h-2 w-2 rounded-full bg-[#35A9F5] shadow-[0_0_10px_#35A9F5]" />
        </motion.div>

        {/* Secondary Counter-Rotating Orbital Ring */}
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-8 sm:inset-10 rounded-full border border-dashed border-[#35A9F5]/40"
        >
          <span className="absolute top-1/2 -left-1.5 -translate-y-1/2 h-2.5 w-2.5 rounded-full bg-[#35A9F5] shadow-[0_0_12px_#35A9F5]" />
        </motion.div>

        {/* Glowing Digital Globe SVG */}
        <div className="relative h-[220px] w-[220px] sm:h-[290px] sm:w-[290px] rounded-full border border-[#35A9F5]/40 bg-[radial-gradient(circle_at_32%_28%,#35A9F5_0%,#0755B8_42%,#061B42_86%)] shadow-[0_0_70px_-10px_rgba(53,169,245,0.55),inset_0_0_40px_rgba(53,169,245,0.28)] overflow-hidden">
          <svg
            viewBox="0 0 300 300"
            className="h-full w-full"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            {/* Latitude & Longitude Grid */}
            <ellipse cx="150" cy="150" rx="135" ry="52" stroke="#35A9F5" strokeOpacity="0.28" strokeWidth="1.2" />
            <ellipse cx="150" cy="150" rx="135" ry="96" stroke="#35A9F5" strokeOpacity="0.2" strokeWidth="1" />
            <ellipse cx="150" cy="150" rx="58" ry="135" stroke="#35A9F5" strokeOpacity="0.28" strokeWidth="1.2" />
            <ellipse cx="150" cy="150" rx="102" ry="135" stroke="#35A9F5" strokeOpacity="0.2" strokeWidth="1" />
            <line x1="15" y1="150" x2="285" y2="150" stroke="#F5D98D" strokeOpacity="0.35" strokeWidth="1" />
            <line x1="150" y1="15" x2="150" y2="285" stroke="#35A9F5" strokeOpacity="0.25" strokeWidth="1" />

            {/* Network Mesh Connections */}
            <path
              d="M78 112 L148 84 L216 122 L196 196 L114 206 Z"
              stroke="#F5D98D"
              strokeOpacity="0.6"
              strokeWidth="1.3"
            />
            <path
              d="M148 84 L150 150 L216 122 M78 112 L150 150 L114 206 M150 150 L196 196"
              stroke="#35A9F5"
              strokeOpacity="0.7"
              strokeWidth="1.2"
            />

            {/* Network Nodes */}
            <circle cx="78" cy="112" r="4" fill="#F5D98D" />
            <circle cx="148" cy="84" r="4.5" fill="#35A9F5" />
            <circle cx="216" cy="122" r="4" fill="#F5D98D" />
            <circle cx="196" cy="196" r="4" fill="#35A9F5" />
            <circle cx="114" cy="206" r="4.5" fill="#F5D98D" />
            <circle cx="150" cy="150" r="6" fill="#FFFFFF" stroke="#D9AA43" strokeWidth="2.5" />
          </svg>

          {/* Subtle Specular Highlight */}
          <div className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle_at_28%_22%,rgba(255,255,255,0.22)_0%,transparent_48%)]" />
        </div>

        {/* Center Nexara 360 Crest Overlay */}
        <motion.div
          animate={{ scale: [1, 1.03, 1] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute flex flex-col items-center justify-center rounded-2xl border border-[#D9AA43]/60 bg-[#061B42]/88 px-4 py-2.5 backdrop-blur-md shadow-[0_12px_32px_-8px_rgba(6,27,66,0.9)]"
        >
          <span className="text-[10px] font-semibold tracking-[0.26em] uppercase text-[#F5D98D]">
            Official Launch
          </span>
          <span className="font-[family-name:var(--font-display)] text-lg sm:text-xl font-bold tracking-tight text-white">
            NEXARA <span className="text-[#35A9F5]">360</span>
          </span>
        </motion.div>

        {/* Floating Glass Card 1 — Top Left */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: [0, -6, 0] }}
          transition={{
            opacity: { duration: 0.6, delay: 0.25 },
            y: { duration: 5.2, repeat: Infinity, ease: 'easeInOut' },
          }}
          className="hidden sm:flex absolute -left-4 top-8 items-center gap-2.5 rounded-xl border border-[#35A9F5]/35 bg-[#061B42]/82 px-3.5 py-2.5 backdrop-blur-md shadow-[0_12px_28px_-8px_rgba(4,18,45,0.75)]"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0755B8]/60 text-[#35A9F5]">
            <Globe2 className="h-4 w-4" />
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#F5D98D]">
              Ecosystem Grid
            </p>
            <p className="text-xs font-medium text-white">ISP • LCO • B2B Leaders</p>
          </div>
        </motion.div>

        {/* Floating Glass Card 2 — Bottom Right */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: [0, 6, 0] }}
          transition={{
            opacity: { duration: 0.6, delay: 0.4 },
            y: { duration: 5.8, repeat: Infinity, ease: 'easeInOut' },
          }}
          className="hidden sm:flex absolute -right-4 bottom-10 items-center gap-2.5 rounded-xl border border-[#D9AA43]/40 bg-[#061B42]/85 px-3.5 py-2.5 backdrop-blur-md shadow-[0_12px_28px_-8px_rgba(4,18,45,0.75)]"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#D9AA43]/20 text-[#F5D98D]">
            <Cpu className="h-4 w-4" />
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#35A9F5]">
              Platform Reveal
            </p>
            <p className="text-xs font-medium text-white">Unified Growth Stack</p>
          </div>
        </motion.div>

        {/* Floating Glass Card 3 — Bottom Left (compact pill) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.55 }}
          className="absolute -bottom-1 sm:bottom-2 left-1/2 -translate-x-1/2 sm:left-8 sm:translate-x-0 flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 backdrop-blur-md"
        >
          <ShieldCheck className="h-3.5 w-3.5 text-[#D9AA43]" />
          <span className="text-[11px] font-medium tracking-wide text-[#F5F9FF] whitespace-nowrap">
            Invite-Grade Corporate Summit
          </span>
        </motion.div>
      </div>
    </div>
  )
}
