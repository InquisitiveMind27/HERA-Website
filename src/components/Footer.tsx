
import { Link } from 'react-router-dom'
import { Code, ScanEye } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-[#302633] text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-3">

        <div>
          <div className="mb-5 flex items-center gap-3">
            <ScanEye size={30} />
            <span className="text-2xl font-bold tracking-widest">
              HERA
            </span>
          </div>

          <p className="text-sm leading-7 text-[#d4c5d2]">
            Advancing reproductive health education,
            fertility science, and human-centered
            experimental embryo morphology research.
          </p>
        </div>

        <div>
          <h3 className="mb-5 font-semibold">Explore</h3>

          <div className="space-y-3 text-sm text-[#d4c5d2]">
            <Link className="block hover:text-white" to="/womens-health">
              Women's Health
            </Link>
            <Link className="block hover:text-white" to="/fertility">
              Fertility Science
            </Link>
            <Link className="block hover:text-white" to="/embryo-explorer">
              3D Embryo Explorer
            </Link>
            <Link className="block hover:text-white" to="/ivf">
              Understanding IVF
            </Link>
            <Link className="block hover:text-white" to="/ivf-costs">
              IVF Financial Accessibility
            </Link>
            <Link className="block hover:text-white" to="/research">
              Scientific Research
            </Link>
          </div>
        </div>

        <div>
          <h3 className="mb-5 font-semibold">Research & Resources</h3>

          <div className="space-y-3 text-sm text-[#d4c5d2]">
            <Link className="block hover:text-white" to="/about">
              About HERA
            </Link>
            <Link className="block hover:text-white" to="/resources">
              Educational Resources
            </Link>
            <Link className="block hover:text-white" to="/glossary">
              Scientific Glossary
            </Link>
            <Link className="block hover:text-white" to="/faq">
              Scientific FAQ Library
            </Link>
            <Link className="block hover:text-white" to="/studio">
              HERA Research Studio
            </Link>
            <a
              href="https://github.com/InquisitiveMind27/HERA"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-white"
            >
              <Code size={18} /> GitHub Repository
            </a>

            <a
              href="https://www.cdc.gov/art/"
              target="_blank"
              rel="noopener noreferrer"
              className="block hover:text-white"
            >
              CDC — Assisted Reproductive Technology
            </a>

            <a
              href="https://www.reproductivefacts.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="block hover:text-white"
            >
              ASRM — Reproductive Facts
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-6 text-xs leading-6 text-[#c9b8c7]">
          <p>
            HERA is an independent educational and research
            initiative. It is not a clinically validated medical
            device and does not provide medical diagnosis,
            treatment recommendations, or predictions of
            pregnancy success.
          </p>

          <p className="mt-3">
            © {new Date().getFullYear()} HERA Research.
            Educational and research use only.
          </p>
        </div>
      </div>
    </footer>
  )
}
