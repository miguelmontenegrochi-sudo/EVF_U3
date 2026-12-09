import PuntoGuia, { IconoGuia } from './PuntoGuia'
import FondoEmojis from './FondoEmojis'

function ModalAyudaMuralPrivado({ alCerrar }) {
  return (
    <div
      className="fixed inset-0 z-[60] flex items-end justify-center bg-black/40 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      role="presentation"
    >
      <section
        className="relative isolate max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-t-3xl border border-neutral-200 bg-white p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] shadow-xl sm:rounded-3xl sm:p-8"
        role="dialog"
        aria-modal="true"
        aria-labelledby="titulo-ayuda-mural-privado"
      >
        <FondoEmojis apartado="muralPrivado" />
        <div className="relative z-10">
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-sky-50 text-sky-600 ring-1 ring-sky-100">
              <IconoGuia nombre="privado" className="h-6 w-6" />
            </span>
            <h2
              id="titulo-ayuda-mural-privado"
              className="text-xl font-bold tracking-tight text-cft-carbon"
            >
              ¿Qué puedes hacer en este mural?
            </h2>
          </div>
          <ul className="mt-4 space-y-2.5">
            <PuntoGuia icono="reaccion" titulo="Participar">
              publica, comenta, reacciona y gestiona tus publicaciones y
              comentarios.
            </PuntoGuia>
            <PuntoGuia
              icono="materiales"
              tono="azul"
              titulo="Compartir materiales"
            >
              consulta y agrega archivos o enlaces en Temas; el dueño puede
              crear, organizar y configurar temas.
            </PuntoGuia>
            <PuntoGuia
              icono="invitacion"
              tono="verde"
              titulo="Invitar y gestionar"
            >
              revisa los miembros y comparte el código; el dueño puede quitar
              miembros y ocultar o mostrar el mural.
            </PuntoGuia>
            <PuntoGuia
              icono="acceso"
              tono="violeta"
              titulo="Administrar tu acceso"
            >
              si te uniste al mural, puedes salir cuando quieras.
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

export default ModalAyudaMuralPrivado
