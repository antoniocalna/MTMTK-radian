interface HeaderProps {
  isDark: boolean;
  onToggleDark: () => void;
}

export function Header({ isDark, onToggleDark }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-stone-200/80 dark:border-slate-800/80 bg-[#faf7f2]/88 dark:bg-[#0e1117]/88 backdrop-blur-sm transition-colors duration-300">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zona izquierda: emblema libro abierto + marca LA MATEMATECA clicable */}
        <a
          href="https://lamatemateca.ai.studio/"
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center gap-2.5 whitespace-nowrap shrink-0 text-[#1c1917] dark:text-[#f3f0ea] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1c2b8c] dark:focus-visible:ring-[#8da2fb] rounded-lg py-1"
          aria-label="Ir a La matemateca"
        >
          <svg
            viewBox="0 0 36 28"
            className="h-7 w-9 shrink-0 transition-transform duration-200 group-hover:scale-105"
            fill="none"
            aria-hidden="true"
          >
            {/* Cubierta posterior */}
            <path
              d="M3 6.5C3 5.4 3.9 4.5 5 4.5H13.5C15.7 4.5 17.5 6 18 8C18.5 6 20.3 4.5 22.5 4.5H31C32.1 4.5 33 5.4 33 6.5V22.5C33 23.6 32.1 24.5 31 24.5H21.8C20.1 24.5 18.6 25.2 18 26.2C17.4 25.2 15.9 24.5 14.2 24.5H5C3.9 24.5 3 23.6 3 22.5V6.5Z"
              className="fill-[#1c2b8c]/10 stroke-[#1c2b8c] dark:fill-[#8da2fb]/15 dark:stroke-[#8da2fb]"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            {/* Lomo central */}
            <path
              d="M18 8V25.5"
              className="stroke-[#1c2b8c] dark:stroke-[#8da2fb]"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            {/* Líneas sutiles de página izquierda */}
            <path
              d="M7.5 10.5H14M7.5 14.5H14M7.5 18.5H12.5"
              className="stroke-[#1c2b8c]/65 dark:stroke-[#8da2fb]/75"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            {/* Símbolo pi en página derecha */}
            <path
              d="M22 11H29M24 11V18.5M27.3 11V17.4C27.3 18.1 27.8 18.5 28.5 18.5"
              className="stroke-[#1c2b8c] dark:stroke-[#8da2fb]"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="font-brand font-black uppercase tracking-tight text-lg sm:text-xl leading-none">
            LA MATEMATECA
          </span>
        </a>

        {/* Zona central: enlaces de navegación limpios */}
        <nav
          aria-label="Secciones de la actividad"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-stone-600 dark:text-slate-300"
        >
          <a
            href="#los-radianes"
            className="whitespace-nowrap shrink-0 hover:text-[#1c2b8c] dark:hover:text-[#93a8ff] transition-colors py-1"
          >
            Los radianes
          </a>
          <a
            href="#laboratorio-radianes"
            className="whitespace-nowrap shrink-0 hover:text-[#1c2b8c] dark:hover:text-[#93a8ff] transition-colors py-1"
          >
            Laboratorio
          </a>
          <a
            href="#cambio-de-unidades"
            className="whitespace-nowrap shrink-0 hover:text-[#1c2b8c] dark:hover:text-[#93a8ff] transition-colors py-1"
          >
            Cambio de unidades
          </a>
          <a
            href="#ejercicios-unidades"
            className="whitespace-nowrap shrink-0 hover:text-[#1c2b8c] dark:hover:text-[#93a8ff] transition-colors py-1"
          >
            Ejercicios
          </a>
        </nav>

        {/* Zona derecha: lámpara de biblioteca verde/latón para alternar modo oscuro */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onToggleDark}
            aria-pressed={isDark}
            aria-label={isDark ? 'Encender la lámpara para modo claro' : 'Apagar la lámpara para modo oscuro'}
            title={isDark ? 'Encender lámpara (modo claro)' : 'Apagar lámpara (modo oscuro)'}
            className="group relative flex h-11 w-11 items-center justify-center rounded-xl border border-stone-200/90 dark:border-slate-700/80 bg-white/80 dark:bg-slate-900/80 shadow-xs hover:border-amber-500/60 dark:hover:border-emerald-500/50 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1c2b8c] dark:focus-visible:ring-[#8da2fb]"
          >
            <svg
              viewBox="0 0 40 40"
              className="h-8 w-8 overflow-visible"
              fill="none"
              aria-hidden="true"
            >
              {/* Halo de luz cálida cuando la lámpara está encendida (modo claro) */}
              {!isDark && (
                <path
                  d="M11 17L7 32H33L29 17H11Z"
                  fill="url(#lampGlow)"
                  className="transition-opacity duration-300"
                />
              )}
              <defs>
                <linearGradient id="lampGlow" x1="20" y1="16" x2="20" y2="33" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.42" />
                  <stop offset="100%" stopColor="#fef3c7" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="brassStem" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#b08938" />
                  <stop offset="50%" stopColor="#e2c16b" />
                  <stop offset="100%" stopColor="#997227" />
                </linearGradient>
              </defs>

              {/* Base y brazo de latón */}
              <path
                d="M13 33.5C13 32.1 16.1 31 20 31C23.9 31 27 32.1 27 33.5V34.5H13V33.5Z"
                fill="url(#brassStem)"
              />
              <rect x="18.6" y="17.5" width="2.8" height="14" rx="1" fill="url(#brassStem)" />
              <circle cx="20" cy="17.5" r="2" fill="#d4af37" />

              {/* Cadenita de encendido */}
              <path
                d="M24.2 17.5V23.2"
                stroke="#c79d3d"
                strokeWidth="1.2"
                strokeLinecap="round"
                className="transition-transform duration-200 group-active:translate-y-0.5"
              />
              <circle
                cx="24.2"
                cy="24.2"
                r="1.35"
                fill="#e2c16b"
                className="transition-transform duration-200 group-active:translate-y-0.5"
              />

              {/* Bombilla interior */}
              <circle
                cx="20"
                cy="16.5"
                r="2.4"
                fill={isDark ? '#475569' : '#fef08a'}
                className="transition-colors duration-300"
              />

              {/* Pantalla de cristal verde clásico de biblioteca */}
              <path
                d="M9.5 16.2C10.4 10.6 14.5 7.5 20 7.5C25.5 7.5 29.6 10.6 30.5 16.2C30.6 17.1 29.9 17.8 29 17.8H11C10.1 17.8 9.4 17.1 9.5 16.2Z"
                fill={isDark ? '#14532d' : '#15803d'}
                stroke={isDark ? '#22c55e' : '#0f5c2d'}
                strokeWidth="1.2"
                className="transition-colors duration-300"
              />
              {/* Reflejo sutil sobre el cristal verde */}
              <path
                d="M13 13.8C13.9 11.2 16.1 9.8 19.2 9.6"
                stroke={isDark ? '#4ade80' : '#bbf7d0'}
                strokeOpacity={isDark ? '0.4' : '0.75'}
                strokeWidth="1.4"
                strokeLinecap="round"
              />
              {/* Remate superior de latón */}
              <rect x="18" y="5.7" width="4" height="2" rx="1" fill="url(#brassStem)" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
