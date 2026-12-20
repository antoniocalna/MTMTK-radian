import { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { RadiansLab } from './components/RadiansLab';
import { ConversionLab } from './components/ConversionLab';
import { RadiansTheory, ConversionTheory } from './components/TheorySection';
import { ExerciseZone } from './components/ExerciseZone';

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return document.documentElement.classList.contains('dark');
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('lamatemateca-theme', isDark ? 'dark' : 'light');
    } catch {
      // Ignorar errores de almacenamiento en contextos restringidos
    }
  }, [isDark]);

  return (
    <div className="min-h-screen flex flex-col bg-[#faf7f2] text-[#1c1917] dark:bg-[#0e1117] dark:text-[#f3f0ea] transition-colors duration-300">
      <Header isDark={isDark} onToggleDark={() => setIsDark((prev) => !prev)} />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-14 sm:space-y-16">
        {/* Banner superior compacto con degradado del color temático RGB(28,43,140) */}
        <section
          aria-labelledby="activity-title"
          className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#1c2b8c] via-[#2538ad] to-[#111b5e] px-6 py-7 sm:px-10 sm:py-9 text-white shadow-sm"
        >
          <div className="relative z-10 max-w-3xl">
            <p className="font-mono-math text-xs sm:text-[13px] tracking-wide text-indigo-100/90">
              VOL. IV / TRIGONOMETRÍA · Actividad interactiva
            </p>
            <h1
              id="activity-title"
              className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold tracking-tight text-white mt-2 [text-wrap:balance]"
            >
              Los radianes y el cambio de unidades
            </h1>
            <p className="mt-2.5 text-sm sm:text-base text-indigo-100/90 leading-relaxed">
              Comprende la medida natural de los ángulos sobre la circunferencia y practica la conversión entre grados sexagesimales y radianes.
            </p>
          </div>

          {/* Motivo geométrico técnico muy sutil en el extremo derecho */}
          <svg
            viewBox="0 0 220 180"
            className="pointer-events-none hidden sm:block absolute -right-4 top-1/2 -translate-y-1/2 h-44 w-56 opacity-[0.14]"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="120" cy="90" r="68" stroke="white" strokeWidth="1.5" />
            <circle cx="120" cy="90" r="44" stroke="white" strokeWidth="1" strokeDasharray="3 3" />
            <line x1="120" y1="90" x2="188" y2="90" stroke="white" strokeWidth="1.8" />
            <line x1="120" y1="90" x2="156.7" y2="32.8" stroke="white" strokeWidth="1.8" />
            <path d="M 188 90 A 68 68 0 0 0 156.7 32.8" stroke="#fcd34d" strokeWidth="3.5" strokeLinecap="round" />
            <circle cx="120" cy="90" r="3" fill="white" />
          </svg>
        </section>

        {/* APARTADO 1: LOS RADIANES */}
        <section id="los-radianes" className="scroll-mt-24 space-y-7">
          <div className="space-y-1">
            <p className="font-mono-math text-xs font-semibold text-[#1c2b8c] dark:text-[#93a8ff]">
              01 · Definición y medida sobre la circunferencia
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1c1917] dark:text-[#f3f0ea] [text-wrap:balance]">
              Los radianes
            </h2>
          </div>

          <RadiansTheory />
          <RadiansLab />
          <ExerciseZone topic="radians" id="ejercicios-radianes" />
        </section>

        <hr className="border-stone-200 dark:border-slate-800" />

        {/* APARTADO 2: CAMBIO DE UNIDADES */}
        <section id="cambio-de-unidades" className="scroll-mt-24 space-y-7">
          <div className="space-y-1">
            <p className="font-mono-math text-xs font-semibold text-[#1c2b8c] dark:text-[#93a8ff]">
              02 · Factores de conversión y ángulos notables
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1c1917] dark:text-[#f3f0ea] [text-wrap:balance]">
              Cambio de unidades
            </h2>
          </div>

          <ConversionTheory />
          <ConversionLab />
          <ExerciseZone topic="conversion" id="ejercicios-unidades" />
        </section>
      </main>

      {/* Pie de página editorial con autoría y licencia Creative Commons CC BY-NC-SA */}
      <footer className="mt-16 border-t border-stone-200 dark:border-slate-800 bg-[#f4efe6]/70 dark:bg-slate-950/60 transition-colors duration-300">
        <div className="mx-auto flex max-w-6xl flex-col sm:flex-row items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 py-7 text-sm text-stone-600 dark:text-slate-400">
          <p className="text-center sm:text-left">
            <a
              href="https://lamatemateca.ai.studio/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#1c1917] dark:text-[#f3f0ea] hover:text-[#1c2b8c] dark:hover:text-[#93a8ff] transition-colors"
            >
              La matemateca
            </a>
            . Creada por <span className="font-medium text-[#1c1917] dark:text-[#f3f0ea]">Antonio Calzadilla</span>.
          </p>

          <a
            href="https://creativecommons.org/licenses/by-nc-sa/4.0/deed.es"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs font-medium text-stone-600 dark:text-slate-400 hover:text-[#1c2b8c] dark:hover:text-[#93a8ff] transition-colors"
            aria-label="Licencia Creative Commons Reconocimiento-NoComercial-CompartirIgual 4.0 Internacional"
          >
            <svg
              viewBox="0 0 88 22"
              className="h-5 w-auto shrink-0"
              fill="none"
              aria-hidden="true"
            >
              <rect
                x="0.75"
                y="0.75"
                width="86.5"
                height="20.5"
                rx="4"
                className="stroke-current opacity-60"
                strokeWidth="1.2"
              />
              <text
                x="44"
                y="14.5"
                textAnchor="middle"
                className="fill-current font-mono-math text-[10px] font-bold"
              >
                CC BY-NC-SA
              </text>
            </svg>
            <span>Licencia Creative Commons BY-NC-SA 4.0</span>
          </a>
        </div>
      </footer>
    </div>
  );
}
