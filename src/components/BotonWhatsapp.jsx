import { FaWhatsapp } from "react-icons/fa"

export default function BotonWhatsapp() {
  return (
    <div className="fixed bottom-5 right-5 z-50 group">
      {/* Botón principal
          - aria-label: un enlace con sólo un ícono necesita nombre accesible (WCAG 4.1.2)
          - bg-green-700: el blanco sobre green-500 da 2.3:1; green-700 da 5:1 (WCAG 1.4.11) */}
      <a
        href="https://wa.me/5493624880444"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Solicitá tu turno por WhatsApp (se abre en una pestaña nueva)"
        className="flex items-center justify-center w-14 h-14 bg-green-700 text-white rounded-full shadow-lg hover:bg-green-800 transition-transform duration-300 hover:scale-110"
      >
        <FaWhatsapp className="w-7 h-7" aria-hidden="true" />
      </a>

      {/* Burbuja flotante: aparece también con foco de teclado (WCAG 1.4.13) */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-16 bottom-3 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 bg-gray-800 text-white text-sm px-3 py-1.5 rounded-full shadow-md whitespace-nowrap transition-all duration-300 transform translate-y-1/2 group-hover:translate-y-0 group-focus-within:translate-y-0"
      >
        ¡Solicitá tu turno!
      </span>
    </div>
  )
}
