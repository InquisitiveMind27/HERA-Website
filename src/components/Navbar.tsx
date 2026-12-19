
import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import {
  Menu,
  X,
  ScanEye,
  ChevronDown,
  Library,
  BookOpen,
  MessagesSquare,
} from 'lucide-react'


// ==================================================
// PRIMARY NAVIGATION
// ==================================================

const links = [
  { name: 'Home', path: '/' },
  { name: "Women's Health", path: '/womens-health' },
  { name: 'Fertility 101', path: '/fertility' },
  { name: '3D Explorer', path: '/embryo-explorer' },
  { name: 'Understanding IVF', path: '/ivf' },
  { name: 'IVF Costs', path: '/ivf-costs' },
  { name: 'Research', path: '/research' },
  { name: 'Resources', path: '/resources' },
  { name: 'About', path: '/about' },
]


// ==================================================
// EDUCATIONAL RESOURCE NAVIGATION
// ==================================================


const resourceLinks = [
  {
    name: 'Educational Resources',
    path: '/resources',
    description: 'Guides and scientific literature',
    icon: Library,
  },
  {
    name: 'Scientific Glossary',
    path: '/glossary',
    description: 'Definitions and interactive learning',
    icon: BookOpen,
  },
  {
    name: 'Scientific FAQ Library',
    path: '/faq',
    description: 'Scientific questions and detailed answers',
    icon: MessagesSquare,
  },
]



// ==================================================
// NAVIGATION COMPONENT
// ==================================================

