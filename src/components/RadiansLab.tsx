import { useCallback, useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { MathFormula } from './MathFormula';
import { formatEsFixed, formatEsNumber, radiansToNotablePiTex } from '../utils/mathUtils';

interface PresetAngle {
  labelTex: string;
  rad: number;
  ariaLabel: string;
}

const NOTABLE_RADIANS: PresetAngle[] = [
  { labelTex: '1\\text{ rad}', rad: 1, ariaLabel: '1 radián' },
  { labelTex: '\\dfrac{\\pi}{6}', rad: Math.PI / 6, ariaLabel: 'pi sextos radianes' },
  { labelTex: '\\dfrac{\\pi}{4}', rad: Math.PI / 4, ariaLabel: 'pi cuartos radianes' },
  { labelTex: '\\dfrac{\\pi}{3}', rad: Math.PI / 3, ariaLabel: 'pi tercios radianes' },
  { labelTex: '\\dfrac{\\pi}{2}', rad: Math.PI / 2, ariaLabel: 'pi medios radianes' },
  { labelTex: '\\pi', rad: Math.PI, ariaLabel: 'pi radianes' },
  { labelTex: '\\dfrac{3\\pi}{2}', rad: (3 * Math.PI) / 2, ariaLabel: 'tres pi medios radianes' },
  { labelTex: '2\\pi', rad: 2 * Math.PI, ariaLabel: 'dos pi radianes' },
];

const TWO_PI = 2 * Math.PI;

export function RadiansLab() {
  const [angleRad, setAngleRad] = useState<number>(1);
  const [radiusCm, setRadiusCm] = useState<number>(5);
  const [showRadianMarks, setShowRadianMarks] = useState<boolean>(true);
  const [isAnimating, setIsAnimating] = useState<boolean>(false);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const isDraggingRef = useRef<boolean>(false);

  // Smooth animation demonstrating sweeping from 0 to 2π
  useEffect(() => {
    if (!isAnimating) return;
    let frameId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = (now - lastTime) / 1000;
      lastTime = now;
      setAngleRad((prev) => {
        const next = prev + dt * 0.95;
        if (next >= TWO_PI) {
          setIsAnimating(false);
          return TWO_PI;
        }
        return next;
      });
      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isAnimating]);

  // SVG Geometry constants
  const cx = 190;
  const cy = 165;
  // Visual circle radius scales gently between 72 and 118 px as radiusCm goes from 1 to 10
  const svgR = 72 + ((radiusCm - 1) / 9) * 46;

  const updateAngleFromPointer = useCallback((clientX: number, clientY: number) => {
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const scaleX = 380 / rect.width;
    const scaleY = 395 / rect.height;
    const x = (clientX - rect.left) * scaleX - cx;
    const y = cy - (clientY - rect.top) * scaleY;
    let theta = Math.atan2(y, x);
    if (theta < 0) theta += TWO_PI;

    // Gentle magnetic snap to 1 rad and notable pi fractions
    const snapTargets = [0, Math.PI / 6, Math.PI / 4, 1, Math.PI / 3, Math.PI / 2, (2 * Math.PI) / 3, (3 * Math.PI) / 4, Math.PI, (3 * Math.PI) / 2, TWO_PI];
    for (const target of snapTargets) {
      if (Math.abs(theta - target) < 0.045) {
        theta = target;
        break;
      }
    }
    setAngleRad(Math.max(0, Math.min(TWO_PI, theta)));
  }, []);

  const handlePointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    setIsAnimating(false);
    isDraggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updateAngleFromPointer(e.clientX, e.clientY);
  };

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!isDraggingRef.current) return;
    updateAngleFromPointer(e.clientX, e.clientY);
  };

  const handlePointerUp = (e: React.PointerEvent<SVGSVGElement>) => {
    if (isDraggingRef.current) {
      isDraggingRef.current = false;
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch {
        // Ignore if pointer already released
      }
    }
  };

  const handleReset = () => {
    setIsAnimating(false);
    setAngleRad(1);
    setRadiusCm(5);
    setShowRadianMarks(true);
  };

  const handleToggleAnimation = () => {
    if (isAnimating) {
      setIsAnimating(false);
    } else {
      if (angleRad >= TWO_PI - 0.05) {
        setAngleRad(0);
      }
      setIsAnimating(true);
    }
  };

  // Calculated mathematical quantities
  const arcLengthCm = radiusCm * angleRad;
  const degrees = (angleRad * 180) / Math.PI;
  const turns = angleRad / TWO_PI;
  const notableTex = radiansToNotablePiTex(angleRad, 0.015);

  // Endpoint of terminal ray
  const endX = cx + svgR * Math.cos(angleRad);
  const endY = cy - svgR * Math.sin(angleRad);

  // Build SVG arc path for main circumference arc (counterclockwise)
  const buildArcPath = (r: number, startRad: number, sweepRad: number) => {
    if (sweepRad <= 0.001) return '';
    if (sweepRad >= TWO_PI - 0.001) {
      return `M ${cx + r} ${cy} A ${r} ${r} 0 1 0 ${cx - r} ${cy} A ${r} ${r} 0 1 0 ${cx + r} ${cy}`;
    }
    const sx = cx + r * Math.cos(startRad);
    const sy = cy - r * Math.sin(startRad);
    const ex = cx + r * Math.cos(startRad + sweepRad);
    const ey = cy - r * Math.sin(startRad + sweepRad);
    const largeArc = sweepRad > Math.PI ? 1 : 0;
    return `M ${sx} ${sy} A ${r} ${r} 0 ${largeArc} 0 ${ex} ${ey}`;
  };

  // Build filled sector path
  const buildSectorPath = (r: number, sweepRad: number) => {
    if (sweepRad <= 0.001) return '';
    if (sweepRad >= TWO_PI - 0.001) {
      return `M ${cx + r} ${cy} A ${r} ${r} 0 1 0 ${cx - r} ${cy} A ${r} ${r} 0 1 0 ${cx + r} ${cy} Z`;
    }
    const ex = cx + r * Math.cos(sweepRad);
    const ey = cy - r * Math.sin(sweepRad);
    const largeArc = sweepRad > Math.PI ? 1 : 0;
    return `M ${cx} ${cy} L ${cx + r} ${cy} A ${r} ${r} 0 ${largeArc} 0 ${ex} ${ey} Z`;
  };

  // Angle label position (bisector)
  const labelAngle = angleRad >= TWO_PI - 0.05 ? Math.PI / 4 : angleRad / 2;
  const angleLabelR = Math.min(44, svgR * 0.45);
  const angleLabelX = cx + angleLabelR * Math.cos(labelAngle);
  const angleLabelY = cy - angleLabelR * Math.sin(labelAngle);

  // Unrolled arc ruler bar (bottom of SVG): represents 0 to 2π units of radius r
  const rulerLeft = 36;
  const rulerWidth = 308;
  const rulerY = 338;
  const filledRulerWidth = (angleRad / TWO_PI) * rulerWidth;
  const oneRadWidth = (1 / TWO_PI) * rulerWidth;

  const integerRadTicks = [1, 2, 3, 4, 5, 6];

  return (
    <div
      id="laboratorio-radianes"
      className="rounded-2xl border border-[#1c2b8c]/15 dark:border-[#7c93ff]/20 bg-[#1c2b8c]/[0.035] dark:bg-[#1c2b8c]/[0.14] p-5 sm:p-8 shadow-sm transition-colors duration-300"
    >
      <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <p className="font-mono-math text-xs font-medium text-[#1c2b8c] dark:text-[#93a8ff]">
            Laboratorio interactivo · Definición geométrica
          </p>
          <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#1c1917] dark:text-[#f3f0ea] mt-0.5">
            ¿Cuántos radios caben en un arco?
          </h3>
        </div>
        <p className="text-xs text-stone-500 dark:text-slate-400">
          Arrastra el punto sobre la circunferencia o usa los deslizadores
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Columna izquierda (7 cols): SVG interactivo + 3 cajitas resumen */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          <div className="rounded-xl border border-stone-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-6 shadow-xs transition-colors duration-300">
            <svg
              ref={svgRef}
              viewBox="0 0 380 395"
              className="mx-auto w-full max-w-[440px] select-none touch-none cursor-grab active:cursor-grabbing"
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              role="img"
              aria-label={`Circunferencia interactiva con ángulo de ${formatEsFixed(angleRad, 2)} radianes y radio ${formatEsNumber(radiusCm, 1)} centímetros`}
            >
              {/* Ejes de referencia sutiles */}
              <line
                x1={cx - 134}
                y1={cy}
                x2={cx + 134}
                y2={cy}
                className="stroke-stone-200 dark:stroke-slate-800"
                strokeWidth="1"
              />
              <line
                x1={cx}
                y1={cy - 134}
                x2={cx}
                y2={cy + 134}
                className="stroke-stone-200 dark:stroke-slate-800"
                strokeWidth="1"
              />

              {/* Sector sombreado */}
              {angleRad > 0.005 && (
                <path
                  d={buildSectorPath(svgR, angleRad)}
                  className="fill-[#1c2b8c]/10 dark:fill-[#8da2fb]/16"
                />
              )}

              {/* Circunferencia base */}
              <circle
                cx={cx}
                cy={cy}
                r={svgR}
                fill="none"
                className="stroke-stone-300 dark:stroke-slate-700"
                strokeWidth="1.75"
              />

              {/* Marcas de 1, 2, 3, π, 4, 5, 6 radianes sobre la circunferencia */}
              {showRadianMarks && (
                <g>
                  {integerRadTicks.map((k) => {
                    const mx = cx + svgR * Math.cos(k);
                    const my = cy - svgR * Math.sin(k);
                    const lx = cx + (svgR + 16) * Math.cos(k);
                    const ly = cy - (svgR + 16) * Math.sin(k);
                    const reached = angleRad >= k - 0.01;
                    return (
                      <g key={k}>
                        <line
                          x1={cx + (svgR - 4) * Math.cos(k)}
                          y1={cy - (svgR - 4) * Math.sin(k)}
                          x2={cx + (svgR + 4) * Math.cos(k)}
                          y2={cy - (svgR + 4) * Math.sin(k)}
                          className={
                            reached
                              ? 'stroke-[#1c2b8c] dark:stroke-[#93a8ff]'
                              : 'stroke-stone-400 dark:stroke-slate-600'
                          }
                          strokeWidth="1.6"
                        />
                        <text
                          x={lx}
                          y={ly + 3.5}
                          textAnchor="middle"
                          className={`font-mono-math text-[10px] ${
                            reached
                              ? 'fill-[#1c2b8c] dark:fill-[#93a8ff] font-semibold'
                              : 'fill-stone-400 dark:fill-slate-500'
                          }`}
                        >
                          {k}
                        </text>
                        {/* Punto sutil */}
                        <circle
                          cx={mx}
                          cy={my}
                          r="2"
                          className={
                            reached
                              ? 'fill-[#1c2b8c] dark:fill-[#93a8ff]'
                              : 'fill-stone-400 dark:fill-slate-600'
                          }
                        />
                      </g>
                    );
                  })}

                  {/* Marca especial de π (180°) */}
                  <line
                    x1={cx - svgR - 6}
                    y1={cy}
                    x2={cx - svgR + 6}
                    y2={cy}
                    className="stroke-amber-600 dark:stroke-amber-400"
                    strokeWidth="2"
                  />
                  <text
                    x={cx - svgR - 15}
                    y={cy + 4}
                    textAnchor="middle"
                    className="font-mono-math text-[11px] font-semibold fill-amber-700 dark:fill-amber-400"
                  >
                    π
                  </text>
                </g>
              )}

              {/* Arco interior pequeño que marca el ángulo θ */}
              {angleRad > 0.04 && (
                <path
                  d={buildArcPath(Math.min(28, svgR * 0.32), 0, angleRad)}
                  fill="none"
                  className="stroke-[#1c2b8c] dark:stroke-[#93a8ff]"
                  strokeWidth="2"
                />
              )}

              {/* Arco principal s sobre la circunferencia */}
              {angleRad > 0.005 && (
                <path
                  d={buildArcPath(svgR, 0, angleRad)}
                  fill="none"
                  className="stroke-amber-600 dark:stroke-amber-400"
                  strokeWidth="4.2"
                  strokeLinecap="round"
                />
              )}

              {/* Radio inicial r (eje horizontal positivo) */}
              <line
                x1={cx}
                y1={cy}
                x2={cx + svgR}
                y2={cy}
                className="stroke-[#1c2b8c] dark:stroke-[#93a8ff]"
                strokeWidth="3"
                strokeLinecap="round"
              />

              {/* Radio terminal */}
              <line
                x1={cx}
                y1={cy}
                x2={endX}
                y2={endY}
                className="stroke-[#1c2b8c] dark:stroke-[#93a8ff]"
                strokeWidth="2.5"
                strokeLinecap="round"
              />

              {/* Etiqueta del radio r */}
              <text
                x={cx + svgR * 0.52}
                y={cy + 15}
                textAnchor="middle"
                className="font-mono-math text-[11px] font-semibold fill-[#1c2b8c] dark:fill-[#93a8ff]"
              >
                r = {formatEsNumber(radiusCm, 1)} cm
              </text>

              {/* Etiqueta de ángulo θ */}
              {angleRad > 0.25 && (
                <text
                  x={angleLabelX}
                  y={angleLabelY + 4}
                  textAnchor="middle"
                  className="font-mono-math text-[11px] font-semibold fill-[#1c2b8c] dark:fill-[#93a8ff]"
                >
                  θ
                </text>
              )}

              {/* Centro O */}
              <circle cx={cx} cy={cy} r="3.8" className="fill-[#1c2b8c] dark:fill-[#93a8ff]" />

              {/* Punto de inicio (r, 0) */}
              <circle
                cx={cx + svgR}
                cy={cy}
                r="3.5"
                className="fill-white dark:fill-slate-900 stroke-[#1c2b8c] dark:stroke-[#93a8ff]"
                strokeWidth="2"
              />

              {/* Manejador arrastrable en el extremo del arco */}
              <circle
                cx={endX}
                cy={endY}
                r="10"
                className="fill-amber-500/20 dark:fill-amber-400/25"
              />
              <circle
                cx={endX}
                cy={endY}
                r="6"
                className="fill-amber-600 dark:fill-amber-400 stroke-white dark:stroke-slate-900"
                strokeWidth="2.2"
              />

              {/* Regla inferior: arco desenrollado comparado con longitudes de radio r */}
              <g>
                <text
                  x={rulerLeft}
                  y={rulerY - 12}
                  className="text-[11px] font-medium fill-stone-600 dark:fill-slate-400"
                >
                  Arco desenrollado s medido en radios (r)
                </text>
                <text
                  x={rulerLeft + rulerWidth}
                  y={rulerY - 12}
                  textAnchor="end"
                  className="font-mono-math text-[11px] font-semibold fill-amber-700 dark:fill-amber-400"
                >
                  s = {formatEsFixed(angleRad, 2)} · r
                </text>

                {/* Barra fondo */}
                <rect
                  x={rulerLeft}
                  y={rulerY}
                  width={rulerWidth}
                  height={12}
                  rx={6}
                  className="fill-stone-100 dark:fill-slate-800 stroke-stone-200 dark:stroke-slate-700"
                  strokeWidth="1"
                />

                {/* Barra progreso del arco s */}
                <rect
                  x={rulerLeft}
                  y={rulerY}
                  width={Math.max(0, filledRulerWidth)}
                  height={12}
                  rx={6}
                  className="fill-amber-500 dark:fill-amber-400"
                />

                {/* Divisiones exactas cada 1 radio (1 rad, 2 rad, ..., 6 rad) */}
                {integerRadTicks.map((k) => {
                  const tx = rulerLeft + k * oneRadWidth;
                  return (
                    <g key={`ruler-${k}`}>
                      <line
                        x1={tx}
                        y1={rulerY - 2}
                        x2={tx}
                        y2={rulerY + 15}
                        className="stroke-stone-400 dark:stroke-slate-500"
                        strokeWidth="1.2"
                      />
                      <text
                        x={tx}
                        y={rulerY + 28}
                        textAnchor="middle"
                        className="font-mono-math text-[10px] fill-stone-500 dark:fill-slate-400"
                      >
                        {k}r
                      </text>
                    </g>
                  );
                })}

                {/* Marca de π y 2π en la regla */}
                <line
                  x1={rulerLeft + rulerWidth / 2}
                  y1={rulerY - 4}
                  x2={rulerLeft + rulerWidth / 2}
                  y2={rulerY + 16}
                  className="stroke-[#1c2b8c] dark:stroke-[#93a8ff]"
                  strokeWidth="1.6"
                  strokeDasharray="2 2"
                />
                <text
                  x={rulerLeft + rulerWidth / 2}
                  y={rulerY + 42}
                  textAnchor="middle"
                  className="font-mono-math text-[10px] font-semibold fill-[#1c2b8c] dark:fill-[#93a8ff]"
                >
                  πr
                </text>
                <text
                  x={rulerLeft + rulerWidth}
                  y={rulerY + 42}
                  textAnchor="end"
                  className="font-mono-math text-[10px] font-semibold fill-[#1c2b8c] dark:fill-[#93a8ff]"
                >
                  2πr
                </text>
              </g>
            </svg>
          </div>

          {/* 3 cajitas resumen en tiempo real (.font-mono-math) */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="rounded-xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3.5 shadow-xs">
              <p className="text-xs text-stone-500 dark:text-slate-400">Ángulo en radianes</p>
              <p className="font-mono-math text-lg font-bold text-[#1c2b8c] dark:text-[#93a8ff] mt-1">
                {formatEsFixed(angleRad, 2)} rad
              </p>
              <div className="mt-0.5 text-xs text-stone-500 dark:text-slate-400 min-h-[1.25rem]">
                {notableTex ? (
                  <span>
                    Exacto: <MathFormula tex={`${notableTex}\\text{ rad}`} />
                  </span>
                ) : (
                  <span className="font-mono-math">
                    ≈ {formatEsFixed(angleRad / Math.PI, 2)}π rad
                  </span>
                )}
              </div>
            </div>

            <div className="rounded-xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3.5 shadow-xs">
              <p className="text-xs text-stone-500 dark:text-slate-400">Longitud del arco (s)</p>
              <p className="font-mono-math text-lg font-bold text-amber-700 dark:text-amber-400 mt-1">
                {formatEsFixed(arcLengthCm, 2)} cm
              </p>
              <p className="font-mono-math text-xs text-stone-500 dark:text-slate-400 mt-0.5">
                s / r = {formatEsFixed(angleRad, 2)}
              </p>
            </div>

            <div className="rounded-xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3.5 shadow-xs">
              <p className="text-xs text-stone-500 dark:text-slate-400">Equivalencia</p>
              <p className="font-mono-math text-lg font-bold text-[#1c1917] dark:text-[#f3f0ea] mt-1">
                {formatEsFixed(degrees, 1)}°
              </p>
              <p className="font-mono-math text-xs text-stone-500 dark:text-slate-400 mt-0.5">
                {formatEsFixed(turns * 100, 1)}% de vuelta
              </p>
            </div>
          </div>
        </div>

        {/* Columna derecha (5 cols): Panel de controles */}
        <div className="lg:col-span-5 rounded-xl border border-[#1c2b8c]/15 dark:border-[#7c93ff]/20 bg-[#1c2b8c]/[0.05] dark:bg-[#1c2b8c]/[0.20] p-5 flex flex-col gap-5 transition-colors duration-300">
          {/* Fórmula en tiempo real */}
          <div className="rounded-lg bg-white/85 dark:bg-slate-900/85 border border-stone-200/80 dark:border-slate-800 px-4 py-3 text-center">
            <MathFormula
              tex={`\\theta = \\dfrac{s}{r} = \\dfrac{${formatEsFixed(arcLengthCm, 2)}\\text{ cm}}{${formatEsNumber(radiusCm, 1)}\\text{ cm}} = ${formatEsFixed(angleRad, 2)}\\text{ rad}`}
              display
            />
          </div>

          {/* Deslizador de ángulo */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <label htmlFor="rad-angle-slider" className="font-medium text-[#1c1917] dark:text-[#f3f0ea]">
                Ángulo <MathFormula tex="\theta" />
              </label>
              <span className="font-mono-math text-xs font-semibold text-[#1c2b8c] dark:text-[#93a8ff]">
                {formatEsFixed(angleRad, 2)} rad ({formatEsFixed(degrees, 1)}°)
              </span>
            </div>
            <input
              id="rad-angle-slider"
              type="range"
              min={0}
              max={TWO_PI}
              step={0.01}
              value={angleRad}
              onChange={(e) => {
                setIsAnimating(false);
                setAngleRad(parseFloat(e.target.value));
              }}
              className="math-slider w-full h-2 rounded-lg bg-stone-200 dark:bg-slate-700 cursor-pointer"
            />
            <div className="flex justify-between font-mono-math text-[11px] text-stone-500 dark:text-slate-400">
              <span>0</span>
              <span>π/2</span>
              <span>π</span>
              <span>3π/2</span>
              <span>2π</span>
            </div>
          </div>

          {/* Deslizador de radio */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <label htmlFor="rad-radius-slider" className="font-medium text-[#1c1917] dark:text-[#f3f0ea]">
                Radio <MathFormula tex="r" />
              </label>
              <span className="font-mono-math text-xs font-semibold text-[#1c2b8c] dark:text-[#93a8ff]">
                {formatEsNumber(radiusCm, 1)} cm
              </span>
            </div>
            <input
              id="rad-radius-slider"
              type="range"
              min={1}
              max={10}
              step={0.5}
              value={radiusCm}
              onChange={(e) => setRadiusCm(parseFloat(e.target.value))}
              className="math-slider w-full h-2 rounded-lg bg-stone-200 dark:bg-slate-700 cursor-pointer"
            />
            <p className="text-xs text-stone-600 dark:text-slate-400">
              Al variar <MathFormula tex="r" />, el arco <MathFormula tex="s" /> cambia en la misma proporción y el ángulo en radianes permanece invariable.
            </p>
          </div>

          {/* Selección rápida de ángulos notables */}
          <div className="space-y-2">
            <span className="block text-xs font-medium text-stone-600 dark:text-slate-300">
              Ángulos de referencia
            </span>
            <div className="grid grid-cols-4 gap-2">
              {NOTABLE_RADIANS.map((preset) => {
                const isActive = Math.abs(angleRad - preset.rad) < 0.02;
                return (
                  <button
                    key={preset.ariaLabel}
                    type="button"
                    aria-label={preset.ariaLabel}
                    onClick={() => {
                      setIsAnimating(false);
                      setAngleRad(preset.rad);
                    }}
                    className={`min-h-[42px] rounded-lg border px-2 py-1.5 text-sm font-medium transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1c2b8c] dark:focus-visible:ring-[#8da2fb] ${
                      isActive
                        ? 'border-[#1c2b8c] bg-[#1c2b8c] text-white dark:border-[#8da2fb] dark:bg-[#8da2fb] dark:text-[#0e1117]'
                        : 'border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-[#1c1917] dark:text-[#f3f0ea] hover:border-[#1c2b8c]/50 dark:hover:border-[#8da2fb]/50'
                    }`}
                  >
                    <MathFormula tex={preset.labelTex} />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Acciones del laboratorio */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-[#1c2b8c]/10 dark:border-[#7c93ff]/15">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleToggleAnimation}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#1c2b8c] hover:bg-[#162270] dark:bg-[#8da2fb] dark:hover:bg-[#a6b7fc] text-white dark:text-[#0e1117] px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                {isAnimating ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                {isAnimating ? 'Pausar recorrido' : 'Recorrer 2π'}
              </button>

              <button
                type="button"
                onClick={() => setShowRadianMarks((v) => !v)}
                aria-pressed={showRadianMarks}
                className={`rounded-lg border px-3 py-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  showRadianMarks
                    ? 'border-[#1c2b8c]/40 bg-white dark:bg-slate-900 text-[#1c2b8c] dark:text-[#93a8ff]'
                    : 'border-stone-200 dark:border-slate-700 bg-transparent text-stone-600 dark:text-slate-400'
                }`}
              >
                Marcas 1 rad
              </button>
            </div>

            <button
              type="button"
              onClick={handleReset}
              aria-label="Reiniciar laboratorio de radianes"
              title="Reiniciar"
              className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-medium text-stone-600 dark:text-slate-400 hover:text-[#1c2b8c] dark:hover:text-[#93a8ff] hover:bg-white/70 dark:hover:bg-slate-800/70 transition-colors cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reiniciar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
