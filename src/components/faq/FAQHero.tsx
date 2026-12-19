
import {
  MessagesSquare,
  Search,
  Layers,
  BookOpen,
  GraduationCap,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";


export default function FAQHero() {

  return (

    <section

      aria-labelledby="faq-heading"

      className="
        relative
        overflow-hidden
        bg-gradient-to-br
        from-[#302633]
        via-[#493348]
        to-[#65465f]
        text-white
      "

    >

      {/* Decorative background */}

      <div

        aria-hidden="true"

        className="
          pointer-events-none
          absolute
          -right-32
          -top-32
          h-96
          w-96
          rounded-full
          bg-white/5
        "

      />

      <div

        aria-hidden="true"

        className="
          pointer-events-none
          absolute
          -bottom-40
          -left-24
          h-96
          w-96
          rounded-full
          bg-[#b98ca8]/10
        "

      />


      {/* Hero content */}

      <div

        className="
          relative
          mx-auto
          max-w-7xl
          px-6
          py-20
          sm:py-24
          lg:py-28
        "

      >

        <div className="max-w-4xl">


          {/* Section label */}

          <div

            className="
              mb-7
              inline-flex
              items-center
              gap-2
              rounded-full
              border
              border-white/20
              bg-white/10
              px-4
              py-2
              text-sm
              font-medium
              text-[#f3e4eb]
            "

          >

            <MessagesSquare

              size={17}

              aria-hidden="true"

            />

            Scientific FAQ Library

          </div>


          {/* Main heading */}

          <h1

            id="faq-heading"

            className="
              max-w-4xl
              text-4xl
              font-semibold
              leading-tight
              tracking-tight
              sm:text-5xl
              lg:text-6xl
            "

          >

            Every question is a step toward

            <span className="text-[#e8dced]">

              {" "}understanding.

            </span>

          </h1>


          {/* Introduction */}

          <p

            className="
              mt-7
              max-w-3xl
              text-base
              leading-relaxed
              text-[#f3e4eb]
              sm:text-lg
              lg:text-xl
            "

          >

            Explore accessible explanations of
            reproductive health, fertility science,
            assisted reproduction, embryology and
            computational research through HERA's
            structured scientific question library.

          </p>


          <p

            className="
              mt-4
              max-w-3xl
              text-sm
              leading-relaxed
              text-[#e8dced]
              sm:text-base
            "

          >

            Begin with concise answers, investigate
            detailed scientific explanations and
            discover connections to related terminology
            and educational resources.

          </p>


          {/* Navigation actions */}

          <div

            className="
              mt-9
              flex
              flex-col
              gap-3
              sm:flex-row
              sm:flex-wrap
            "

          >

            <a

              href="#faq-library"

              className="
                inline-flex
                min-h-12
                items-center
                justify-center
                gap-3
                rounded-xl
                bg-white
                px-6
                py-3
                font-semibold
                text-[#59354e]
                transition-colors
                hover:bg-[#f3e4eb]
                focus-visible:outline-2
                focus-visible:outline-offset-4
                focus-visible:outline-white
              "

            >

              <Search

                size={19}

                aria-hidden="true"

              />

              Explore Questions

              <ArrowRight

                size={17}

                aria-hidden="true"

              />

            </a>


            <a

              href="#faq-categories"

              className="
                inline-flex
                min-h-12
                items-center
                justify-center
                gap-3
                rounded-xl
                border
                border-white/40
                bg-white/5
                px-6
                py-3
                font-semibold
                text-white
                transition-colors
                hover:bg-white/15
                focus-visible:outline-2
                focus-visible:outline-offset-4
                focus-visible:outline-white
              "

            >

              <Layers

                size={19}

                aria-hidden="true"

              />

              Browse Categories

            </a>

          </div>


          {/* Educational highlights */}

          <div

            className="
              mt-10
              grid
              gap-5
              border-t
              border-white/15
              pt-7
              sm:grid-cols-3
            "

          >

            <div className="flex items-start gap-3">

              <BookOpen

                size={22}

                className="mt-0.5 shrink-0 text-[#e8dced]"

                aria-hidden="true"

              />

              <div>

                <p className="font-medium">

                  Accessible explanations

                </p>

                <p className="mt-1 text-sm text-[#e8dced]">

                  Begin with clear, concise answers.

                </p>

              </div>

            </div>


            <div className="flex items-start gap-3">

              <GraduationCap

                size={22}

                className="mt-0.5 shrink-0 text-[#e8dced]"

                aria-hidden="true"

              />

              <div>

                <p className="font-medium">

                  Scientific depth

                </p>

                <p className="mt-1 text-sm text-[#e8dced]">

                  Explore detailed scientific concepts.

                </p>

              </div>

            </div>


            <div className="flex items-start gap-3">

              <ShieldCheck

                size={22}

                className="mt-0.5 shrink-0 text-[#e8dced]"

                aria-hidden="true"

              />

              <div>

                <p className="font-medium">

                  Responsible education

                </p>

                <p className="mt-1 text-sm text-[#e8dced]">

                  References, context and limitations.

                </p>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>

  );

}
