import { motion } from 'framer-motion'
import { Building2, Compass, Radio, CheckCircle2 } from 'lucide-react'
import { EVENT_INFO } from '../data/eventConfig'

const ABOUT_METRICS = [
  { label: 'Official Launch', value: 'Nexara 360', detail: 'Next-gen ecosystem platform' },
  { label: 'Target Delegates', value: 'ISPs & B2B', detail: 'Founders, LCOs & integrators' },
  { label: 'Full-Day Summit', value: '7 Hours', detail: '10:00 AM – 5:00 PM IST' },
  { label: 'Location', value: 'NCR Hub', detail: 'Greater Noida West' },
]

export default function AboutSection() {
  return (
    <section id="about" className="relative bg-[#F5F9FF] py-16 sm:py-22">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#0755B8]/20 bg-white px-3.5 py-1 text-xs font-semibold tracking-[0.18em] uppercase text-[#0755B8] shadow-sm">
              <Compass className="h-3.5 w-3.5 text-[#D9AA43]" />
              About the Event
            </div>

            <h2 className="mt-4 font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold tracking-tight text-[#061B42]">
              Where Broadband Leaders &amp; Digital Innovators Converge
            </h2>

            <div className="mt-4 h-0.5 w-20 bg-gradient-to-r from-[#D9AA43] to-[#35A9F5] rounded-full" />

            <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#061B42]/80">
              <strong className="font-semibold text-[#061B42]">NEXARA NETWORK – GROWTH GRID 2027</strong> is a curated corporate networking summit and the official launch showcase for{' '}
              <strong className="font-semibold text-[#0755B8]">{EVENT_INFO.launchProduct}</strong>.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#061B42]/75">
              Designed specifically for ISP owners, LCO operators, B2B channel partners, technology providers, and system integrators, the gathering brings decision-makers together to exchange market intelligence, forge resilient partnerships, and preview scalable infrastructure for 2027 and beyond.
            </p>

            <ul className="mt-6 space-y-3">
              {[
                'Live keynote unveiling of Nexara 360 architecture & partner roadmap',
                'Executive networking across regional ISPs, distributors, and integrators',
                'Direct access to leadership teams, solution specialists, and launch offers',
              ].map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-sm sm:text-base text-[#061B42]/85">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#0755B8]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Right Executive Snapshot Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-6"
          >
            <div className="relative rounded-3xl border border-[#D9AA43]/35 bg-white p-6 sm:p-8 shadow-[0_20px_50px_-15px_rgba(6,27,66,0.12)]">
              <div className="flex items-center justify-between border-b border-[#061B42]/10 pb-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#061B42] text-[#F5D98D]">
                    <Radio className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0755B8]">
                      Executive Briefing
                    </p>
                    <h3 className="text-lg font-bold text-[#061B42]">
                      Growth Grid 2027 Snapshot
                    </h3>
                  </div>
                </div>
                <span className="hidden sm:inline-flex rounded-full border border-[#D9AA43]/40 bg-[#F5D98D]/20 px-3 py-1 text-xs font-semibold text-[#061B42]">
                  By Registration
                </span>
              </div>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {ABOUT_METRICS.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-2xl border border-[#0755B8]/12 bg-[#F5F9FF] p-4 transition-colors hover:border-[#35A9F5]/45"
                  >
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#0755B8]">
                      {item.label}
                    </p>
                    <p className="mt-1 font-[family-name:var(--font-display)] text-xl font-bold text-[#061B42]">
                      {item.value}
                    </p>
                    <p className="mt-0.5 text-xs text-[#061B42]/70">{item.detail}</p>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex items-start gap-3 rounded-2xl bg-[#061B42] p-4 text-white">
                <Building2 className="mt-0.5 h-5 w-5 shrink-0 text-[#F5D98D]" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#35A9F5]">
                    Hosted At
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-white">
                    {EVENT_INFO.venueName}
                  </p>
                  <p className="mt-0.5 text-xs text-[#F5F9FF]/75">
                    {EVENT_INFO.venueAddress}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
