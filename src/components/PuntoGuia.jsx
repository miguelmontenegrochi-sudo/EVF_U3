const ICONOS = {
  comunidad: (
    <>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z"
      />
    </>
  ),
  conversacion: (
    <>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M7.5 8.25h9m-9 3h6m-9 8.25 2.25-3.75H18A2.25 2.25 0 0 0 20.25 13.5v-7.5A2.25 2.25 0 0 0 18 3.75H6A2.25 2.25 0 0 0 3.75 6v13.5Z"
      />
    </>
  ),
  recursos: (
    <>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25"
      />
    </>
  ),
  mural: (
    <>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3.75 4.5h16.5v15H3.75zM3.75 9.75h16.5M3.75 15h16.5M9 4.5v5.25M15 9.75V15M8.25 15v4.5M14.25 15v4.5"
      />
    </>
  ),
  crear: (
    <>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 4.5v15m7.5-7.5h-15"
      />
    </>
  ),
  organizar: (
    <>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3.75 6h16.5M3.75 12h16.5M3.75 18h16.5M8.25 6v.008M8.25 12v.008M8.25 18v.008"
      />
    </>
  ),
  publicacion: (
    <>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z"
      />
    </>
  ),
  reaccion: (
    <>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M21 8.25c0 4.556-9 10.5-9 10.5S3 12.806 3 8.25a4.5 4.5 0 0 1 8.25-2.475A4.5 4.5 0 0 1 21 8.25Z"
      />
    </>
  ),
  materiales: (
    <>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M2.25 12.75V6.375A2.625 2.625 0 0 1 4.875 3.75h4.19c.597 0 1.17.237 1.592.659l1.284 1.283c.422.422.995.658 1.591.658h5.593a2.625 2.625 0 0 1 2.625 2.625v8.4a2.625 2.625 0 0 1-2.625 2.625H4.875a2.625 2.625 0 0 1-2.625-2.625v-2.625Z"
      />
    </>
  ),
  invitacion: (
    <>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M13.19 8.688a4.5 4.5 0 0 1 1.242 7.244l-4.5 4.5a4.5 4.5 0 0 1-6.364-6.364l1.757-1.757m13.35-.622 1.757-1.757a4.5 4.5 0 0 0-6.364-6.364l-4.5 4.5a4.5 4.5 0 0 0 1.242 7.244"
      />
    </>
  ),
  acceso: (
    <>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15m3 0 3-3m0 0-3-3m3 3H9"
      />
    </>
  ),
  privado: (
    <>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M16.5 10.5V6.75a4.5 4.5 0 0 0-9 0v3.75m-1.5 0h12a1.5 1.5 0 0 1 1.5 1.5v7.5a1.5 1.5 0 0 1-1.5 1.5h-12a1.5 1.5 0 0 1-1.5-1.5V12a1.5 1.5 0 0 1 1.5-1.5Zm4.5 4.125a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z"
      />
    </>
  ),
}

const TONOS = {
  naranja: 'bg-cft-durazno/30 text-cft-naranja ring-cft-durazno/50',
  azul: 'bg-sky-50 text-sky-600 ring-sky-100',
  verde: 'bg-emerald-50 text-emerald-600 ring-emerald-100',
  violeta: 'bg-violet-50 text-violet-600 ring-violet-100',
  coral: 'bg-rose-50 text-rose-600 ring-rose-100',
}

export function IconoGuia({ nombre, className = 'h-5 w-5' }) {
  return (
    <svg
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.8}
      stroke="currentColor"
      aria-hidden="true"
    >
      {ICONOS[nombre]}
    </svg>
  )
}

function PuntoGuia({ icono, tono = 'naranja', titulo, children }) {
  return (
    <li className="group flex items-start gap-3 rounded-2xl border border-neutral-100 bg-neutral-50/80 p-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-cft-durazno/70 hover:bg-white hover:shadow-sm">
      <span
        className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ring-1 transition-transform duration-200 group-hover:rotate-[-4deg] group-hover:scale-110 ${TONOS[tono]}`}
      >
        <IconoGuia nombre={icono} />
      </span>
      <p className="pt-0.5 text-sm leading-relaxed text-neutral-600">
        <strong className="text-cft-carbon">{titulo}:</strong> {children}
      </p>
    </li>
  )
}

export default PuntoGuia
