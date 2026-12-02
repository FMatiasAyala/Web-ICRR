import { useState } from "react"
import { Pause, Play, Star } from "lucide-react"
import { FaInstagram } from "react-icons/fa"

const testimonials = [
  {
    id: 1,
    name: "Usuario de Instagram",
    date: "Enero 2025",
    text: "Es una experiencia agradable. El trato que brindan es excelente y de los profesionales del lugar también."
  },
  {
    id: 2,
    name: "Usuario de Instagram",
    date: "Enero 2025",
    text: "Siempre muy bien atendida y en horarios los estudios. Me los hago desde hace más de 15 años."
  },
  {
    id: 3,
    name: "Usuario de Instagram",
    date: "Enero 2025",
    text: "Excelente atención desde que ingresás. Instalaciones modernas y el personal médico muy atento a cada detalle."
  },
  {
    id: 4,
    name: "Usuario de Instagram",
    date: "Diciembre 2024",
    text: "Me hice una resonancia y me sentí muy contenido. Te explican todo con mucha paciencia."
  },
  {
    id: 5,
    name: "Usuario de Instagram",
    date: "Enero 2025",
    text: "Destaco la rapidez en la entrega de resultados y la amabilidad de las recepcionistas."
  },
  {
    id: 6,
    name: "Usuario de Instagram",
    date: "Noviembre 2024",
    text: "Todo impecable. Los equipos son de última generación y los informes médicos son muy precisos."
  }
];

export default function Testimonials() {
  // Duplicamos los testimonios para lograr el efecto infinito sin cortes
  const duplicatedTestimonials = [...testimonials, ...testimonials];
  // WCAG 2.2.2: el movimiento continuo debe poder pausarse
  const [paused, setPaused] = useState(false);

  return (
    <section className="bg-[#F4F6FB] py-16 px-6" aria-labelledby="testimonios-titulo">
      <div className="container mx-auto max-w-7xl">
        <div className="bg-white rounded-[3rem] p-8 md:p-12 lg:p-16 shadow-[0_20px_50px_rgba(0,0,0,0.05)] relative border border-gray-50 overflow-hidden">

          <h2 id="testimonios-titulo" className="text-3xl md:text-5xl font-black text-[#0B2CF5] text-center mb-6 tracking-tight">
            Pacientes que nos eligen
          </h2>

          <div className="flex justify-center mb-6">
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-pressed={paused}
              className="inline-flex items-center gap-2 rounded-full border border-[#0B2CF5]/30 px-4 py-2 text-sm font-bold text-[#0B2CF5] hover:bg-[#F4F6FB] transition-colors"
            >
              {paused ? <Play className="w-4 h-4" aria-hidden="true" /> : <Pause className="w-4 h-4" aria-hidden="true" />}
              {paused ? "Reanudar desplazamiento" : "Pausar desplazamiento"}
            </button>
          </div>

          <div className="relative flex items-center group overflow-hidden">

            {/* Efectos de difuminado en los bordes para un look más pulido */}
            <div aria-hidden="true" className="absolute left-0 top-0 bottom-0 w-12 md:w-24 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
            <div aria-hidden="true" className="absolute right-0 top-0 bottom-0 w-12 md:w-24 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

            {/* Contenedor marquesina continua.
                Se pausa con el botón, al pasar el mouse y con el foco de teclado. */}
            <ul className={`marquee flex gap-6 w-max py-4 ${paused ? "is-paused" : ""}`}>
              {duplicatedTestimonials.map((t, index) => {
                // La segunda copia es sólo visual: se oculta a lectores de pantalla
                const copia = index >= testimonials.length;
                return (
                  <li
                    key={`${t.id}-${index}`}
                    aria-hidden={copia || undefined}
                    className="w-[300px] md:w-[350px] lg:w-[400px] flex-none bg-[#F9FAFB] rounded-[2rem] p-8 transition-transform duration-300 hover:shadow-md border border-gray-100"
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="font-bold text-gray-800 text-sm">{t.name}</h3>
                        <p className="text-gray-600 text-xs mt-0.5">{t.date}</p>
                      </div>
                      <div aria-hidden="true" className="w-8 h-8 rounded-lg bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 flex items-center justify-center shadow-sm">
                        <FaInstagram className="text-white w-5 h-5" />
                      </div>
                    </div>

                    <div className="flex gap-1 mb-4" role="img" aria-label="Calificación: 5 de 5 estrellas">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-[#F5A623] text-[#F5A623]" aria-hidden="true" />
                      ))}
                    </div>

                    <p className="text-[#505050] text-[15px] font-medium leading-relaxed">
                      {t.text}
                    </p>
                  </li>
                );
              })}
            </ul>

          </div>
        </div>
      </div>

      {/* Estilos CSS para la animación infinita */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(calc(-50% - 12px)); } /* 12px es la mitad del gap de 24px (gap-6) */
        }
        .marquee {
          animation: marquee 35s linear infinite;
        }
        .marquee:hover,
        .marquee:focus-within,
        .marquee.is-paused {
          animation-play-state: paused;
        }
        @media (prefers-reduced-motion: reduce) {
          .marquee { animation: none; flex-wrap: wrap; width: auto; justify-content: center; }
          .marquee > li[aria-hidden="true"] { display: none; }
        }
      `}} />
    </section>
  )
}
