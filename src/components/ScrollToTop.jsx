import { useEffect, useRef } from "react"
import { useLocation } from "react-router-dom"

export default function ScrollToTop() {
  const { pathname } = useLocation()
  const firstRender = useRef(true)

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" })

    // WCAG 2.4.3: en una SPA el foco queda en el enlace que se pulsó.
    // Al cambiar de ruta lo llevamos al inicio del contenido para que
    // lectores de pantalla y teclado empiecen por la nueva página.
    if (firstRender.current) {
      firstRender.current = false
      return
    }
    document.getElementById("contenido")?.focus({ preventScroll: true })
  }, [pathname])

  return null
}
