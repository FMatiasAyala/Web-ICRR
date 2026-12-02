import { useState, useEffect, useRef } from "react"
import { NavLink, Link, useLocation } from "react-router-dom"
import TopBar from "./TopBar"

const base = "inline-flex items-center font-black transition px-2 py-1.5 rounded-md text-[15px] tracking-tight"

/* ===== Colores — CAMPAÑA OCTUBRE ROSA (activo) ===== 
const active = "text-[#FF4D94] border-b-2 border-[#FF4D94]"
const inactive = "text-[#FF4D94] hover:opacity-75 hover:border-b-2 hover:border-[#FF4D94]"
const portalBtn = "bg-[#FF4D94] hover:bg-[#E0337A] shadow-[0_4px_14px_rgb(255,77,148,0.3)] hover:shadow-[0_6px_20px_rgb(255,77,148,0.4)]"
const dropdownLink = "hover:bg-[#FFF0F6] hover:text-[#FF4D94]"
const brandText = "text-[#FF4D94]"
const brandHover = "hover:text-[#FF4D94]"
const mobileActive = "bg-[#FFF0F6] text-[#FF4D94]"
*/
/* ===== Colores — ORIGINALES (descomentar al terminar la campaña y comentar el bloque de arriba) =====*/
const active = "text-[#0B2CF5] border-b-2 border-[#0B2CF5]"
const inactive = "text-[#0B2CF5] hover:opacity-75 hover:border-b-2 hover:border-[#0B2CF5]"
const portalBtn = "bg-[#0B2CF5] hover:bg-[#0820bb] shadow-[0_4px_14px_rgb(11,44,245,0.3)] hover:shadow-[0_6px_20px_rgb(11,44,245,0.4)]"
const dropdownLink = "hover:bg-[#F4F6FB] hover:text-[#0B2CF5]"
const brandText = "text-[#0B2CF5]"
const brandHover = "hover:text-[#0B2CF5]"
const mobileActive = "bg-[#F4F6FB] text-[#0B2CF5]"


