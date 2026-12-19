
import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  HeartPulse,
  BookOpen,
  ExternalLink,
  Info,
  Search,
  Users,
  Snowflake,
} from 'lucide-react'

import AnatomyExplorer from '../components/health/AnatomyExplorer'
import CycleExplorer from '../components/health/CycleExplorer'
import ConditionCard from '../components/health/ConditionCard'

import {
  healthConditions,
  healthResources,
} from '../data/womensHealth'

export default function WomensHealth() {
  const [search, setSearch] = useState('')

  const filteredConditions = healthConditions.filter((condition) =>
    `${condition.title} ${condition.subtitle} ${condition.description}`
      .toLowerCase()
      .includes(search.toLowerCase())
  )

  return (
    <main>

      {/* HERO */}

      <section className="bg-gradient-to-br from-[#faf8f5] to-[#e8dced]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12 md:py-24">

          <p className="mb-5 text-xs font-semibold tracking-[0.2em] text-[#986681]">
            HERA EDUCATION CENTER
          </p>

          <div className="grid items-center gap-8 lg:gap-12 lg:grid-cols-[2fr_1fr] min-w-0">

            <div>
              <h1 className="max-w-4xl text-4xl font-semibold leading-tight text-[#59354e] md:text-6xl">
                Understanding your reproductive health.
              </h1>

              <p className="mt-5 md:mt-7 max-w-3xl text-base md:text-lg leading-7 md:leading-8 text-[#766475]">
                Explore reproductive anatomy, hormonal health,
                fertility conditions, and the biological processes
                that shape reproductive well-being.
              </p>

              <a
                href="#anatomy"
                className="mt-8 inline-flex w-full justify-center text-center sm:w-auto items-center gap-3 rounded-full bg-[#59354e] px-4 sm:px-7 py-4 font-semibold text-white"
              >
                Start exploring <ArrowRight size={19} />
              </a>
            </div>

            <div className="flex justify-center">
              <div className="flex h-48 md:h-64 w-48 md:w-64 items-center justify-center rounded-full border border-white bg-white/40 shadow-xl">
                <HeartPulse
                  size={120}
                  strokeWidth={1}
                  className="text-[#986681]"
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ANATOMY */}

      <section
        id="anatomy"
        className="mx-auto max-w-7xl scroll-mt-28 px-4 sm:px-6 py-12 md:py-20"
      >
        <p className="mb-4 text-xs font-semibold tracking-widest text-[#986681]">
          SECTION 01 · REPRODUCTIVE BIOLOGY
        </p>

        <h2 className="mb-8 text-3xl md:text-4xl font-semibold text-[#59354e]">
          Understand your reproductive system.
        </h2>

        <AnatomyExplorer />
      </section>

      {/* MENSTRUAL CYCLE */}

      <section className="bg-[#f3edf5]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12 md:py-20">

          <p className="mb-4 text-xs font-semibold tracking-widest text-[#986681]">
            SECTION 02 · HORMONAL HEALTH
          </p>

          <h2 className="mb-8 text-3xl md:text-4xl font-semibold text-[#59354e]">
            The science of the menstrual cycle.
          </h2>

          <CycleExplorer />

        </div>
      </section>

      {/* HEALTH CONDITIONS */}

      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-12 md:py-20">

        <p className="mb-4 text-xs font-semibold tracking-widest text-[#986681]">
          SECTION 03 · HEALTH CONDITIONS
        </p>

        <h2 className="text-3xl md:text-4xl font-semibold text-[#59354e]">
          Conditions that may affect fertility.
        </h2>

        <p className="mt-5 max-w-3xl leading-8 text-[#766475]">
          Reproductive health conditions can influence fertility
          in different ways. Understanding these conditions
          can support more informed conversations with
          healthcare professionals.
        </p>

        <div className="relative mb-10 mt-8 max-w-lg">
          <Search
            size={20}
            className="absolute left-4 top-4 text-[#986681]"
          />

          <input
            type="search"
            aria-label="Search reproductive health conditions"
            placeholder="Search conditions..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="w-full rounded-xl border border-[#d8c3d9] bg-white py-4 pl-12 pr-4 outline-none focus:border-[#986681]"
          />
        </div>

        <div className="grid items-start gap-6 md:grid-cols-2 lg:grid-cols-3 min-w-0">
          {filteredConditions.map((condition) => (
            <ConditionCard
              key={condition.id}
              condition={condition}
            />
          ))}
        </div>

        {filteredConditions.length === 0 && (
          <p className="py-10 text-center text-[#806d7c]">
            No matching conditions found.
          </p>
        )}

      </section>

      {/* BROADER FERTILITY EDUCATION */}

      <section className="bg-[#302633] text-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 py-12 md:py-20 md:grid-cols-2 min-w-0">

          <article className="rounded-3xl border border-white/10 bg-white/5 p-5 sm:p-8">

            <Users size={36} className="mb-5 text-[#c6a9c8]" />

            <h3 className="text-2xl font-semibold">
              Fertility is a shared health issue.
            </h3>

            <p className="mt-5 leading-8 text-[#d4c5d2]">
              Infertility may involve female reproductive
              factors, male reproductive factors, a combination
              of both, or unexplained causes. Fertility
              evaluation may include assessment of ovulation,
              reproductive anatomy, and sperm health.
            </p>

          </article>

          <article className="rounded-3xl border border-white/10 bg-white/5 p-5 sm:p-8">

            <Snowflake size={36} className="mb-5 text-[#c6a9c8]" />

            <h3 className="text-2xl font-semibold">
              Fertility preservation.
            </h3>

            <p className="mt-5 leading-8 text-[#d4c5d2]">
              Egg and embryo cryopreservation may help preserve
              future reproductive options. Outcomes depend on
              factors such as age, medical circumstances,
              and treatment characteristics. Preservation
              does not guarantee a future pregnancy.
            </p>

          </article>

        </div>
      </section>

      {/* RESOURCES */}

      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-12 md:py-20">

        <BookOpen size={36} className="mb-5 text-[#986681]" />

        <h2 className="text-3xl md:text-4xl font-semibold text-[#59354e]">
          Trusted educational resources.
        </h2>

        <p className="mt-5 text-[#766475]">
          Continue learning through established medical
          and scientific organizations.
        </p>

        <div className="mt-10 grid gap-5 md:grid-cols-2 min-w-0">

          {healthResources.map((resource) => (
            <a
              key={resource.title}
              href={resource.url}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-2xl border border-[#e9e0e7] bg-white p-4 sm:p-6 transition hover:border-[#986681]"
            >
              <div className="flex items-start justify-between gap-4">

                <h3 className="font-semibold text-[#59354e]">
                  {resource.title}
                </h3>

                <ExternalLink
                  size={18}
                  className="shrink-0 text-[#986681]"
                />

              </div>

              <p className="mt-3 text-sm leading-6 text-[#766475]">
                {resource.description}
              </p>
            </a>
          ))}

        </div>

        <div className="mt-10 flex items-start gap-4 rounded-2xl border border-[#d8c3d9] bg-[#f4edf5] p-4 sm:p-6">

          <Info
            size={24}
            className="shrink-0 text-[#986681]"
          />

          <p className="text-sm leading-7 text-[#766475]">
            This page provides general educational information
            and is not a substitute for professional medical
            advice, diagnosis, or treatment. Symptoms and
            fertility experiences vary between individuals.
          </p>

        </div>

        <div className="mt-12 text-center">
          <Link
            to="/fertility"
            className="inline-flex w-full justify-center text-center sm:w-auto items-center gap-3 rounded-full bg-[#59354e] px-4 sm:px-8 py-4 font-semibold text-white"
          >
            Continue to Fertility Science
            <ArrowRight size={19} />
          </Link>
        </div>

      </section>

    </main>
  )
}
