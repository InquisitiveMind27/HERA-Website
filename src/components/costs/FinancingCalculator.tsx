
import { useState } from 'react'
import { Wallet } from 'lucide-react'

import {
  calculateFinancing,
  formatCurrency,
} from '../../data/ivfCosts'

interface Props {
  patientCost: number
}

export default function FinancingCalculator({
  patientCost,
}: Props) {
  const [downPayment, setDownPayment] = useState(0)
  const [interestRate, setInterestRate] = useState(8)
  const [months, setMonths] = useState(36)

  const actualDownPayment = Math.min(
    downPayment,
    patientCost
  )

  const principal = Math.max(
    0,
    patientCost - actualDownPayment
  )

  const result = calculateFinancing(
    principal,
    interestRate,
    months
  )

  return (
    <section className="rounded-3xl border border-[#e9e0e7] bg-white p-6 shadow-sm md:p-8">

      <div className="flex items-center gap-3">

        <Wallet size={32} className="text-[#986681]" />

        <h3 className="text-2xl font-semibold text-[#59354e]">
          Financing scenario calculator
        </h3>

      </div>

      <p className="mt-4 text-sm leading-7 text-[#766475]">
        Explore hypothetical fixed-rate installment loan
        scenarios and understand the additional cost of borrowing.
      </p>

      <div className="mt-6 rounded-xl bg-[#f3edf5] p-5">

        <p className="text-sm text-[#766475]">
          Estimated patient expenses
        </p>

        <p className="mt-2 text-3xl font-semibold text-[#59354e]">
          {formatCurrency(patientCost)}
        </p>

      </div>

      <div className="mt-7 space-y-6">

        <label className="block text-sm font-semibold text-[#59354e]">

          Down payment ($)

          <input
            type="number"
            min="0"
            max={patientCost}
            value={actualDownPayment}
            onChange={(event) =>
              setDownPayment(
                Math.min(
                  patientCost,
                  Math.max(0, Number(event.target.value) || 0)
                )
              )
            }
            className="mt-3 w-full rounded-xl border border-[#d8c3d9] p-3"
          />

        </label>

        <div>

          <div className="flex justify-between text-sm font-semibold text-[#59354e]">

            <label htmlFor="interest-rate">
              Annual interest rate
            </label>

            <span>{interestRate}%</span>

          </div>

          <input
            id="interest-rate"
            type="range"
            min="0"
            max="30"
            step="0.5"
            value={interestRate}
            onChange={(event) =>
              setInterestRate(Number(event.target.value))
            }
            className="mt-4 w-full accent-[#986681]"
          />

        </div>

        <div>

          <p className="mb-3 text-sm font-semibold text-[#59354e]">
            Repayment period
          </p>

          <div className="grid grid-cols-3 gap-3">

            {[12, 24, 36, 48, 60, 72].map((term) => (
              <button
                key={term}
                type="button"
                aria-pressed={months === term}
                onClick={() => setMonths(term)}
                className={`rounded-xl border p-3 text-sm font-semibold ${
                  months === term
                    ? 'border-[#59354e] bg-[#59354e] text-white'
                    : 'border-[#d8c3d9] text-[#59354e]'
                }`}
              >
                {term} months
              </button>
            ))}

          </div>

        </div>

      </div>

      <div className="mt-8 rounded-2xl bg-[#302633] p-6 text-white">

        <p className="text-sm text-[#d4c5d2]">
          Estimated monthly payment
        </p>

        <p className="mt-3 text-4xl font-semibold">
          {formatCurrency(result.monthlyPayment)}
        </p>

        <div className="mt-7 space-y-4 border-t border-white/10 pt-6">

          {[
            ['Amount financed', principal],
            ['Down payment', actualDownPayment],
            ['Total interest', result.totalInterest],
            ['Total loan repayments', result.totalPayment],
            [
              'Total cost including down payment',
              result.totalPayment + actualDownPayment,
            ],
          ].map(([name, value]) => (
            <div
              key={name}
              className="flex justify-between gap-4 text-sm"
            >

              <span className="text-[#d4c5d2]">
                {name}
              </span>

              <span className="font-semibold">
                {formatCurrency(Number(value))}
              </span>

            </div>
          ))}

        </div>

      </div>

      <p className="mt-6 text-xs leading-6 text-[#806d7c]">
        Assumes a fixed interest rate and equal monthly
        payments. Loan fees, penalties, and other charges
        are excluded. This is an educational calculation,
        not a loan offer or financing recommendation.
      </p>

    </section>
  )
}