/* Aviso para lectores de pantalla en enlaces que abren otra pestaña (WCAG 3.2.5) */
const NuevaPestana = () => <span className="sr-only"> (se abre en una pestaña nueva)</span>

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [portalOpen, setPortalOpen] = useState(false)
  const location = useLocation()
  const portalRef = useRef(null)
  const toggleRef = useRef(null)

  // Cerrar menús con Escape (WCAG 2.1.2 / 1.4.13) y al cambiar de ruta
  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== "Escape") return
      if (portalOpen) setPortalOpen(false)
      if (open) {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [open, portalOpen])

  useEffect(() => {
    setOpen(false)
    setPortalOpen(false)
  }, [location.pathname])

  const handleInicioClick = () => {
    // Si ya estamos en /inicio, forzar scroll arriba
    if (location.pathname === "/inicio") {
      window.scrollTo({ top: 0, behavior: "smooth" })
    }
  }

  const links = [
    { to: "/inicio", label: "Inicio" },
    { to: "/servicios", label: "Servicios" },
    { to: "/turnos", label: "Turnos" },
    { to: "/nosotros", label: "Nosotros" },
    { to: "/novedades", label: "Novedades" },
  ]

  return (
    <header className="sticky top-0 z-50 w-full shadow-sm bg-white">
      <TopBar />
      <div className="bg-white w-full">
        <div className="container mx-auto flex h-24 items-center justify-between px-6 lg:px-12 relative z-50">
          <Link to="/inicio" className="text-white font-bold tracking-wide flex-shrink-0">
            <img src="/logos/logo_icrr.webp" width={142} height={80} className="h-20 w-auto object-contain" alt="ICRR - Ir al inicio" />
          </Link>

          {/* Desktop */}
          <nav aria-label="Principal" className="hidden lg:flex items-center gap-6 xl:gap-8 flex-1 justify-end">
            {links.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                onClick={label === "Inicio" ? handleInicioClick : undefined}
                className={({ isActive }) =>
                  [base, isActive ? active : inactive].join(" ")
                }
                end={to === "/"}
              >
                {label}
              </NavLink>
            ))}

            {/* Portal Dropdown */}
            <div
              ref={portalRef}
              className="relative group flex flex-col items-center"
              onMouseEnter={() => setPortalOpen(true)}
              onMouseLeave={() => setPortalOpen(false)}
              onBlur={(e) => {
                // cerrar cuando el foco sale del menú
                if (!portalRef.current?.contains(e.relatedTarget)) setPortalOpen(false)
              }}
            >
              <button
                type="button"
                aria-expanded={portalOpen}
                aria-controls="menu-portal"
                onClick={() => setPortalOpen((v) => !v)}
                className={`${portalBtn} text-white font-black px-7 py-2.5 rounded-full text-[15px] transition-all tracking-tight`}
              >
                Portal
              </button>
              <div
                id="menu-portal"
                className={`absolute top-[100%] pt-3 w-max transition-all duration-300 origin-top ${portalOpen ? "opacity-100 visible" : "opacity-0 invisible"}`}
              >
                <div className="flex flex-col bg-white rounded-2xl shadow-[0_10px_40px_rgb(0,0,0,0.08)] border border-gray-100 p-2 min-w-[150px]">
                  <a
                    href="https://pacientes.icrrportal.com.ar/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`text-[#505050] text-center font-bold text-[14px] px-4 py-2.5 rounded-xl ${dropdownLink} transition-colors`}
                  >
                    Pacientes<NuevaPestana />
                  </a>
                  <a
                    href="https://derivantes.icrrportal.com.ar"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`text-[#505050] text-center font-bold text-[14px] px-4 py-2.5 rounded-xl ${dropdownLink} transition-colors mt-1`}
                  >
                    Derivantes<NuevaPestana />
                  </a>
                </div>
              </div>
            </div>
          </nav>

          {/* Mobile toggle */}
          <button
            ref={toggleRef}
            type="button"
            className={`lg:hidden ${brandText} text-2xl min-w-[44px] min-h-[44px] grid place-items-center rounded-md`}
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
            aria-controls="menu-movil"
          >
            <span aria-hidden="true">{open ? "✕" : "☰"}</span>
          </button>
        </div>

        {/* Mobile menu */}
        {open && (
          <div id="menu-movil" className="lg:hidden bg-white border-t border-gray-100 shadow-xl absolute w-full left-0 z-40">
            <nav aria-label="Principal" className="container mx-auto flex flex-col px-6 py-4 gap-3">
              {links.map(({ to, label }) => (
                <NavLink
                  key={to}
                  to={to}
                  onClick={() => {
                    if (label === "Inicio" && location.pathname === "/inicio") {
                      window.scrollTo({ top: 0, behavior: "smooth" })
                    }
                    setOpen(false)
                  }}
                  className={({ isActive }) =>
                    [
                      "px-4 py-3 rounded-xl font-bold text-[16px]",
                      isActive ? mobileActive : "text-[#505050] hover:bg-gray-50",
                    ].join(" ")
                  }
                  end={to === "/"}
                >
                  {label}
                </NavLink>
              ))}

              <div className="w-full h-[1px] bg-gray-100 my-2" aria-hidden="true"></div>

              <div className="px-4 py-2 flex flex-col gap-3">
                <span className={`font-black ${brandText} uppercase tracking-wider text-sm`}>Portal</span>
                <a href="https://pacientes.icrrportal.com.ar/" target="_blank" rel="noopener noreferrer" className={`text-[#505050] font-bold text-[16px] ml-4 ${brandHover}`}>
                  Pacientes<NuevaPestana />
                </a>
                <a href="https://derivantes.icrrportal.com.ar" target="_blank" rel="noopener noreferrer" className={`text-[#505050] font-bold text-[16px] ml-4 ${brandHover}`}>
                  Derivantes<NuevaPestana />
                </a>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
