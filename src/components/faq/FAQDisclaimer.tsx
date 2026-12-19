
import { Link } from "react-router-dom";

import {
  ShieldCheck,
  HeartPulse,
  Microscope,
  Library,
  LockKeyhole,
  ArrowRight,
} from "lucide-react";


// ==================================================
// RESPONSIBLE EDUCATION PRINCIPLES
// ==================================================

const educationPrinciples = [

  {
    title: "Educational purpose",

    description:
      "The FAQ Library provides general scientific and educational information. It does not provide individualized medical advice, diagnosis or treatment recommendations.",

    icon: HeartPulse,

    background: "#f3e4eb",

    color: "#79536f",
  },

  {
    title: "Research limitations",

    description:
      "HERA is an experimental computational research system. Its classification results do not establish clinical effectiveness, embryo viability, chromosomal status or individual pregnancy outcomes.",

    icon: Microscope,

    background: "#e5e5f1",

    color: "#514b78",
  },

  {
    title: "Scientific information sources",

    description:
      "References support scientific learning and further exploration. Some links provide general background information rather than direct evidence for every statement. Scientific knowledge and clinical guidance may evolve.",

    icon: Library,

    background: "#eee7dc",

    color: "#756044",
  },

  {
    title: "Privacy and responsible use",

    description:
      "The FAQ Library does not require patient information, medical records or embryo image uploads. Visitors should not enter personal medical information into the search field.",

    icon: LockKeyhole,

    background: "#e2ebed",

    color: "#42636b",
  },

];


// ==================================================
// FAQ DISCLAIMER COMPONENT
// ==================================================

export default function FAQDisclaimer() {

  return (

    <section

      id="faq-disclaimer"

      aria-labelledby="faq-disclaimer-heading"

      className="
        scroll-mt-28
        border-y
        border-[#e9dfe8]
        bg-white
        py-16
        sm:py-20
      "

    >

      <div className="mx-auto max-w-7xl px-6">

        {/* Section introduction */}

        <div className="mx-auto max-w-3xl text-center">

          <div

            className="
              mx-auto
              flex
              h-16
              w-16
              items-center
              justify-center
              rounded-2xl
              bg-[#e4ece3]
              text-[#49624f]
            "

          >

            <ShieldCheck
              size={32}
              aria-hidden="true"
            />

          </div>


          <p

            className="
              mt-6
              text-sm
              font-semibold
              uppercase
              tracking-widest
              text-[#79536f]
            "

          >

            Responsible Scientific Education

          </p>


          <h2

            id="faq-disclaimer-heading"

            className="
              mt-4
              text-3xl
              font-semibold
              tracking-tight
              text-[#302633]
              sm:text-4xl
            "

          >

            Knowledge with context and responsibility

          </h2>


          <p

            className="
              mt-5
              leading-relaxed
              text-[#766475]
              sm:text-lg
            "

          >

            HERA is designed to support scientific
            understanding while recognizing the
            limitations of educational information
            and experimental computational research.

          </p>

        </div>


        {/* Responsible education principles */}

        <div

          className="
            mt-12
            grid
            grid-cols-1
            gap-5
            md:grid-cols-2
          "

        >

          {educationPrinciples.map((principle) => {

            const Icon = principle.icon;

            return (

              <article

                key={principle.title}

                className="
                  rounded-2xl
                  border
                  border-[#e9dfe8]
                  bg-[#faf8f5]
                  p-6
                  sm:p-7
                "

              >

                <div

                  className="
                    flex
                    h-12
                    w-12
                    items-center
                    justify-center
                    rounded-xl
                  "

                  style={{

                    backgroundColor:
                      principle.background,

                    color:
                      principle.color,

                  }}

                >

                  <Icon
                    size={24}
                    aria-hidden="true"
                  />

                </div>


                <h3

                  className="
                    mt-5
                    text-lg
                    font-semibold
                    text-[#302633]
                  "

                >

                  {principle.title}

                </h3>


                <p

                  className="
                    mt-3
                    text-sm
                    leading-relaxed
                    text-[#766475]
                    sm:text-base
                  "

                >

                  {principle.description}

                </p>

              </article>

            );

          })}

        </div>


        {/* Important medical education notice */}

        <div

          className="
            mt-8
            rounded-2xl
            border
            border-[#cddbc9]
            bg-[#e4ece3]
            p-6
            sm:p-8
          "

        >

          <div className="flex items-start gap-4">

            <ShieldCheck

              size={26}

              className="
                mt-1
                shrink-0
                text-[#49624f]
              "

              aria-hidden="true"

            />


            <div className="min-w-0">

              <h3

                className="
                  text-lg
                  font-semibold
                  text-[#354c3a]
                "

              >

                Important Educational Notice

              </h3>


              <p

                className="
                  mt-3
                  leading-relaxed
                  text-[#405743]
                "

              >

                Information presented in the HERA
                Scientific FAQ Library is intended
                for general educational and research
                purposes only. It should not replace
                consultation with qualified healthcare
                professionals.

              </p>


              <p

                className="
                  mt-3
                  text-sm
                  leading-relaxed
                  text-[#405743]
                "

              >

                For questions involving personal
                reproductive health, fertility concerns,
                diagnosis or treatment decisions,
                seek guidance from an appropriately
                qualified healthcare professional.

              </p>

            </div>

          </div>

        </div>


        {/* Further information */}

        <div

          className="
            mt-8
            flex
            flex-col
            justify-center
            gap-3
            sm:flex-row
            sm:flex-wrap
          "

        >

          <Link

            to="/about"

            className="
              inline-flex
              min-h-12
              items-center
              justify-center
              gap-2
              rounded-xl
              border
              border-[#e9dfe8]
              px-5
              py-3
              text-sm
              font-semibold
              text-[#59354e]
              transition-colors
              hover:bg-[#f5eff6]
              focus-visible:outline-2
              focus-visible:outline-offset-2
              focus-visible:outline-[#79536f]
            "

          >

            Learn About HERA's Mission

            <ArrowRight
              size={17}
              aria-hidden="true"
            />

          </Link>


          <Link

            to="/research"

            className="
              inline-flex
              min-h-12
              items-center
              justify-center
              gap-2
              rounded-xl
              border
              border-[#e9dfe8]
              px-5
              py-3
              text-sm
              font-semibold
              text-[#59354e]
              transition-colors
              hover:bg-[#f5eff6]
              focus-visible:outline-2
              focus-visible:outline-offset-2
              focus-visible:outline-[#79536f]
            "

          >

            Explore Research and Limitations

            <ArrowRight
              size={17}
              aria-hidden="true"
            />

          </Link>

        </div>

      </div>

    </section>

  );

}
