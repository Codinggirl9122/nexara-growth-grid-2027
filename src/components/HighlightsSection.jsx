import { motion } from 'framer-motion'
import { Network, TrendingUp, Layers, Sparkles } from 'lucide-react'
import { EVENT_HIGHLIGHTS, NETWORKING_OPPORTUNITIES } from '../data/eventConfig'

const ICON_MAP = {
  Network,
  TrendingUp,
  Layers,
}

export default function HighlightsSection() {
  return (
    <section id="highlights" className="relative bg-white py-16 sm:py-22 border-y border-[#061B42]/8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D9AA43]/45 bg-[#F5F9FF] px-3.5 py-1 text-xs font-semibold tracking-[0.18em] uppercase text-[#0755B8]">
            <Sparkles className="h-3.5 w-3.5 text-[#D9AA43]" />
            Event Highlights
          </span>
          <h2 className="mt-4 font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold tracking-tight text-[#061B42]">
            Three Pillars of Growth Grid 2027
          </h2>
          <p className="mt-3 text-base text-[#061B42]/75">
            Every session and conversation is structured to help operators, partners, and technology leaders build durable momentum.
          </p>
        </motion.div>

        {/* Three Signature Pillar Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {EVENT_HIGHLIGHTS.map((item, idx) => {
            const Icon = ICON_MAP[item.iconName] || Network
            return (
              <motion.article
                key={item.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                whileHover={{ y: -5 }}
                className="group relative flex flex-col justify-between rounded-2xl border border-[#0755B8]/15 bg-[#F5F9FF] p-7 shadow-[0_10px_30px_-15px_rgba(6,27,66,0.12)] transition-all hover:border-[#D9AA43]/60 hover:bg-white hover:shadow-[0_22px_45px_-16px_rgba(7,85,184,0.2)]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#061B42] to-[#0755B8] text-[#F5D98D] shadow-sm transition-transform group-hover:scale-105">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#0755B8]/25 group-hover:text-[#D9AA43] transition-colors">
                      {item.number}
                    </span>
                  </div>

                  <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0755B8]">
                    {item.badge}
                  </p>
                  <h3 className="mt-1 font-[family-name:var(--font-display)] text-xl font-bold tracking-wide text-[#061B42]">
                    {item.number} – {item.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#061B42]/75">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#061B42]/8 flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#0755B8]">Growth Grid Track</span>
                  <span className="h-1.5 w-8 rounded-full bg-gradient-to-r from-[#D9AA43] to-[#35A9F5] transition-all group-hover:w-12" />
                </div>
              </motion.article>
            )
          })}
        </div>

        {/* Networking Opportunities Band */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.12 }}
          className="mt-14 rounded-3xl bg-[#061B42] p-7 sm:p-10 text-white shadow-[0_24px_60px_-20px_rgba(6,27,66,0.55)] border border-[#D9AA43]/30"
        >
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 border-b border-white/10 pb-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F5D98D]">
                Networking Opportunities
              </p>
              <h3 className="mt-1.5 font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold text-white">
                Designed for Meaningful Industry Connections
              </h3>
            </div>
            <p className="max-w-md text-sm text-[#F5F9FF]/75">
              Curated sessions combining the official Nexara 360 reveal with high-value partner and operator exchanges.
            </p>
          </div>

          <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {NETWORKING_OPPORTUNITIES.map((opp, idx) => (
              <div
                key={opp.title}
                className="rounded-2xl border border-white/10 bg-white/[0.05] p-5 hover:border-[#35A9F5]/45 transition-colors"
              >
                <span className="inline-block text-xs font-bold tracking-widest text-[#35A9F5]">
                  0{idx + 1}
                </span>
                <h4 className="mt-2 font-[family-name:var(--font-display)] text-base font-semibold text-white">
                  {opp.title}
                </h4>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#F5F9FF]/75">
                  {opp.description}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
