
import { useState } from 'react'
import { Link } from 'react-router-dom'

import {
  Calculator,
  ArrowRight,
  Info,
  HeartPulse,
  ShieldCheck,
  Wallet,
} from 'lucide-react'

import CostCalculator from '../components/costs/CostCalculator'
import CostBreakdown from '../components/costs/CostBreakdown'
import InsuranceSimulator from '../components/costs/InsuranceSimulator'
import FinancingCalculator from '../components/costs/FinancingCalculator'
import FinancialResources from '../components/costs/FinancialResources'

import {
  defaultCosts,
  defaultInsurance,
  calculateTotal,
  calculateInsurance,
  formatCurrency,
} from '../data/ivfCosts'

export default function IVFCosts() {
  const [items, setItems] = useState(
    defaultCosts.map((item) => ({ ...item }))
  )

  const [insurance, setInsurance] = useState({
    ...defaultInsurance,
  })

  const total = calculateTotal(items)

  const insuranceResult = calculateInsurance(
    total,
    insurance
  )

  return (
    <main>

      {/* HERO */}

      <section className="bg-gradient-to-br from-[#faf8f5] to-[#e8dced]">

        <div className="mx-auto grid max-w-7xl items-center gap-8 lg:gap-12 px-4 sm:px-6 py-12 md:py-24 lg:grid-cols-[2fr_1fr] min-w-0">

          <div>

            <p className="mb-5 text-xs font-semibold tracking-widest text-[#986681]">
              HERA EDUCATION CENTER · FINANCIAL ACCESSIBILITY
            </p>

            <h1 className="text-4xl font-semibold leading-tight text-[#59354e] md:text-6xl">
              Understanding the true cost of fertility care.
            </h1>

            <p className="mt-5 md:mt-7 max-w-3xl text-base md:text-lg leading-7 md:leading-8 text-[#766475]">
              Explore treatment expenses, simulate insurance
              benefits, and understand the financial
              considerations involved in IVF.
            </p>

            <a
              href="#calculator"
              className="mt-8 inline-flex w-full justify-center text-center sm:w-auto items-center gap-3 rounded-full bg-[#59354e] px-4 sm:px-7 py-4 font-semibold text-white"
            >
              Explore the cost calculator
              <ArrowRight size={19} />
            </a>

          </div>

          <div className="flex justify-center">

            <div className="flex h-48 md:h-64 w-48 md:w-64 items-center justify-center rounded-full border border-white bg-white/40 shadow-xl">

              <Calculator
                size={120}
                strokeWidth={1}
                className="text-[#986681]"
              />

            </div>

          </div>

        </div>

      </section>

      {/* FINANCIAL ACCESSIBILITY */}

      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-12 md:py-20">

        <p className="mb-4 text-xs font-semibold tracking-widest text-[#986681]">
          SECTION 01 · UNDERSTANDING EXPENSES
        </p>

        <h2 className="text-3xl md:text-4xl font-semibold text-[#59354e]">
          Financial accessibility matters.
        </h2>

        <p className="mt-6 max-w-4xl leading-8 text-[#766475]">
          Fertility treatment can involve multiple medical,
          laboratory, medication, and storage expenses.
          Understanding these costs can support more informed
          conversations with clinics and insurance providers.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-3 min-w-0">

          {[
            {
              icon: HeartPulse,
              title: 'Treatment expenses',
              description:
                'Consultations, medications, retrieval, laboratory services, and embryo transfer.',
            },
            {
              icon: ShieldCheck,
              title: 'Insurance complexity',
              description:
                'Coverage exclusions, deductibles, coinsurance, and fertility benefit limits.',
            },
            {
              icon: Wallet,
              title: 'Financial planning',
              description:
                'Understanding additional cycles, financing costs, and assistance resources.',
            },
          ].map((item) => {
            const Icon = item.icon

            return (
              <article
                key={item.title}
                className="rounded-3xl border border-[#e9e0e7] bg-white p-5 sm:p-7"
              >

                <Icon size={34} className="mb-5 text-[#986681]" />

                <h3 className="text-xl font-semibold text-[#59354e]">
                  {item.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-[#766475]">
                  {item.description}
                </p>

              </article>
            )
          })}

        </div>

      </section>

      {/* MAIN CALCULATOR */}

      <section
        id="calculator"
        className="scroll-mt-28 bg-[#f3edf5]"
      >

        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12 md:py-20">

          <p className="mb-4 text-xs font-semibold tracking-widest text-[#986681]">
            SECTION 02 · INTERACTIVE FINANCIAL PLANNING
          </p>

          <h2 className="text-3xl md:text-4xl font-semibold text-[#59354e]">
            Build your treatment cost scenario.
          </h2>

          <div className="mt-6 flex items-start gap-3 rounded-xl border border-[#d8c3d9] bg-white p-5">

            <Info
              size={22}
              className="shrink-0 text-[#986681]"
            />

            <p className="text-sm leading-7 text-[#766475]">
              Default prices are illustrative US dollar
              assumptions, not national averages or
              verified clinic quotes. Adjust them using
              your own treatment estimates.
            </p>

          </div>

          <div className="mt-10 grid items-start gap-5 lg:gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] [&>*]:min-w-0 min-w-0">

            <CostCalculator
              items={items}
              onChange={setItems}
            />

            <div className="space-y-8">

              <CostBreakdown items={items} />

              <InsuranceSimulator
                total={total}
                settings={insurance}
                onChange={setInsurance}
              />

            </div>

          </div>

        </div>

      </section>

      {/* FINANCIAL SUMMARY */}

      <section className="bg-[#302633] text-white">

        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10 md:py-16">

          <p className="mb-8 text-xs font-semibold tracking-widest text-[#c6a9c8]">
            YOUR CURRENT FINANCIAL SCENARIO
          </p>

          <div className="grid gap-6 md:grid-cols-3 min-w-0">

            {[
              ['Total treatment expenses', total],
              [
                'Estimated insurance contribution',
                insuranceResult.insurancePayment,
              ],
              [
                'Estimated patient expenses',
                insuranceResult.patientPayment,
              ],
            ].map(([label, value]) => (
              <div
                key={label}
                className="rounded-2xl border border-white/10 bg-white/5 p-5 sm:p-7"
              >

                <p className="text-sm text-[#d4c5d2]">
                  {label}
                </p>

                <p className="mt-4 text-3xl md:text-4xl font-semibold break-words">
                  {formatCurrency(Number(value))}
                </p>

              </div>
            ))}

          </div>

        </div>

      </section>

      {/* FINANCING */}

      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-12 md:py-20">

        <p className="mb-4 text-xs font-semibold tracking-widest text-[#986681]">
          SECTION 03 · FINANCING EDUCATION
        </p>

        <h2 className="mb-8 text-3xl md:text-4xl font-semibold text-[#59354e]">
          Understand the cost of borrowing.
        </h2>

        <div className="grid items-start gap-6 lg:gap-10 lg:grid-cols-2 [&>*]:min-w-0 min-w-0">

          <FinancingCalculator
            patientCost={insuranceResult.patientPayment}
          />

          <div className="rounded-3xl bg-[#f3edf5] p-5 sm:p-8">

            <h3 className="text-2xl font-semibold text-[#59354e]">
              Beyond the monthly payment
            </h3>

            <p className="mt-5 leading-8 text-[#766475]">
              A longer repayment period may reduce monthly
              payments while increasing the total interest
              paid over the life of a loan.
            </p>

            <p className="mt-5 leading-8 text-[#766475]">
              Comparing interest rates, repayment periods,
              fees, and total repayment amounts can help
              individuals understand borrowing expenses.
            </p>

            <p className="mt-5 leading-8 text-[#766475]">
              Fertility treatment outcomes are uncertain.
              Financial obligations may continue regardless
              of whether treatment results in pregnancy.
            </p>

            <div className="mt-7 rounded-xl border border-[#d8c3d9] bg-white p-5">

              <p className="text-sm leading-7 text-[#766475]">
                HERA does not recommend lenders, sell
                financial products, or determine whether
                borrowing is appropriate for an individual.
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* RESOURCES */}

      <section className="bg-[#f3edf5]">

        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12 md:py-20">

          <p className="mb-4 text-xs font-semibold tracking-widest text-[#986681]">
            SECTION 04 · SUPPORT AND ACCESSIBILITY
          </p>

          <FinancialResources />

        </div>

      </section>

      {/* RESEARCH CONNECTION */}

      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-12 md:py-20">

        <div className="rounded-3xl bg-[#302633] p-5 sm:p-8 text-white md:p-12">

          <p className="text-xs font-semibold tracking-widest text-[#c6a9c8]">
            HERA · RESEARCH AND REPRODUCTIVE HEALTH
          </p>

          <h2 className="mt-5 text-3xl md:text-4xl font-semibold">
            Working toward more informed reproductive care.
          </h2>

          <p className="mt-6 max-w-4xl leading-8 text-[#d4c5d2]">
            HERA investigates experimental embryo morphology
            classification and uncertainty-aware assessment.
            Financial accessibility is part of our broader
            educational mission.
          </p>

          <p className="mt-4 max-w-4xl leading-8 text-[#d4c5d2]">
            The current HERA research has not demonstrated
            reduced IVF costs, improved pregnancy rates,
            or improved live-birth outcomes.
          </p>

          <Link
            to="/research"
            className="mt-8 inline-flex w-full justify-center text-center sm:w-auto items-center gap-3 rounded-full bg-white px-4 sm:px-7 py-4 font-semibold text-[#59354e]"
          >
            Explore the research
            <ArrowRight size={19} />
          </Link>

        </div>

        <p className="mt-8 text-xs leading-7 text-[#806d7c]">
          This calculator is intended for general education.
          It does not provide medical, insurance, or financial
          advice. Calculations are performed locally in the
          browser and are not submitted to a server by
          this calculator.
        </p>

      </section>

    </main>
  )
}
