
import { Calculator, RotateCcw } from 'lucide-react'
import {
  defaultCosts,
  formatCurrency,
  calculateTotal,
} from '../../data/ivfCosts'

import type { CostItem } from '../../data/ivfCosts'

interface Props {
  items: CostItem[]
  onChange: (items: CostItem[]) => void
}

export default function CostCalculator({
  items,
  onChange,
}: Props) {
  const total = calculateTotal(items)

  function updateItem(
    id: string,
    changes: Partial<CostItem>
  ) {
    onChange(
      items.map((item) =>
        item.id === id
          ? { ...item, ...changes }
          : item
      )
    )
  }

  function setRetrievalCycles(quantity: number) {
    const cycleItems = [
      'retrieval',
      'medications',
      'icsi',
      'pgt',
      'freezing',
    ]

    onChange(
      items.map((item) =>
        cycleItems.includes(item.id)
          ? { ...item, quantity }
          : item
      )
    )
  }

  return (
    <section className="rounded-3xl border border-[#e9e0e7] bg-white p-6 shadow-sm md:p-8">

      <div className="flex items-center gap-4">
        <Calculator
          size={32}
          className="text-[#986681]"
        />

        <h3 className="text-2xl font-semibold text-[#59354e]">
          Customize your treatment expenses
        </h3>
      </div>

      <p className="mt-4 text-sm leading-7 text-[#766475]">
        Select relevant expenses and replace the example
        prices with estimates from your fertility clinic.
      </p>

      <div className="my-7 rounded-2xl bg-[#f3edf5] p-5">

        <p className="font-semibold text-[#59354e]">
          Retrieval cycle scenarios
        </p>

        <div className="mt-4 grid grid-cols-3 gap-3">

          {[1, 2, 3].map((quantity) => (
            <button
              key={quantity}
              type="button"
              onClick={() => setRetrievalCycles(quantity)}
              className="rounded-xl border border-[#d8c3d9] bg-white p-3 text-sm font-semibold text-[#59354e] hover:bg-[#e8dced]"
            >
              {quantity} {quantity === 1 ? 'cycle' : 'cycles'}
            </button>
          ))}

        </div>

        <p className="mt-3 text-xs leading-6 text-[#806d7c]">
          Updates retrieval-related quantities.
          Transfer and storage quantities remain independently
          adjustable.
        </p>

      </div>

      <div className="space-y-4">

        {items.map((item) => (
          <article
            key={item.id}
            className={`rounded-2xl border p-5 transition ${
              item.enabled
                ? 'border-[#d8c3d9] bg-[#faf7fa]'
                : 'border-[#eee6ed] bg-white'
            }`}
          >

            <label className="flex items-start gap-3">

              <input
                type="checkbox"
                checked={item.enabled}
                onChange={(event) =>
                  updateItem(item.id, {
                    enabled: event.target.checked,
                  })
                }
                className="mt-1 h-5 w-5 accent-[#59354e]"
              />

              <div>
                <span className="font-semibold text-[#59354e]">
                  {item.name}
                </span>

                <p className="mt-1 text-xs leading-6 text-[#806d7c]">
                  {item.description}
                </p>
              </div>

            </label>

            {item.enabled && (
              <div className="mt-4 grid grid-cols-2 gap-3">

                <label className="text-xs text-[#766475]">
                  Unit cost ($)

                  <input
                    type="number"
                    min="0"
                    max="1000000"
                    step="1"
                    value={item.price}
                    onChange={(event) =>
                      updateItem(item.id, {
                        price: Math.min(
                          1000000,
                          Math.max(0, Number(event.target.value) || 0)
                        ),
                      })
                    }
                    className="mt-2 w-full rounded-xl border border-[#d8c3d9] bg-white p-3 text-sm text-[#59354e]"
                  />
                </label>

                <label className="text-xs text-[#766475]">
                  Quantity

                  <input
                    type="number"
                    min="1"
                    max="20"
                    step="1"
                    value={item.quantity}
                    onChange={(event) =>
                      updateItem(item.id, {
                        quantity: Math.min(
                          20,
                          Math.max(
                            1,
                            Math.floor(Number(event.target.value) || 1)
                          )
                        ),
                      })
                    }
                    className="mt-2 w-full rounded-xl border border-[#d8c3d9] bg-white p-3 text-sm text-[#59354e]"
                  />
                </label>

                <p className="col-span-2 text-right text-sm font-semibold text-[#59354e]">
                  Subtotal: {formatCurrency(item.price * item.quantity)}
                </p>

              </div>
            )}

          </article>
        ))}

      </div>

      <div className="mt-7 rounded-2xl bg-[#59354e] p-6 text-white">

        <p className="text-sm text-[#e8dced]">
          Total estimated treatment expenses
        </p>

        <p className="mt-3 text-4xl font-semibold">
          {formatCurrency(total)}
        </p>

      </div>

      <button
        type="button"
        onClick={() =>
          onChange(defaultCosts.map((item) => ({ ...item })))
        }
        className="mt-5 flex items-center gap-2 text-sm font-semibold text-[#986681]"
      >
        <RotateCcw size={17} />
        Reset example expenses
      </button>

      <p className="mt-5 text-xs leading-6 text-[#806d7c]">
        All default prices are hypothetical examples.
        Check which services are already included in your
        clinic's package to avoid counting expenses twice.
      </p>

    </section>
  )
}
