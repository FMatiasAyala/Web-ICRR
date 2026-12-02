
import { useEffect, useRef, useState } from "react"
import { Link } from "react-router-dom"
import { Pause, Play } from "lucide-react"

function VideoStack() {
  const videoRef = useRef(null)
  // playing = intención del usuario (botón de pausa). El video sólo corre si además está en pantalla.
  const [playing, setPlaying] = useState(true)
  const playingRef = useRef(true)

  // WCAG 2.2.2: un video que se reproduce solo y dura más de 5 s necesita
  // un control para pausarlo. Si el usuario pidió reducir movimiento, arranca pausado.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      playingRef.current = false
      setPlaying(false)
    }
  }, [])

  // Rendimiento: con preload="none" el video (varios MB) no se descarga al abrir la página.
  // Recién empieza a bajarse y reproducirse cuando la sección entra en pantalla,
  // y se pausa al salir para no gastar batería ni datos.
  useEffect(() => {
    const v = videoRef.current
    if (!v || !("IntersectionObserver" in window)) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && playingRef.current) v.play().catch(() => {})
        else v.pause()
      },
      { threshold: 0.25 }
    )
    obs.observe(v)
    return () => obs.disconnect()
  }, [])

  const toggle = () => {
    const v = videoRef.current
    if (!v) return
    if (v.paused) {
      v.play().catch(() => {})
      playingRef.current = true
      setPlaying(true)
    } else {
      v.pause()
      playingRef.current = false
      setPlaying(false)
    }
  }

  return (
    // -mt-* hace que el bloque de video se meta debajo del Hero (efecto apilado)
    <section className="relative mt-0 pb-10" aria-labelledby="video-instituto-titulo">
      <div className="container mx-auto px-6">
        <div className="relative mx-auto max-w-5xl group">
          {/* Capa superior con el video */}
          <div className="focus-on-dark relative z-10 overflow-hidden rounded-[2.5rem] bg-black shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-white">
            <video
              ref={videoRef}
              preload="none"
              loop
              muted
              playsInline
              poster="/videoPoster.jpg"
              aria-label="Video de las instalaciones del Instituto (sin audio)"
              className="h-[260px] w-full object-cover md:h-[360px] lg:h-[450px]"
            >
              <source src="/videoInicio.mp4" type="video/mp4" />
            </video>

            {/* Overlay sutil para legibilidad del texto */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#061D38]/80 via-transparent to-transparent" />

            {/* Control de pausa */}
            <button
              type="button"
              onClick={toggle}
              aria-label={playing ? "Pausar video" : "Reproducir video"}
              className="absolute top-4 right-4 z-20 grid h-11 w-11 place-items-center rounded-full bg-black/60 text-white backdrop-blur-sm hover:bg-black/80 transition"
            >
              {playing ? <Pause className="w-5 h-5" aria-hidden="true" /> : <Play className="w-5 h-5" aria-hidden="true" />}
            </button>

            {/* Contenido sobre el video */}
            <div className="absolute inset-x-0 bottom-0 p-8 md:p-10 flex items-end justify-between gap-6 text-white">
              <div className="max-w-2xl">
                <h2 id="video-instituto-titulo" className="text-xl md:text-3xl font-black mb-2 tracking-tight">
                  Conocé nuestro Instituto
                </h2>
                <p className="text-sm md:text-base text-white/90 font-medium">
                  Infraestructura de vanguardia pensada para tu comodidad y mayor precisión diagnóstica.
                </p>
              </div>
              <Link
                to="/servicios"
                className="hidden sm:inline-flex items-center justify-center rounded-full bg-white px-6 py-2.5 font-bold text-[#0B2CF5] shadow-lg transition hover:bg-[#F4F6FB] hover:scale-105"
              >
                Más información <span className="sr-only">sobre nuestros servicios</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default VideoStack
