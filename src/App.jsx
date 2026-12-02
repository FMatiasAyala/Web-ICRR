import { lazy } from "react"
import { Routes, Route, Navigate } from "react-router-dom"
import AppLayout from "./layouts/AppLayout"
// La portada va en el bundle principal (es la página más visitada)
import Home from "./Page/Home"
import SucursalesHome from "./components/SucursalesHome"
import ScrollToTop from "./components/ScrollToTop"

// El resto de las páginas se descargan recién cuando se visitan (code splitting)
const ServiciosPage = lazy(() => import("./Page/ServiciosPage"))
const Turnos = lazy(() => import("./Page/Turnos"))
const Nosotros = lazy(() => import("./Page/Nosotros"))
const ServiceDetail = lazy(() => import("./Page/ServiceDetail"))
const NotFound = lazy(() => import("./Page/NotFound"))
const SucursalDetail = lazy(() => import("./Page/SucursalDetail"))
const Novedades = lazy(() => import("./Page/Novedades"))

export default function App() {
  return (
    <>
      <ScrollToTop/>
      <Routes>
        <Route element={<AppLayout />}>
          <Route index element={<Home />} />
          <Route path="inicio" element={<Home />} />
          <Route path="servicios" element={<ServiciosPage />} />
          <Route path="servicios/:slug" element={<ServiceDetail />} />
          <Route path="turnos" element={<Turnos />} />
          <Route path="nosotros" element={<Nosotros />} />
          <Route path="novedades" element={<Novedades />} />
          {/* Vista de Pacientes dada de baja: se redirige al home. */}
          <Route path="pacientes" element={<Navigate to="/" replace />} />
          <Route path="sucursales" element={<SucursalesHome asPage />} />
          <Route path="sucursales/:slug" element={<SucursalDetail />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  )
}
