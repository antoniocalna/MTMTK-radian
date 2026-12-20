import { MathFormula } from './MathFormula';

export function RadiansTheory() {
  return (
    <div className="space-y-6">
      {/* Concepto esencial y fórmula principal */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 rounded-2xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-900/80 p-6 shadow-sm transition-colors duration-300 flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <h3 className="font-display text-xl font-semibold text-[#1c1917] dark:text-[#f3f0ea]">
              ¿Qué es un radián?
            </h3>
            <p className="text-[15px] leading-relaxed text-stone-700 dark:text-slate-300">
              Un <strong className="font-semibold text-[#1c1917] dark:text-[#f3f0ea]">radián</strong> (<MathFormula tex="1\text{ rad}" />) es la medida del ángulo central de una circunferencia cuyo arco tiene exactamente la misma longitud que el radio (<MathFormula tex="s = r" />).
            </p>
            <p className="text-[15px] leading-relaxed text-stone-700 dark:text-slate-300">
              Como la longitud total de una circunferencia es <MathFormula tex="L = 2\pi r" />, el radio cabe exactamente <MathFormula tex="2\pi \approx 6{,}2832" /> veces a lo largo de una vuelta completa. Por eso el radián no depende del tamaño de la circunferencia: es una razón adimensional entre dos longitudes.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 pt-2 border-t border-stone-100 dark:border-slate-800/80 text-center">
            <div>
              <p className="text-xs text-stone-500 dark:text-slate-400">Ángulo recto</p>
              <div className="mt-1 font-medium text-[#1c2b8c] dark:text-[#93a8ff]">
                <MathFormula tex="\dfrac{\pi}{2}\text{ rad}" />
              </div>
            </div>
            <div>
              <p className="text-xs text-stone-500 dark:text-slate-400">Ángulo llano</p>
              <div className="mt-1 font-medium text-[#1c2b8c] dark:text-[#93a8ff]">
                <MathFormula tex="\pi\text{ rad}" />
              </div>
            </div>
            <div>
              <p className="text-xs text-stone-500 dark:text-slate-400">Vuelta completa</p>
              <div className="mt-1 font-medium text-[#1c2b8c] dark:text-[#93a8ff]">
                <MathFormula tex="2\pi\text{ rad}" />
              </div>
            </div>
          </div>
        </div>

        {/* Caja de relación fundamental */}
        <div className="lg:col-span-5 rounded-2xl border border-[#1c2b8c]/20 dark:border-[#7c93ff]/25 bg-[#1c2b8c]/[0.04] dark:bg-[#1c2b8c]/[0.16] p-6 shadow-sm transition-colors duration-300 flex flex-col justify-center gap-4">
          <p className="font-mono-math text-xs font-semibold text-[#1c2b8c] dark:text-[#93a8ff]">
            Relación fundamental arco · radio · ángulo
          </p>
          <div className="rounded-xl bg-white dark:bg-slate-900 border border-stone-200/80 dark:border-slate-800 px-4 py-3 text-center">
            <MathFormula tex="\theta = \dfrac{s}{r} \qquad \Longleftrightarrow \qquad s = r \cdot \theta" display />
          </div>
          <ul className="space-y-1.5 text-sm text-stone-700 dark:text-slate-300">
            <li>
              <MathFormula tex="\theta" />: ángulo central expresado <strong className="font-semibold">siempre en radianes</strong>.
            </li>
            <li>
              <MathFormula tex="s" />: longitud del arco comprendido por el ángulo.
            </li>
            <li>
              <MathFormula tex="r" />: radio de la circunferencia (misma unidad que <MathFormula tex="s" />).
            </li>
          </ul>
        </div>
      </div>

      {/* Ejemplos resueltos paso a paso */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <article className="rounded-2xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-900/80 p-5 sm:p-6 shadow-sm transition-colors duration-300">
          <p className="font-mono-math text-xs text-stone-500 dark:text-slate-400">
            Ejemplo resuelto 1 · Cálculo del ángulo
          </p>
          <h4 className="font-display text-lg font-semibold text-[#1c1917] dark:text-[#f3f0ea] mt-1">
            Hallar el ángulo a partir del arco y el radio
          </h4>
          <p className="text-sm text-stone-600 dark:text-slate-300 mt-2">
            En una circunferencia de radio <MathFormula tex="r = 6\text{ cm}" />, un ángulo central abarca un arco de longitud <MathFormula tex="s = 15\text{ cm}" />. ¿Cuánto mide el ángulo en radianes?
          </p>
          <ol className="mt-4 space-y-2.5 text-sm text-stone-700 dark:text-slate-300">
            <li className="flex gap-2.5">
              <span className="font-mono-math text-xs font-bold text-[#1c2b8c] dark:text-[#93a8ff] mt-0.5">1.</span>
              <span>Aplicamos la definición de radián <MathFormula tex="\theta = \dfrac{s}{r}" />.</span>
            </li>
            <li className="flex gap-2.5">
              <span className="font-mono-math text-xs font-bold text-[#1c2b8c] dark:text-[#93a8ff] mt-0.5">2.</span>
              <div>
                Sustituimos los datos y simplificamos la fracción:
                <div className="mt-1">
                  <MathFormula tex="\theta = \dfrac{15\text{ cm}}{6\text{ cm}} = \dfrac{5}{2} = 2{,}5\text{ rad}" display />
                </div>
              </div>
            </li>
          </ol>
        </article>

        <article className="rounded-2xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-900/80 p-5 sm:p-6 shadow-sm transition-colors duration-300">
          <p className="font-mono-math text-xs text-stone-500 dark:text-slate-400">
            Ejemplo resuelto 2 · Longitud del arco
          </p>
          <h4 className="font-display text-lg font-semibold text-[#1c1917] dark:text-[#f3f0ea] mt-1">
            Calcular un arco dado un ángulo en función de π
          </h4>
          <p className="text-sm text-stone-600 dark:text-slate-300 mt-2">
            Calcula la longitud del arco que determina un ángulo de <MathFormula tex="\theta = \dfrac{2\pi}{3}\text{ rad}" /> en una circunferencia de radio <MathFormula tex="r = 9\text{ cm}" />.
          </p>
          <ol className="mt-4 space-y-2.5 text-sm text-stone-700 dark:text-slate-300">
            <li className="flex gap-2.5">
              <span className="font-mono-math text-xs font-bold text-[#1c2b8c] dark:text-[#93a8ff] mt-0.5">1.</span>
              <span>Despejamos la longitud del arco: <MathFormula tex="s = r \cdot \theta" />.</span>
            </li>
            <li className="flex gap-2.5">
              <span className="font-mono-math text-xs font-bold text-[#1c2b8c] dark:text-[#93a8ff] mt-0.5">2.</span>
              <div>
                Multiplicamos y simplificamos (obteniendo el valor exacto y su aproximación decimal):
                <div className="mt-1">
                  <MathFormula tex="s = 9 \cdot \dfrac{2\pi}{3} = 6\pi\text{ cm} \approx 18{,}85\text{ cm}" display />
                </div>
              </div>
            </li>
          </ol>
        </article>
      </div>
    </div>
  );
}

export function ConversionTheory() {
  return (
    <div className="space-y-6">
      {/* Equivalencia clave y factores de conversión */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-6 rounded-2xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-900/80 p-6 shadow-sm transition-colors duration-300 flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <h3 className="font-display text-xl font-semibold text-[#1c1917] dark:text-[#f3f0ea]">
              La equivalencia clave
            </h3>
            <p className="text-[15px] leading-relaxed text-stone-700 dark:text-slate-300">
              Una vuelta completa mide <MathFormula tex="360^\circ" /> en el sistema sexagesimal y <MathFormula tex="2\pi\text{ rad}" /> en radianes. Dividiendo entre <MathFormula tex="2" />, obtenemos la relación directa más cómoda para realizar cualquier cambio de unidad:
            </p>
            <div className="rounded-xl bg-[#1c2b8c]/[0.05] dark:bg-[#1c2b8c]/[0.20] border border-[#1c2b8c]/15 dark:border-[#7c93ff]/20 py-3 px-4 text-center">
              <MathFormula tex="180^\circ = \pi\text{ rad}" display />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-stone-100 dark:border-slate-800/80 text-xs font-mono-math text-stone-600 dark:text-slate-400">
            <span>1 rad ≈ 57,2958° = 57° 17&apos; 45&quot;</span>
            <span>1° ≈ 0,0175 rad</span>
          </div>
        </div>

        {/* Dos factores de conversión */}
        <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="rounded-2xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-900/80 p-5 shadow-sm flex flex-col justify-between gap-3">
            <div>
              <p className="font-mono-math text-xs font-semibold text-[#1c2b8c] dark:text-[#93a8ff]">
                De grados a radianes
              </p>
              <p className="text-sm text-stone-600 dark:text-slate-300 mt-1.5">
                Multiplica por <MathFormula tex="\dfrac{\pi}{180^\circ}" /> y simplifica la fracción al máximo.
              </p>
            </div>
            <div className="rounded-xl bg-stone-50 dark:bg-slate-950/60 border border-stone-200/70 dark:border-slate-800 py-2.5 px-3 text-center">
              <MathFormula tex="\alpha_{\text{rad}} = \alpha^\circ \cdot \dfrac{\pi}{180^\circ}" display />
            </div>
          </div>

          <div className="rounded-2xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-900/80 p-5 shadow-sm flex flex-col justify-between gap-3">
            <div>
              <p className="font-mono-math text-xs font-semibold text-[#1c2b8c] dark:text-[#93a8ff]">
                De radianes a grados
              </p>
              <p className="text-sm text-stone-600 dark:text-slate-300 mt-1.5">
                Multiplica por <MathFormula tex="\dfrac{180^\circ}{\pi}" /> (si aparece <MathFormula tex="\pi" />, se cancela).
              </p>
            </div>
            <div className="rounded-xl bg-stone-50 dark:bg-slate-950/60 border border-stone-200/70 dark:border-slate-800 py-2.5 px-3 text-center">
              <MathFormula tex="\alpha^\circ = \alpha_{\text{rad}} \cdot \dfrac{180^\circ}{\pi}" display />
            </div>
          </div>
        </div>
      </div>

      {/* Ejemplos resueltos paso a paso */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <article className="rounded-2xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-900/80 p-5 shadow-sm transition-colors duration-300">
          <p className="font-mono-math text-xs text-stone-500 dark:text-slate-400">
            Ejemplo 1 · Grados → Radianes
          </p>
          <h4 className="font-display text-base font-semibold text-[#1c1917] dark:text-[#f3f0ea] mt-1">
            Expresar <MathFormula tex="150^\circ" /> en radianes
          </h4>
          <ol className="mt-3 space-y-2 text-sm text-stone-700 dark:text-slate-300">
            <li>1. Multiplicamos por el factor de conversión:</li>
            <li className="text-center">
              <MathFormula tex="150^\circ \cdot \dfrac{\pi}{180^\circ} = \dfrac{150\pi}{180}" display />
            </li>
            <li>2. Dividimos numerador y denominador entre <MathFormula tex="\text{mcd}(150, 180) = 30" />:</li>
            <li className="text-center font-medium text-[#1c2b8c] dark:text-[#93a8ff]">
              <MathFormula tex="\dfrac{150 \div 30}{180 \div 30}\pi = \dfrac{5\pi}{6}\text{ rad}" display />
            </li>
          </ol>
        </article>

        <article className="rounded-2xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-900/80 p-5 shadow-sm transition-colors duration-300">
          <p className="font-mono-math text-xs text-stone-500 dark:text-slate-400">
            Ejemplo 2 · Radianes (π) → Grados
          </p>
          <h4 className="font-display text-base font-semibold text-[#1c1917] dark:text-[#f3f0ea] mt-1">
            Convertir <MathFormula tex="\dfrac{4\pi}{3}\text{ rad}" /> a grados
          </h4>
          <ol className="mt-3 space-y-2 text-sm text-stone-700 dark:text-slate-300">
            <li>1. Multiplicamos por <MathFormula tex="\dfrac{180^\circ}{\pi}" /> y cancelamos <MathFormula tex="\pi" />:</li>
            <li className="text-center">
              <MathFormula tex="\dfrac{4\cancel{\pi}}{3} \cdot \dfrac{180^\circ}{\cancel{\pi}} = \dfrac{4 \cdot 180^\circ}{3}" display />
            </li>
            <li>2. Operamos <MathFormula tex="180^\circ \div 3 = 60^\circ" />:</li>
            <li className="text-center font-medium text-[#1c2b8c] dark:text-[#93a8ff]">
              <MathFormula tex="4 \cdot 60^\circ = 240^\circ" display />
            </li>
          </ol>
        </article>

        <article className="rounded-2xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-900/80 p-5 shadow-sm transition-colors duration-300">
          <p className="font-mono-math text-xs text-stone-500 dark:text-slate-400">
            Ejemplo 3 · Radianes decimales
          </p>
          <h4 className="font-display text-base font-semibold text-[#1c1917] dark:text-[#f3f0ea] mt-1">
            Pasar <MathFormula tex="2\text{ rad}" /> a grados
          </h4>
          <ol className="mt-3 space-y-2 text-sm text-stone-700 dark:text-slate-300">
            <li>1. Al no llevar <MathFormula tex="\pi" />, aplicamos el factor directamente:</li>
            <li className="text-center">
              <MathFormula tex="2 \cdot \dfrac{180^\circ}{\pi} = \dfrac{360^\circ}{\pi}" display />
            </li>
            <li>2. Aproximamos con <MathFormula tex="\pi \approx 3{,}1416" />:</li>
            <li className="text-center font-medium text-[#1c2b8c] dark:text-[#93a8ff]">
              <MathFormula tex="\approx 114{,}59^\circ = 114^\circ\ 35'\ 30''" display />
            </li>
          </ol>
        </article>
      </div>
    </div>
  );
}
