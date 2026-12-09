import { Check } from 'lucide-react'

const STEPS = [
  { id: 1, title: 'Personal', subtitle: 'Contact info' },
  { id: 2, title: 'Profile', subtitle: 'Role & location' },
  { id: 3, title: 'Participation', subtitle: 'Event preferences' },
  { id: 4, title: 'Review', subtitle: 'Verify & submit' },
]

export default function StepIndicator({ currentStep, completedSteps, onStepSelect }) {
  const progressPercent = ((currentStep - 1) / (STEPS.length - 1)) * 100

  return (
    <div className="mb-5">
      {/* Top Progress Header */}
      <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-[#0755B8] mb-2">
        <span>
          Step {currentStep} of {STEPS.length}
        </span>
        <span className="text-[#061B42]/70">{STEPS[currentStep - 1]?.title} Details</span>
      </div>

      {/* Continuous Track */}
      <div className="relative h-1.5 w-full rounded-full bg-[#061B42]/10 overflow-hidden mb-3.5">
        <div
          className="h-full rounded-full bg-gradient-to-r from-[#0755B8] via-[#35A9F5] to-[#D9AA43] transition-all duration-300 ease-out"
          style={{ width: `${Math.max(8, progressPercent)}%` }}
        />
      </div>

      {/* Step Pills */}
      <div className="grid grid-cols-4 gap-2">
        {STEPS.map((step) => {
          const isCurrent = step.id === currentStep
          const isCompleted = completedSteps.includes(step.id) && step.id < currentStep
          const canNavigate = step.id < currentStep || completedSteps.includes(step.id)

          return (
            <button
              key={step.id}
              type="button"
              disabled={!canNavigate}
              onClick={() => canNavigate && onStepSelect(step.id)}
              className={`group flex flex-col sm:flex-row items-center gap-1.5 sm:gap-2 rounded-xl border p-2 sm:px-3 sm:py-2 text-center sm:text-left transition-all ${isCurrent
                ? 'border-[#0755B8] bg-[#F5F9FF] shadow-[0_4px_14px_-6px_rgba(7,85,184,0.3)]'
                : isCompleted
                  ? 'border-[#D9AA43]/55 bg-white hover:border-[#0755B8]/50 cursor-pointer'
                  : 'border-[#061B42]/10 bg-white/60 opacity-65 cursor-default'
                }`}
            >
              <span
                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold transition-colors ${isCompleted
                  ? 'bg-[#061B42] text-[#F5D98D]'
                  : isCurrent
                    ? 'bg-[#0755B8] text-white'
                    : 'bg-[#061B42]/10 text-[#061B42]/60'
                  }`}
              >
                {isCompleted ? <Check className="h-3 w-3" /> : step.id}
              </span>
              <div className="min-w-0">
                <p
                  className={`truncate text-xs font-bold ${isCurrent || isCompleted ? 'text-[#061B42]' : 'text-[#061B42]/60'
                    }`}
                >
                  {step.title}
                </p>
                <p className="hidden md:block truncate text-[10px] text-[#061B42]/55">
                  {step.subtitle}
                </p>
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
