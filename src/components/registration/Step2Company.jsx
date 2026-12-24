import { Building2, Briefcase, MapPin, ArrowLeft, ArrowRight } from 'lucide-react'
import { BUSINESS_CATEGORIES, INDIAN_STATES } from '../../data/eventConfig'

export default function Step2Company({ data, errors, onChange, onBack, onNext }) {
  return (
    <div className="space-y-4">
      <div className="border-b border-[#061B42]/10 pb-3">
        <h3 className="font-[family-name:var(--font-display)] text-lg sm:text-xl font-bold text-[#061B42]">
          Organization &amp; Role Details
        </h3>
        <p className="mt-0.5 text-xs sm:text-sm text-[#061B42]/70">
          Help us welcome you and tailor event seating &amp; networking for your profile.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {/* Company Name */}
        <div className="sm:col-span-2">
          <label htmlFor="companyName" className="block text-sm font-semibold text-[#061B42]">
            Company / Organization Name{' '}
            <span className="text-xs font-normal text-[#061B42]/50">(Optional)</span>
          </label>
          <div className="relative mt-1.5">
            <Building2 className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#0755B8]/65" />
            <input
              id="companyName"
              name="companyName"
              type="text"
              autoComplete="organization"
              value={data.companyName}
              onChange={(e) => onChange('companyName', e.target.value)}
              placeholder="e.g., Company, Agency, Media, or Organization name"
              className="w-full rounded-xl border border-[#061B42]/15 bg-white py-3 pl-10 pr-4 text-base sm:text-sm text-[#061B42] placeholder:text-[#061B42]/35 focus:border-[#0755B8] focus:outline-none focus:ring-2 focus:ring-[#35A9F5]/25 transition"
            />
          </div>
        </div>

        {/* Designation */}
        <div className="sm:col-span-2">
          <label htmlFor="designation" className="block text-sm font-semibold text-[#061B42]">
            Designation / Role{' '}
            <span className="text-xs font-normal text-[#061B42]/50">(Optional)</span>
          </label>
          <div className="relative mt-1.5">
            <Briefcase className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#0755B8]/65" />
            <input
              id="designation"
              name="designation"
              type="text"
              autoComplete="organization-title"
              value={data.designation}
              onChange={(e) => onChange('designation', e.target.value)}
              placeholder="e.g., Founder / Technical Lead / Media / Partner"
              className="w-full rounded-xl border border-[#061B42]/15 bg-white py-3 pl-10 pr-4 text-base sm:text-sm text-[#061B42] placeholder:text-[#061B42]/35 focus:border-[#0755B8] focus:outline-none focus:ring-2 focus:ring-[#35A9F5]/25 transition"
            />
          </div>
        </div>

        {/* City */}
        <div>
          <label htmlFor="city" className="block text-sm font-semibold text-[#061B42]">
            City <span className="text-red-600">*</span>
          </label>
          <div className="relative mt-1.5">
            <MapPin className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#0755B8]/65" />
            <input
              id="city"
              name="city"
              type="text"
              autoComplete="address-level2"
              value={data.city}
              onChange={(e) => onChange('city', e.target.value)}
              placeholder="e.g., Greater Noida"
              className={`w-full rounded-xl border bg-white py-3 pl-10 pr-4 text-base sm:text-sm text-[#061B42] placeholder:text-[#061B42]/35 focus:outline-none focus:ring-2 transition ${errors.city
                ? 'border-red-500 focus:ring-red-500/20'
                : 'border-[#061B42]/15 focus:border-[#0755B8] focus:ring-[#35A9F5]/25'
                }`}
            />
          </div>
          {errors.city && (
            <p className="mt-1.5 text-xs font-medium text-red-600" role="alert">
              {errors.city}
            </p>
          )}
        </div>

        {/* State */}
        <div>
          <label htmlFor="state" className="block text-sm font-semibold text-[#061B42]">
            State <span className="text-red-600">*</span>
          </label>
          <select
            id="state"
            name="state"
            value={data.state}
            onChange={(e) => onChange('state', e.target.value)}
            className={`mt-1.5 w-full rounded-xl border bg-white py-3 px-3.5 text-base sm:text-sm text-[#061B42] focus:outline-none focus:ring-2 transition ${errors.state
              ? 'border-red-500 focus:ring-red-500/20'
              : 'border-[#061B42]/15 focus:border-[#0755B8] focus:ring-[#35A9F5]/25'
              }`}
          >
            <option value="">Select state / UT</option>
            {INDIAN_STATES.map((stateName) => (
              <option key={stateName} value={stateName}>
                {stateName}
              </option>
            ))}
          </select>
          {errors.state && (
            <p className="mt-1.5 text-xs font-medium text-red-600" role="alert">
              {errors.state}
            </p>
          )}
        </div>

        {/* Attendee / Business Category */}
        <div className="sm:col-span-2">
          <span className="block text-sm font-semibold text-[#061B42]">
            Attendee / Business Category <span className="text-red-600">*</span>
          </span>
          <div className="mt-2 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-2.5" role="radiogroup" aria-label="Attendee or Business Category">
            {BUSINESS_CATEGORIES.map((category) => {
              const selected = data.businessCategory === category
              return (
                <button
                  key={category}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => onChange('businessCategory', category)}
                  className={`min-h-[44px] rounded-xl border px-2.5 py-2.5 text-xs sm:text-sm font-semibold text-center leading-tight transition cursor-pointer ${selected
                    ? 'border-[#0755B8] bg-[#061B42] text-[#F5D98D] shadow-sm'
                    : 'border-[#061B42]/15 bg-white text-[#061B42]/80 hover:border-[#35A9F5] hover:bg-[#F5F9FF]'
                    }`}
                >
                  {category}
                </button>
              )
            })}
          </div>
          {errors.businessCategory && (
            <p className="mt-1.5 text-xs font-medium text-red-600" role="alert">
              {errors.businessCategory}
            </p>
          )}
        </div>
      </div>

      {/* Action Bar */}
      <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-3 border-t border-[#061B42]/10">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#061B42]/15 bg-white px-5 py-3 text-xs sm:text-sm font-semibold text-[#061B42] hover:bg-[#F5F9FF] transition cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </button>

        <button
          type="button"
          onClick={onNext}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#061B42] to-[#0755B8] px-5 py-3 text-xs sm:text-sm font-bold text-white shadow-[0_10px_24px_-8px_rgba(7,85,184,0.55)] hover:brightness-110 active:scale-[0.99] transition cursor-pointer"
        >
          Continue to Event Participation
          <ArrowRight className="h-4 w-4 text-[#F5D98D]" />
        </button>
      </div>
    </div>
  )
}
