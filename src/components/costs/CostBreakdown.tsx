
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

import {
  calculateTotal,
  formatCurrency,
} from '../../data/ivfCosts'

import type { CostItem } from '../../data/ivfCosts'

interface Props {
  items: CostItem[]
}

export default function CostBreakdown({ items }: Props) {
  const total = calculateTotal(items)

  const chartData = items
    .filter(
      (item) =>
        item.enabled && item.price * item.quantity > 0
    )
    .map((item) => ({
      name: item.name,
      value: item.price * item.quantity,
      color: item.color,
    }))

  return (
    <section className="rounded-3xl border border-[#e9e0e7] bg-white p-6 shadow-sm">

      <h3 className="text-2xl font-semibold text-[#59354e]">
        Expense breakdown
      </h3>

      <p className="mt-3 text-sm text-[#766475]">
        Understand where your estimated expenses are allocated.
      </p>

      {total > 0 ? (
        <>

          <div className="relative mt-6 h-[280px]">

            <ResponsiveContainer width="100%" height="100%">

              <PieChart>

                <Pie
                  data={chartData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={75}
                  outerRadius={115}
                  paddingAngle={3}
                  stroke="none"
                >

                  {chartData.map((item) => (
                    <Cell
                      key={item.name}
                      fill={item.color}
                    />
                  ))}

                </Pie>

                <Tooltip
                  formatter={(value) =>
                    formatCurrency(Number(value ?? 0))
                  }
                />

              </PieChart>

            </ResponsiveContainer>

            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">

              <p className="text-xs text-[#806d7c]">
                Total
              </p>

              <p className="mt-1 text-2xl font-semibold text-[#59354e]">
                {formatCurrency(total)}
              </p>

            </div>

          </div>

          <div className="mt-6 space-y-5">

            {chartData.map((item) => {
              const percent = item.value / total * 100

              return (
                <div key={item.name}>

                  <div className="flex items-center justify-between gap-3">

                    <div className="flex items-center gap-2">

                      <span
                        style={{ backgroundColor: item.color }}
                        className="h-3 w-3 shrink-0 rounded-full"
                      />

                      <span className="text-xs text-[#766475]">
                        {item.name}
                      </span>

                    </div>

                    <span className="text-sm font-semibold text-[#59354e]">
                      {formatCurrency(item.value)}
                    </span>

                  </div>

                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#eee6ed]">

                    <div
                      style={{
                        width: `${percent}%`,
                        backgroundColor: item.color,
                      }}
                      className="h-full rounded-full transition-all"
                    />

                  </div>

                  <p className="mt-1 text-right text-xs text-[#806d7c]">
                    {percent.toFixed(1)}%
                  </p>

                </div>
              )
            })}

          </div>

        </>
      ) : (
        <p className="py-16 text-center text-[#806d7c]">
          Select an expense to display your cost breakdown.
        </p>
      )}

    </section>
  )
}