export default function Navbar() {

  const [open, setOpen] = useState(false)

  const [resourcesOpen, setResourcesOpen] =
    useState(false)

  const location = useLocation()

  const resourcesRef =
    useRef<HTMLDivElement>(null)

  const resourcesButtonRef =
    useRef<HTMLButtonElement>(null)

  const resourcesActive = resourceLinks.some(
    (link) => location.pathname === link.path
  )


  // ==================================================
  // CLOSE DROPDOWN ON OUTSIDE CLICK OR ESCAPE
  // ==================================================

  useEffect(() => {

    if (!resourcesOpen) {
      return
    }

    function handleOutsideClick(event: PointerEvent) {

      if (
        event.target instanceof Node &&
        !resourcesRef.current?.contains(event.target)
      ) {
        setResourcesOpen(false)
      }

    }

    function handleEscape(event: KeyboardEvent) {

      if (event.key === 'Escape') {

        setResourcesOpen(false)

        resourcesButtonRef.current?.focus()

      }

    }

    document.addEventListener(
      'pointerdown',
      handleOutsideClick
    )

    document.addEventListener(
      'keydown',
      handleEscape
    )

    return () => {

      document.removeEventListener(
        'pointerdown',
        handleOutsideClick
      )

      document.removeEventListener(
        'keydown',
        handleEscape
      )

    }

  }, [resourcesOpen])


  // ==================================================
  // CLOSE NAVIGATION
  // ==================================================

  function closeNavigation() {

    setOpen(false)
    setResourcesOpen(false)

  }


  // ==================================================
  // COMPONENT RENDER
  // ==================================================

  return (
    <header className="sticky top-0 z-50 border-b border-[#e9e0e7] bg-white/95 backdrop-blur-md">

      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-5">


        {/* HERA logo */}

        <Link
          to="/"
          onClick={closeNavigation}
          className="flex items-center gap-3"
        >

          <div className="rounded-xl bg-[#59354e] p-2.5 text-white">

            <ScanEye size={26} />

          </div>

          <div>

            <div className="text-2xl font-bold tracking-[0.18em] text-[#59354e]">
              HERA
            </div>

            <div className="text-[10px] tracking-wider text-[#806d7c]">
              REPRODUCTIVE HEALTH & SCIENCE
            </div>

          </div>

        </Link>


        {/* Desktop navigation */}

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-4 xl:flex 2xl:gap-5"
        >

          {links.map((link) => {

            // Resources dropdown

            if (link.path === '/resources') {

              return (

                <div
                  key={link.path}
                  ref={resourcesRef}
                  className="relative"
                  onBlur={(event) => {

                    if (
                      !event.currentTarget.contains(
                        event.relatedTarget
                      )
                    ) {
                      setResourcesOpen(false)
                    }

                  }}
                >

                  <button
                    ref={resourcesButtonRef}
                    type="button"
                    aria-expanded={resourcesOpen}
                    aria-controls="desktop-resources-navigation"
                    onClick={() =>
                      setResourcesOpen(
                        (current) => !current
                      )
                    }
                    className={`inline-flex items-center gap-1 whitespace-nowrap text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#79536f] ${
                      resourcesActive
                        ? 'text-[#59354e] underline underline-offset-8'
                        : 'text-[#766775] hover:text-[#59354e]'
                    }`}
                  >

                    Resources

                    <ChevronDown
                      size={14}
                      aria-hidden="true"
                      className={`transition-transform ${
                        resourcesOpen
                          ? 'rotate-180'
                          : ''
                      }`}
                    />

                  </button>


                  {/* Dropdown content */}

                  <div
                    id="desktop-resources-navigation"
                    hidden={!resourcesOpen}
                    className="absolute right-0 top-full z-50 mt-4 w-72 rounded-2xl border border-[#ded2df] bg-white p-2 shadow-lg"
                  >

                    {resourceLinks.map((resource) => {

                      const Icon = resource.icon

                      return (

                        <NavLink
                          key={resource.path}
                          to={resource.path}
                          onClick={closeNavigation}
                          className={({ isActive }) =>
                            `flex items-start gap-3 rounded-xl p-3 transition-colors focus-visible:outline-2 focus-visible:outline-[#79536f] ${
                              isActive
                                ? 'bg-[#e9deed]'
                                : 'hover:bg-[#f3edf4]'
                            }`
                          }
                        >

                          <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#f3edf4] text-[#59354e]">

                            <Icon
                              size={20}
                              aria-hidden="true"
                            />

                          </span>

                          <span className="min-w-0">

                            <span className="block text-sm font-semibold text-[#59354e]">

                              {resource.name}

                            </span>

                            <span className="mt-1 block text-xs leading-relaxed text-[#766475]">

                              {resource.description}

                            </span>

                          </span>

                        </NavLink>

                      )

                    })}

                  </div>

                </div>

              )

            }


            // Standard navigation links

            return (

              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === '/'}
                onClick={closeNavigation}
                className={({ isActive }) =>
                  `text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-[#59354e] underline underline-offset-8'
                      : 'text-[#766775] hover:text-[#59354e]'
                  }`
                }
              >

                {link.name}

              </NavLink>

            )

          })}

        </nav>


        {/* Research Studio button */}

        <Link
          to="/studio"
          onClick={closeNavigation}
          className="hidden rounded-full bg-[#59354e] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#754d69] xl:block"
        >

          Research Studio

        </Link>


        {/* Mobile navigation toggle */}

        <button
          type="button"
          aria-label={
            open
              ? 'Close navigation'
              : 'Open navigation'
          }
          aria-expanded={open}
          onClick={() => {

            setOpen((current) => !current)
            setResourcesOpen(false)

          }}
          className="text-[#59354e] xl:hidden"
        >

          {open
            ? <X size={28} />
            : <Menu size={28} />}

        </button>

      </div>


      {/* Mobile navigation */}

      {open && (

        <nav
          aria-label="Mobile navigation"
          className="max-h-[75dvh] space-y-4 overflow-y-auto border-t border-[#e9e0e7] bg-white px-6 py-6 xl:hidden"
        >

          {links.map((link) => {

            // Mobile resource links

            if (link.path === '/resources') {

              return (

                <div
                  key={link.path}
                  className="space-y-3"
                >

                  <p className="text-xs font-semibold uppercase tracking-wider text-[#79536f]">
                    Resources
                  </p>

                  <div className="space-y-2 border-l-2 border-[#e9deed] pl-4">

                    {resourceLinks.map((resource) => {

                      const Icon = resource.icon

                      return (

                        <NavLink
                          key={resource.path}
                          to={resource.path}
                          onClick={closeNavigation}
                          className={({ isActive }) =>
                            `flex min-h-11 items-center gap-3 rounded-lg px-3 py-2 text-sm ${
                              isActive
                                ? 'bg-[#e9deed] font-semibold text-[#59354e]'
                                : 'text-[#59354e] hover:bg-[#f3edf4]'
                            }`
                          }
                        >

                          <Icon
                            size={19}
                            aria-hidden="true"
                          />

                          {resource.name}

                        </NavLink>

                      )

                    })}

                  </div>

                </div>

              )

            }


            // Standard mobile links

            return (

              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === '/'}
                onClick={closeNavigation}
                className="block text-[#59354e]"
              >

                {link.name}

              </NavLink>

            )

          })}


          {/* Mobile Research Studio button */}

          <Link
            to="/studio"
            onClick={closeNavigation}
            className="block rounded-xl bg-[#59354e] p-3 text-center text-white"
          >

            Research Studio

          </Link>

        </nav>

      )}

    </header>
  )
}
