const FONDOS = {
  bienvenida: {
    halo: 'bg-cft-durazno/35',
    emojis: [
      { simbolo: '📚', posicion: 'top-7 right-7', demora: 0, duracion: 7 },
      { simbolo: '💬', posicion: 'top-28 right-3', demora: 1.2, duracion: 6 },
      { simbolo: '✨', posicion: 'bottom-24 left-7', demora: 0.6, duracion: 8 },
      { simbolo: '🎓', posicion: 'right-16 bottom-6', demora: 1.8, duracion: 7 },
    ],
  },
  miMural: {
    halo: 'bg-violet-100/80',
    emojis: [
      { simbolo: '🧩', posicion: 'top-7 right-7', demora: 0.3, duracion: 8 },
      { simbolo: '🗂️', posicion: 'top-28 right-3', demora: 1.6, duracion: 7 },
      { simbolo: '🔗', posicion: 'bottom-24 left-7', demora: 0.8, duracion: 6 },
      { simbolo: '📝', posicion: 'right-16 bottom-6', demora: 2, duracion: 8 },
    ],
  },
  muralPrivado: {
    halo: 'bg-sky-100/80',
    emojis: [
      { simbolo: '🔐', posicion: 'top-7 right-7', demora: 0.5, duracion: 7 },
      { simbolo: '💭', posicion: 'top-28 right-3', demora: 1.8, duracion: 8 },
      { simbolo: '📎', posicion: 'bottom-24 left-7', demora: 0.2, duracion: 6 },
      { simbolo: '🤝', posicion: 'right-16 bottom-6', demora: 1.3, duracion: 7 },
    ],
  },
}

function FondoEmojis({ apartado }) {
  const fondo = FONDOS[apartado]
  if (!fondo) return null

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      <span
        className={`absolute -top-16 -right-12 h-48 w-48 rounded-full blur-3xl ${fondo.halo}`}
      />
      {fondo.emojis.map(({ simbolo, posicion, demora, duracion }) => (
        <span
          key={simbolo}
          className={`absolute select-none text-2xl opacity-20 sm:text-3xl motion-safe:animate-flotar ${posicion}`}
          style={{
            animationDelay: `${demora}s`,
            animationDuration: `${duracion}s`,
          }}
        >
          {simbolo}
        </span>
      ))}
    </div>
  )
}

export default FondoEmojis
