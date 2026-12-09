import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { PROCESS_STEPS } from '../data/eventConfig'

export default function ProcessSection({ onRegisterClick }) {
  return (
    <section id="process" className="relative bg-[#F5F9FF] pt-16 pb-10 sm:pt-20 sm:pb-12 bg-grid-light">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0755B8]">
              Registration Process
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold tracking-tight text-[#061B42]">
              Reserve Your Seat in Four Simple Steps
            </h2>
          </div>
          <button
            type="button"
            onClick={onRegisterClick}
            className="self-start md:self-auto inline-flex items-center gap-2 rounded-full border border-[#0755B8]/25 bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#0755B8] hover:border-[#D9AA43] hover:text-[#061B42] transition cursor-pointer"
          >
            Jump to Form
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="mt-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {PROCESS_STEPS.map((item, idx) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="relative rounded-2xl border border-[#0755B8]/12 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#061B42] text-xs font-bold text-[#F5D98D]">
                  {item.step}
                </span>
                {idx < PROCESS_STEPS.length - 1 && (
                  <span className="hidden lg:block h-px w-12 bg-gradient-to-r from-[#D9AA43]/60 to-transparent" />
                )}
              </div>
              <h3 className="mt-4 font-[family-name:var(--font-display)] text-base font-bold text-[#061B42]">
                {item.title}
              </h3>
              <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#061B42]/70">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
