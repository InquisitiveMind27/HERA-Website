
import { ShieldCheck } from 'lucide-react'

import {
  calculateInsurance,
  formatCurrency,
} from '../../data/ivfCosts'

import type {
  InsuranceSettings,
} from '../../data/ivfCosts'

interface Props {
  total: number
  settings: InsuranceSettings
  onChange: (settings: InsuranceSettings) => void
}

export default function InsuranceSimulator({
  total,
  settings,
  onChange,
}: Props) {
  const result = calculateInsurance(total, settings)

  const patientPercent =
    total > 0
      ? result.patientPayment / total * 100
      : 0

  const insurancePercent =
    total > 0
      ? result.insurancePayment / total * 100
      : 0

  return (
    <section className="rounded-3xl border border-[#e9e0e7] bg-white p-6 shadow-sm md:p-8">

      <div className="flex items-center gap-3">

        <ShieldCheck
          size={32}
          className="text-[#986681]"
        />

        <h3 className="text-2xl font-semibold text-[#59354e]">
          Insurance coverage simulator
        </h3>

      </div>

      <p className="mt-4 text-sm leading-7 text-[#766475]">
        Explore how hypothetical insurance benefits
        could affect your treatment expenses.
      </p>

      <div className="mt-8 space-y-7">

        <div>

          <div className="flex justify-between gap-3 text-sm font-semibold text-[#59354e]">

            <label htmlFor="eligible-percent">
              Expenses eligible for coverage
            </label>

            <span>{settings.eligiblePercent}%</span>

          </div>

          <input
            id="eligible-percent"
            type="range"
            min="0"
            max="100"
            step="5"
            value={settings.eligiblePercent}
            onChange={(event) =>
              onChange({
                ...settings,
                eligiblePercent: Number(event.target.value),
              })
            }
            className="mt-4 w-full accent-[#986681]"
          />

        </div>

        <label className="block text-sm font-semibold text-[#59354e]">

          Remaining deductible ($)

          <input
            type="number"
            min="0"
            value={settings.deductible}
            onChange={(event) =>
              onChange({
                ...settings,
                deductible: Math.max(
                  0,
                  Number(event.target.value) || 0
                ),
              })
            }
            className="mt-3 w-full rounded-xl border border-[#d8c3d9] p-3"
          />

        </label>

        <div>

          <div className="flex justify-between gap-3 text-sm font-semibold text-[#59354e]">

            <label htmlFor="coinsurance">
              Patient coinsurance
            </label>

            <span>{settings.coinsurance}%</span>

          </div>

          <input
            id="coinsurance"
            type="range"
            min="0"
            max="100"
            step="5"
            value={settings.coinsurance}
            onChange={(event) =>
              onChange({
                ...settings,
                coinsurance: Number(event.target.value),
              })
            }
            className="mt-4 w-full accent-[#986681]"
          />

          <p className="mt-2 text-xs text-[#806d7c]">
            Patient share of eligible expenses after the deductible.
          </p>

        </div>

        <label className="block text-sm font-semibold text-[#59354e]">

          Remaining insurance benefit limit ($)

          <input
            type="number"
            min="0"
            value={settings.benefitLimit}
            onChange={(event) =>
              onChange({
                ...settings,
                benefitLimit: Math.max(
                  0,
                  Number(event.target.value) || 0
                ),
              })
            }
            className="mt-3 w-full rounded-xl border border-[#d8c3d9] p-3"
          />

        </label>

      </div>

      <div className="mt-8 space-y-4 rounded-2xl bg-[#faf7fa] p-6">

        {[
          ['Total treatment expenses', total],
          ['Eligible expenses', result.eligible],
          ['Noncovered expenses', result.noncovered],
          ['Deductible applied', result.deductiblePaid],
          ['Estimated insurance payment', result.insurancePayment],
        ].map(([name, value]) => (
          <div
            key={name}
            className="flex justify-between gap-4 text-sm"
          >

            <span className="text-[#766475]">
              {name}
            </span>

            <span className="font-semibold text-[#59354e]">
              {formatCurrency(Number(value))}
            </span>

          </div>
        ))}

        <div className="border-t border-[#e9e0e7] pt-5">

          <p className="text-sm text-[#766475]">
            Estimated patient responsibility
          </p>

          <p className="mt-2 text-4xl font-semibold text-[#59354e]">
            {formatCurrency(result.patientPayment)}
          </p>

        </div>

        <div className="flex h-4 overflow-hidden rounded-full bg-[#eee6ed]">

          <div
            style={{ width: `${patientPercent}%` }}
            className="bg-[#986681] transition-all"
          />

          <div
            style={{ width: `${insurancePercent}%` }}
            className="bg-[#83b3a6] transition-all"
          />

        </div>

        <div className="flex flex-wrap justify-between gap-3 text-xs text-[#766475]">

          <span>
            Patient: {patientPercent.toFixed(1)}%
          </span>

          <span>
            Insurance: {insurancePercent.toFixed(1)}%
          </span>

        </div>

      </div>

      <p className="mt-6 text-xs leading-6 text-[#806d7c]">
        This simplified simulator does not verify insurance
        eligibility or account for all copayments,
        negotiated rates, exclusions, authorization rules,
        or out-of-pocket maximums. Confirm actual benefits
        directly with your insurer.
      </p>

    </section>
  )
}
