import PuntoGuia, { IconoGuia } from './PuntoGuia'
import FondoEmojis from './FondoEmojis'

function ModalAyudaMiMural({ alCerrar }) {
  return (
    <div
      className="fixed inset-0 z-[60] flex items-end justify-center bg-black/40 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      role="presentation"
    >
      <section
        className="relative isolate max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-t-3xl border border-neutral-200 bg-white p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] shadow-xl sm:rounded-3xl sm:p-8"
        role="dialog"
        aria-modal="true"
        aria-labelledby="titulo-ayuda-mi-mural"
      >
        <FondoEmojis apartado="miMural" />
        <div className="relative z-10">
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-violet-50 text-violet-600 ring-1 ring-violet-100">
              <IconoGuia nombre="mural" className="h-6 w-6" />
            </span>
            <h2
              id="titulo-ayuda-mi-mural"
              className="text-xl font-bold tracking-tight text-cft-carbon"
            >
              ¿Qué puedes hacer en Mi Mural?
            </h2>
          </div>
          <ul className="mt-4 space-y-2.5">
            <PuntoGuia icono="crear" titulo="Crear y unirte">
              arma muros privados para tu grupo o entra con un código de
              invitación.
            </PuntoGuia>
            <PuntoGuia
              icono="organizar"
              tono="azul"
              titulo="Organizar tus muros"
            >
              filtra los activos, archivados y aquellos a los que te uniste;
              archiva, restaura o sal de ellos.
            </PuntoGuia>
            <PuntoGuia icono="comunidad" tono="verde" titulo="Colaborar">
              dentro de cada muro comparte publicaciones, conversa y organiza
              materiales como archivos, enlaces y notas.
            </PuntoGuia>
            <PuntoGuia
              icono="publicacion"
              tono="coral"
              titulo="Revisar tus aportes"
            >
              consulta la pestaña de publicaciones públicas que compartiste en
              el Mural CFT.
            </PuntoGuia>
          </ul>
          <button
            type="button"
            onClick={alCerrar}
            className="group mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-cft-naranja px-5 py-3 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-cft-coral hover:shadow-lg active:translate-y-0 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cft-naranja"
          >
            Entendido
            <svg
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m5 12 4 4L19 6"
              />
            </svg>
          </button>
        </div>
      </section>
    </div>
  )
}

export default ModalAyudaMiMural
