
import { Suspense } from "react"
import { Outlet } from "react-router-dom"
import { MotionConfig } from "framer-motion"
import Navbar from "../components/NavBar"
import Footer from "../components/Footer"
import BotonWhatsapp from "../components/BotonWhatsapp"

function AppLayout() {
  return (
    // reducedMotion="user": framer-motion desactiva las animaciones de movimiento
    // si el usuario activó "reducir movimiento" en su sistema (WCAG 2.3.3)
    <MotionConfig reducedMotion="user">
      {/* WCAG 2.4.1: saltar bloques repetidos (topbar + navegación) */}
      <a href="#contenido" className="skip-link">
        Saltar al contenido principal
      </a>
      <Navbar />
      <main id="contenido" tabIndex={-1} className="min-h-[60vh] bg-gray-50 text-gray-800">
        {/* Las páginas se cargan bajo demanda: menú y footer quedan visibles mientras tanto */}
        <Suspense fallback={<div className="min-h-[60vh] p-8" role="status">Cargando…</div>}>
          <Outlet />
        </Suspense>
      </main>
      <BotonWhatsapp />
      <Footer />
    </MotionConfig>
  )
}

export default AppLayout
