
import { Link } from "react-router-dom";

import {
  Compass,
  ArrowRight,
  Home,
  HeartPulse,
  Sprout,
  Layers,
  Stethoscope,
  Wallet,
  Microscope,
  ScanEye,
  Library,
  BookOpen,
  Info,
  MessagesSquare,
  type LucideIcon,
} from "lucide-react";

import {
  type FAQLearningPath,
} from "../../data/faqData";


// ==================================================
// COMPONENT PROPERTIES
// ==================================================

interface FAQLearningPathsProps {

  learningPaths: FAQLearningPath[];

}


// ==================================================
// LEARNING PATHWAY ICONS
// ==================================================

const pathwayIcons: Record<string, LucideIcon> = {

  "/": Home,

  "/womens-health": HeartPulse,

  "/fertility": Sprout,

  "/embryo-explorer": Layers,

  "/ivf": Stethoscope,

  "/ivf-costs": Wallet,

  "/research": Microscope,

  "/studio": ScanEye,

  "/resources": Library,

  "/glossary": BookOpen,

  "/about": Info,

  "/faq": MessagesSquare,

};


// ==================================================
// LEARNING PATHWAY DESCRIPTIONS
// ==================================================

const pathwayDescriptions: Record<string, string> = {

  "/":
    "Discover HERA's educational platform.",

  "/womens-health":
    "Explore reproductive health and biology.",

  "/fertility":
    "Understand foundational fertility science.",

  "/embryo-explorer":
    "Explore interactive embryo development models.",

  "/ivf":
    "Learn about assisted reproduction and IVF.",

  "/ivf-costs":
    "Explore financial considerations and accessibility.",

  "/research":
    "Investigate HERA's methodology and experimental findings.",

  "/studio":
    "Explore the research demonstration environment.",

  "/resources":
    "Discover supporting educational information sources.",

  "/glossary":
    "Explore scientific definitions and related terminology.",

  "/about":
    "Learn about HERA's mission and research journey.",

  "/faq":
    "Explore additional scientific questions.",

};


// ==================================================
// BASE ROUTE HELPER
// ==================================================

function getBaseRoute(path: string): string {

  return path.split(/[?#]/)[0];

}


// ==================================================
// FAQ LEARNING PATHWAYS COMPONENT
// ==================================================

export default function FAQLearningPaths({

  learningPaths,

}: FAQLearningPathsProps) {


  if (learningPaths.length === 0) {

    return null;

  }


  return (

    <section

      aria-label="Continue your learning"

      className="
        border-t
        border-[#e9dfe8]
        pt-6
      "

    >


      {/* Section heading */}

      <div className="flex items-center gap-2">

        <Compass

          size={20}

          className="shrink-0 text-[#79536f]"

          aria-hidden="true"

        />


        <h4

          className="
            font-semibold
            text-[#302633]
          "

        >

          Continue Your Learning

        </h4>

      </div>


      <p

        className="
          mt-2
          text-sm
          leading-relaxed
          text-[#766475]
        "

      >

        Explore connected educational modules
        to develop a deeper understanding of
        this scientific topic.

      </p>


      {/* Learning pathway links */}

      <ul className="mt-4 space-y-3">

        {learningPaths.map((pathway, index) => {

          const baseRoute =
            getBaseRoute(pathway.path);


          const Icon =

            pathwayIcons[baseRoute] ?? Compass;


          const description =

            pathwayDescriptions[baseRoute] ??

            "Continue exploring this scientific topic.";


          return (

            <li

              key={`${pathway.path}-${index}`}

            >

              <Link

                to={pathway.path}

                className="
                  group
                  flex
                  min-h-16
                  items-center
                  gap-3
                  rounded-xl
                  border
                  border-[#e9dfe8]
                  bg-white
                  p-3
                  transition-colors
                  hover:border-[#b98ca8]
                  hover:bg-[#faf8f5]
                  focus-visible:outline-2
                  focus-visible:outline-offset-2
                  focus-visible:outline-[#79536f]
                  sm:p-4
                "

              >


                {/* Pathway icon */}

                <span

                  className="
                    flex
                    h-10
                    w-10
                    shrink-0
                    items-center
                    justify-center
                    rounded-lg
                    bg-[#e9deed]
                    text-[#59354e]
                  "

                >

                  <Icon

                    size={20}

                    aria-hidden="true"

                  />

                </span>


                {/* Pathway information */}

                <span className="min-w-0 flex-1">

                  <span

                    className="
                      block
                      break-words
                      text-sm
                      font-semibold
                      leading-relaxed
                      text-[#59354e]
                    "

                  >

                    {pathway.label}

                  </span>


                  <span

                    className="
                      mt-1
                      block
                      text-xs
                      leading-relaxed
                      text-[#766475]
                    "

                  >

                    {description}

                  </span>

                </span>


                <ArrowRight

                  size={18}

                  className="
                    shrink-0
                    text-[#79536f]
                  "

                  aria-hidden="true"

                />

              </Link>

            </li>

          );

        })}

      </ul>

    </section>

  );

}
