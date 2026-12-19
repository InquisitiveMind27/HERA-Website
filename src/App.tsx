import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
const WomensHealth = lazy(() => import('./pages/WomensHealth'))
const Fertility = lazy(() => import('./pages/Fertility'))
const IVF = lazy(() => import('./pages/IVF'))
const IVFCosts = lazy(() => import('./pages/IVFCosts'))
const EmbryoExplorer = lazy(() => import('./pages/EmbryoExplorer'))
const ResearchStudio = lazy(() => import('./pages/ResearchStudio'))
const ScientificResearch = lazy(() => import('./pages/ScientificResearch'))
const About = lazy(() => import('./pages/About'))
const EducationalResources = lazy(() => import('./pages/EducationalResources'))
const ScientificGlossary = lazy(() => import('./pages/ScientificGlossary'))
const FrequentlyAskedQuestions = lazy(() => import('./pages/FrequentlyAskedQuestions'))

function PageLoading() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-24">
      <div role="status" className="flex flex-col items-center gap-4 text-[#59354e]">
        <span aria-hidden="true" className="h-9 w-9 rounded-full border-2 border-[#e8dced] border-t-[#59354e] motion-safe:animate-spin" />
        <p className="text-sm font-medium">Loading page…</p>
      </div>
    </main>
  )
}

function ComingSoon({ title }: { title: string }) {
  return (
    <main className="mx-auto min-h-[65vh] max-w-5xl px-6 py-24 text-center">
      <p className="mb-5 text-xs font-semibold tracking-widest text-[#986681]">
        HERA EDUCATION & RESEARCH
      </p>

      <h1 className="text-5xl font-semibold text-[#59354e]">
        {title}
      </h1>

      <p className="mt-6 text-lg text-[#766475]">
        This section is currently under development.
      </p>

      <Link
        to="/"
        className="mt-8 inline-block rounded-full bg-[#59354e] px-7 py-3 text-white"
      >
        Return to Home
      </Link>
    </main>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Suspense fallback={<PageLoading />}>
        <Routes>
          <Route path="/" element={<Home />} />

          <Route
            path="/womens-health"
            element={<WomensHealth />}
          />

          <Route
            path="/fertility"
            element={<Fertility />}
          />

          <Route
            path="/ivf"
            element={<IVF />}
          />

          <Route
            path="/ivf-costs"
            element={<IVFCosts />}
          />

          <Route
              path="/embryo-explorer"
              element={<EmbryoExplorer />}
          />

          <Route path="/research" element={<ScientificResearch />} />
          <Route path="/about" element={<About />} />
          <Route path="/resources" element={<EducationalResources />} />
          <Route path="/glossary" element={<ScientificGlossary />} />
          <Route path="/faq" element={<FrequentlyAskedQuestions />} />

          <Route
            path="/studio"
            element={<ResearchStudio />}
          />

          <Route
            path="*"
            element={<ComingSoon title="Page Not Found" />}
          />
        </Routes>
        <Footer />
      </Suspense>
    </BrowserRouter>
  )
}
