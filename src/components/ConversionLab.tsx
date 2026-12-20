import { useCallback, useRef, useState } from 'react';
import { ArrowLeftRight, RotateCcw } from 'lucide-react';
import { MathFormula } from './MathFormula';
import {
  degreesToDMS,
  degreesToExactPiFraction,
  formatEsFixed,
  formatEsNumber,
  gcd,
  parseMathAnswer,
  piFractionToTex,
} from '../utils/mathUtils';

type Direction = 'deg-to-rad' | 'rad-to-deg';

interface NotableMarker {
  deg: number;
  radLabel: string;
  radTex: string;
}

const GONIOMETER_MARKERS: NotableMarker[] = [
  { deg: 0, radLabel: '0', radTex: '0' },
  { deg: 30, radLabel: 'π/6', radTex: '\\dfrac{\\pi}{6}' },
  { deg: 45, radLabel: 'π/4', radTex: '\\dfrac{\\pi}{4}' },
  { deg: 60, radLabel: 'π/3', radTex: '\\dfrac{\\pi}{3}' },
  { deg: 90, radLabel: 'π/2', radTex: '\\dfrac{\\pi}{2}' },
  { deg: 120, radLabel: '2π/3', radTex: '\\dfrac{2\\pi}{3}' },
  { deg: 135, radLabel: '3π/4', radTex: '\\dfrac{3\\pi}{4}' },
  { deg: 150, radLabel: '5π/6', radTex: '\\dfrac{5\\pi}{6}' },
  { deg: 180, radLabel: 'π', radTex: '\\pi' },
  { deg: 210, radLabel: '7π/6', radTex: '\\dfrac{7\\pi}{6}' },
  { deg: 225, radLabel: '5π/4', radTex: '\\dfrac{5\\pi}{4}' },
  { deg: 240, radLabel: '4π/3', radTex: '\\dfrac{4\\pi}{3}' },
  { deg: 270, radLabel: '3π/2', radTex: '\\dfrac{3\\pi}{2}' },
  { deg: 300, radLabel: '5π/3', radTex: '\\dfrac{5\\pi}{3}' },
  { deg: 315, radLabel: '7π/4', radTex: '\\dfrac{7\\pi}{4}' },
  { deg: 330, radLabel: '11π/6', radTex: '\\dfrac{11\\pi}{6}' },
];

const QUICK_DEGREES = [30, 45, 60, 90, 120, 135, 150, 180, 210, 225, 240, 270, 300, 315, 330, 360];

export function ConversionLab() {
  const [direction, setDirection] = useState<Direction>('deg-to-rad');
  const [degrees, setDegrees] = useState<number>(135);
  const [extendedRange, setExtendedRange] = useState<boolean>(false);
  const [customInput, setCustomInput] = useState<string>('');
  const [inputError, setInputError] = useState<string | null>(null);

  const svgRef = useRef<SVGSVGElement | null>(null);
  const isDraggingRef = useRef<boolean>(false);

  const cx = 195;
  const cy = 190;
  const outerR = 136;
  const innerR = 96;

  const updateAngleFromPointer = useCallback((clientX: number, clientY: number) => {
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const scaleX = 390 / rect.width;
    const scaleY = 380 / rect.height;
    const x = (clientX - rect.left) * scaleX - cx;
    const y = cy - (clientY - rect.top) * scaleY;
    let deg = (Math.atan2(y, x) * 180) / Math.PI;
    if (deg < 0) deg += 360;

    // Snap cleanly to multiples of 15° or nearest integer degree
    const nearest15 = Math.round(deg / 15) * 15;
    if (Math.abs(deg - nearest15) < 3.5) {
      deg = nearest15;
    } else {
      deg = Math.round(deg);
    }

    setDegrees(deg);
    setCustomInput('');
    setInputError(null);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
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

  const handleApplyCustom = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = parseMathAnswer(customInput);
    if (!parsed.valid) {
      setInputError(
        direction === 'deg-to-rad'
          ? 'Introduce un número en grados (ej. 150, -45 o 45° 30\').'
          : 'Introduce radianes (ej. 5pi/6, 3π/4 o 2,5).'
      );
      return;
    }
    const nextDeg = direction === 'deg-to-rad' ? parsed.value : (parsed.value * 180) / Math.PI;
    if (Math.abs(nextDeg) > 1080) {
      setInputError('Introduce un ángulo entre -1080° y 1080° (-6π y 6π rad).');
      return;
    }
    if (nextDeg < 0 || nextDeg > 360) {
      setExtendedRange(true);
    }
    setDegrees(nextDeg);
    setInputError(null);
  };

  const handleReset = () => {
    setDirection('deg-to-rad');
    setDegrees(135);
    setExtendedRange(false);
    setCustomInput('');
    setInputError(null);
  };

  const radians = (degrees * Math.PI) / 180;
  const exactPi = degreesToExactPiFraction(degrees);
  const dms = degreesToDMS(degrees);

  // Normalized angle for visual ray on unit circle
  const normRad = (((degrees % 360) + 360) % 360) * (Math.PI / 180);
  const rayX = cx + outerR * Math.cos(normRad);
  const rayY = cy - outerR * Math.sin(normRad);

  // Build sector or spiral path
  const buildSectorPath = (r: number, degVal: number) => {
    const absDeg = Math.abs(degVal);
    if (absDeg < 0.2) return '';
    if (absDeg >= 359.8) {
      return `M ${cx + r} ${cy} A ${r} ${r} 0 1 0 ${cx - r} ${cy} A ${r} ${r} 0 1 0 ${cx + r} ${cy} Z`;
    }
    const radVal = (degVal * Math.PI) / 180;
    const ex = cx + r * Math.cos(radVal);
    const ey = cy - r * Math.sin(radVal);
    const largeArc = absDeg > 180 ? 1 : 0;
    const sweepFlag = degVal >= 0 ? 0 : 1; // 0 = counterclockwise, 1 = clockwise
    return `M ${cx} ${cy} L ${cx + r} ${cy} A ${r} ${r} 0 ${largeArc} ${sweepFlag} ${ex} ${ey} Z`;
  };

  // Build spiral indicator if |degrees| > 360 or negative
  const buildSpiralPath = (degVal: number) => {
    const steps = Math.max(24, Math.min(180, Math.round(Math.abs(degVal) / 4)));
    const totalRad = (degVal * Math.PI) / 180;
    const startR = 16;
    const endR = Math.min(54, startR + (Math.abs(degVal) / 360) * 18);
    let d = '';
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const r = startR + (endR - startR) * t;
      const a = totalRad * t;
      const px = cx + r * Math.cos(a);
      const py = cy - r * Math.sin(a);
      d += i === 0 ? `M ${px.toFixed(1)} ${py.toFixed(1)}` : ` L ${px.toFixed(1)} ${py.toFixed(1)}`;
    }
    return d;
  };

  // Build live step-by-step conversion formula in LaTeX
  const buildLiveConversionTex = (): string => {
    if (direction === 'deg-to-rad') {
      const degStr = formatEsNumber(degrees, 2);
      if (exactPi.isExact && Number.isInteger(Math.round(degrees * 100) / 100) && Number.isInteger(degrees)) {
        const g = gcd(Math.abs(Math.round(degrees)), 180);
        if (Math.round(degrees) === 0) {
          return `0^\\circ \\cdot \\dfrac{\\pi}{180^\\circ} = 0\\text{ rad}`;
        }
        if (g > 1) {
          return `${degStr}^\\circ \\cdot \\dfrac{\\pi}{180^\\circ} = \\dfrac{${degStr}\\pi}{180} = ${exactPi.tex}\\text{ rad}`;
        }
        return `${degStr}^\\circ \\cdot \\dfrac{\\pi}{180^\\circ} = ${exactPi.tex}\\text{ rad}`;
      }
      if (exactPi.isExact) {
        return `${degStr}^\\circ \\cdot \\dfrac{\\pi}{180^\\circ} = ${exactPi.tex}\\text{ rad} \\approx ${formatEsFixed(radians, 3)}\\text{ rad}`;
      }
      return `${degStr}^\\circ \\cdot \\dfrac{\\pi}{180^\\circ} \\approx ${formatEsFixed(radians, 3)}\\text{ rad}`;
    } else {
      if (exactPi.isExact) {
        return `${exactPi.tex} \\cdot \\dfrac{180^\\circ}{\\pi} = ${formatEsNumber(degrees, 2)}^\\circ`;
      }
      return `${formatEsFixed(radians, 3)} \\cdot \\dfrac{180^\\circ}{\\pi} \\approx ${formatEsNumber(degrees, 2)}^\\circ`;
    }
  };

  const sliderMin = extendedRange ? -360 : 0;
  const sliderMax = extendedRange ? 720 : 360;

  return (
    <div
      id="laboratorio-unidades"
      className="rounded-2xl border border-[#1c2b8c]/15 dark:border-[#7c93ff]/20 bg-[#1c2b8c]/[0.035] dark:bg-[#1c2b8c]/[0.14] p-5 sm:p-8 shadow-sm transition-colors duration-300"
    >
      <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <p className="font-mono-math text-xs font-medium text-[#1c2b8c] dark:text-[#93a8ff]">
            Laboratorio interactivo · Goniómetro dual
          </p>
          <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#1c1917] dark:text-[#f3f0ea] mt-0.5">
            Equivalencia directa entre grados y radianes
          </h3>
        </div>
        <p className="text-xs text-stone-500 dark:text-slate-400">
          Escala exterior en grados · Escala interior en múltiplos exactos de π
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Columna izquierda (7 cols): SVG goniómetro dual + 3 cajitas resumen */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          <div className="rounded-xl border border-stone-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-6 shadow-xs transition-colors duration-300">
            <svg
              ref={svgRef}
              viewBox="0 0 390 380"
              className="mx-auto w-full max-w-[430px] select-none touch-none cursor-grab active:cursor-grabbing"
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              role="img"
              aria-label={`Goniómetro dual marcando ${formatEsNumber(degrees, 1)} grados equivalentes a ${formatEsFixed(radians, 3)} radianes`}
            >
              {/* Ejes de cuadrantes */}
              <line
                x1={cx - outerR - 8}
                y1={cy}
                x2={cx + outerR + 8}
                y2={cy}
                className="stroke-stone-200 dark:stroke-slate-800"
                strokeWidth="1"
              />
              <line
                x1={cx}
                y1={cy - outerR - 8}
                x2={cx}
                y2={cy + outerR + 8}
                className="stroke-stone-200 dark:stroke-slate-800"
                strokeWidth="1"
              />

              {/* Sector angular sombreado */}
              {Math.abs(degrees) > 0.2 && (
                <path
                  d={buildSectorPath(outerR, degrees)}
                  className={
                    degrees >= 0
                      ? 'fill-[#1c2b8c]/10 dark:fill-[#8da2fb]/16'
                      : 'fill-rose-600/10 dark:fill-rose-400/15'
                  }
                />
              )}

              {/* Anillo exterior (grados) */}
              <circle
                cx={cx}
                cy={cy}
                r={outerR}
                fill="none"
                className="stroke-stone-300 dark:stroke-slate-700"
                strokeWidth="1.75"
              />

              {/* Anillo interior (radianes) */}
              <circle
                cx={cx}
                cy={cy}
                r={innerR}
                fill="none"
                className="stroke-stone-200 dark:stroke-slate-800"
                strokeWidth="1.25"
                strokeDasharray="3 3"
              />

              {/* Muescas cada 15° */}
              {Array.from({ length: 24 }, (_, idx) => {
                const a = (idx * 15 * Math.PI) / 180;
                const isMajor = idx % 2 === 0 || idx % 3 === 0;
                return (
                  <line
                    key={`tick-${idx}`}
                    x1={cx + (outerR - (isMajor ? 6 : 3.5)) * Math.cos(a)}
                    y1={cy - (outerR - (isMajor ? 6 : 3.5)) * Math.sin(a)}
                    x2={cx + outerR * Math.cos(a)}
                    y2={cy - outerR * Math.sin(a)}
                    className="stroke-stone-300 dark:stroke-slate-700"
                    strokeWidth={isMajor ? '1.3' : '1'}
                  />
                );
              })}

              {/* Etiquetas notables de grados (exterior) y radianes (interior) */}
              {GONIOMETER_MARKERS.map((m) => {
                const radA = (m.deg * Math.PI) / 180;
                const degX = cx + (outerR + 20) * Math.cos(radA);
                const degY = cy - (outerR + 20) * Math.sin(radA);
                const radX = cx + (innerR - 18) * Math.cos(radA);
                const radY = cy - (innerR - 18) * Math.sin(radA);
                const normalizedCurrent = ((degrees % 360) + 360) % 360;
                const isSelected = Math.abs(normalizedCurrent - m.deg) < 1.2 || (m.deg === 0 && Math.abs(normalizedCurrent - 360) < 1.2);

                return (
                  <g key={`marker-${m.deg}`}>
                    {/* Punto en anillo exterior */}
                    <circle
                      cx={cx + outerR * Math.cos(radA)}
                      cy={cy - outerR * Math.sin(radA)}
                      r={isSelected ? '3' : '1.8'}
                      className={
                        isSelected
                          ? 'fill-[#1c2b8c] dark:fill-[#93a8ff]'
                          : 'fill-stone-400 dark:fill-slate-600'
                      }
                    />
                    {/* Etiqueta en grados (exterior) */}
                    <text
                      x={degX}
                      y={degY + 3.5}
                      textAnchor="middle"
                      className={`font-mono-math text-[10px] ${
                        isSelected
                          ? 'fill-[#1c2b8c] dark:fill-[#93a8ff] font-bold'
                          : 'fill-stone-500 dark:fill-slate-400'
                      }`}
                    >
                      {m.deg}°
                    </text>
                    {/* Etiqueta en radianes (interior, ocultamos algunos intermedios si saturan, mostramos todos los principales) */}
                    {(m.deg % 45 === 0 || m.deg % 30 === 0) && (
                      <text
                        x={radX}
                        y={radY + 3.5}
                        textAnchor="middle"
                        className={`font-mono-math text-[9.5px] ${
                          isSelected
                            ? 'fill-amber-700 dark:fill-amber-400 font-bold'
                            : 'fill-stone-400 dark:fill-slate-500'
                        }`}
                      >
                        {m.radLabel}
                      </text>
                    )}
                  </g>
                );
              })}

              {/* Espiral interior para giros mayores de 360° o negativos */}
              {Math.abs(degrees) > 2 && (
                <path
                  d={buildSpiralPath(degrees)}
                  fill="none"
                  className={
                    degrees >= 0
                      ? 'stroke-[#1c2b8c] dark:stroke-[#93a8ff]'
                      : 'stroke-rose-600 dark:stroke-rose-400'
                  }
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              )}

              {/* Semirrecta inicial */}
              <line
                x1={cx}
                y1={cy}
                x2={cx + outerR}
                y2={cy}
                className="stroke-[#1c2b8c]/60 dark:stroke-[#93a8ff]/60"
                strokeWidth="2"
              />

              {/* Semirrecta terminal activa */}
              <line
                x1={cx}
                y1={cy}
                x2={rayX}
                y2={rayY}
                className={
                  degrees >= 0
                    ? 'stroke-[#1c2b8c] dark:stroke-[#93a8ff]'
                    : 'stroke-rose-600 dark:stroke-rose-400'
                }
                strokeWidth="3"
                strokeLinecap="round"
              />

              {/* Centro */}
              <circle cx={cx} cy={cy} r="4" className="fill-[#1c2b8c] dark:fill-[#93a8ff]" />

              {/* Manejador arrastrable */}
              <circle
                cx={rayX}
                cy={rayY}
                r="10"
                className="fill-[#1c2b8c]/20 dark:fill-[#93a8ff]/25"
              />
              <circle
                cx={rayX}
                cy={rayY}
                r="6"
                className="fill-[#1c2b8c] dark:fill-[#93a8ff] stroke-white dark:stroke-slate-900"
                strokeWidth="2.2"
              />
            </svg>
          </div>

          {/* 3 cajitas resumen en tiempo real (.font-mono-math) */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="rounded-xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3.5 shadow-xs">
              <p className="text-xs text-stone-500 dark:text-slate-400">Grados sexagesimales</p>
              <p className="font-mono-math text-lg font-bold text-[#1c2b8c] dark:text-[#93a8ff] mt-1">
                {formatEsNumber(degrees, 2)}°
              </p>
              <p className="font-mono-math text-xs text-stone-500 dark:text-slate-400 mt-0.5">
                {dms.formatted}
              </p>
            </div>

            <div className="rounded-xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3.5 shadow-xs">
              <p className="text-xs text-stone-500 dark:text-slate-400">Radianes exactos</p>
              <div className="text-lg font-semibold text-amber-700 dark:text-amber-400 mt-1 min-h-[1.75rem] flex items-center">
                {exactPi.isExact ? (
                  <MathFormula tex={`${exactPi.tex}\\text{ rad}`} />
                ) : (
                  <span className="font-mono-math">{formatEsFixed(radians / Math.PI, 3)}π rad</span>
                )}
              </div>
              <p className="font-mono-math text-xs text-stone-500 dark:text-slate-400 mt-0.5">
                {exactPi.isExact ? 'Fracción irreducible' : 'Valor aproximado'}
              </p>
            </div>

            <div className="rounded-xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3.5 shadow-xs">
              <p className="text-xs text-stone-500 dark:text-slate-400">Radianes decimales</p>
              <p className="font-mono-math text-lg font-bold text-[#1c1917] dark:text-[#f3f0ea] mt-1">
                {formatEsFixed(radians, 4)} rad
              </p>
              <p className="font-mono-math text-xs text-stone-500 dark:text-slate-400 mt-0.5">
                {formatEsFixed(degrees / 360, 2)} vueltas
              </p>
            </div>
          </div>
        </div>

        {/* Columna derecha (5 cols): Panel de controles y factor de conversión vivo */}
        <div className="lg:col-span-5 rounded-xl border border-[#1c2b8c]/15 dark:border-[#7c93ff]/20 bg-[#1c2b8c]/[0.05] dark:bg-[#1c2b8c]/[0.20] p-5 flex flex-col gap-5 transition-colors duration-300">
          {/* Selector de dirección de conversión */}
          <div className="grid grid-cols-2 gap-1 rounded-lg bg-stone-200/75 dark:bg-slate-800/90 p-1">
            <button
              type="button"
              onClick={() => {
                setDirection('deg-to-rad');
                setCustomInput('');
                setInputError(null);
              }}
              className={`rounded-md px-3 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                direction === 'deg-to-rad'
                  ? 'bg-white dark:bg-slate-900 text-[#1c2b8c] dark:text-[#93a8ff] shadow-xs'
                  : 'text-stone-600 dark:text-slate-400 hover:text-[#1c1917] dark:hover:text-[#f3f0ea]'
              }`}
            >
              Grados → Radianes
            </button>
            <button
              type="button"
              onClick={() => {
                setDirection('rad-to-deg');
                setCustomInput('');
                setInputError(null);
              }}
              className={`rounded-md px-3 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                direction === 'rad-to-deg'
                  ? 'bg-white dark:bg-slate-900 text-[#1c2b8c] dark:text-[#93a8ff] shadow-xs'
                  : 'text-stone-600 dark:text-slate-400 hover:text-[#1c1917] dark:hover:text-[#f3f0ea]'
              }`}
            >
              Radianes → Grados
            </button>
          </div>

          {/* Factor de conversión en tiempo real */}
          <div className="rounded-lg bg-white/90 dark:bg-slate-900/90 border border-stone-200/80 dark:border-slate-800 px-3.5 py-3">
            <p className="text-[11px] font-medium text-stone-500 dark:text-slate-400 mb-1.5 flex items-center gap-1.5">
              <ArrowLeftRight className="h-3.5 w-3.5 text-[#1c2b8c] dark:text-[#93a8ff]" />
              Cálculo con factor de conversión
            </p>
            <div className="text-center overflow-x-auto py-0.5">
              <MathFormula tex={buildLiveConversionTex()} display />
            </div>
          </div>

          {/* Deslizador continuo */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <label htmlFor="conv-angle-slider" className="font-medium text-[#1c1917] dark:text-[#f3f0ea]">
                Ajuste continuo
              </label>
              <span className="font-mono-math text-xs font-semibold text-[#1c2b8c] dark:text-[#93a8ff]">
                {formatEsNumber(degrees, 1)}° · {formatEsFixed(radians, 2)} rad
              </span>
            </div>
            <input
              id="conv-angle-slider"
              type="range"
              min={sliderMin}
              max={sliderMax}
              step={1}
              value={Math.max(sliderMin, Math.min(sliderMax, degrees))}
              onChange={(e) => {
                setDegrees(parseFloat(e.target.value));
                setCustomInput('');
                setInputError(null);
              }}
              className="math-slider w-full h-2 rounded-lg bg-stone-200 dark:bg-slate-700 cursor-pointer"
            />
            <div className="flex justify-between font-mono-math text-[11px] text-stone-500 dark:text-slate-400">
              <span>{extendedRange ? '-360°' : '0°'}</span>
              <span>{extendedRange ? '0°' : '90°'}</span>
              <span>{extendedRange ? '180°' : '180°'}</span>
              <span>{extendedRange ? '360°' : '270°'}</span>
              <span>{extendedRange ? '720°' : '360°'}</span>
            </div>
          </div>

          {/* Entrada directa personalizada */}
          <form onSubmit={handleApplyCustom} className="space-y-1.5">
            <label htmlFor="conv-custom-input" className="block text-xs font-medium text-stone-600 dark:text-slate-300">
              {direction === 'deg-to-rad'
                ? 'Probar cualquier ángulo en grados (ej. 75, -120, 45° 30\')'
                : 'Probar cualquier ángulo en radianes (ej. 5pi/6, 2,5, -pi/3)'}
            </label>
            <div className="flex gap-2">
              <input
                id="conv-custom-input"
                type="text"
                value={customInput}
                onChange={(e) => {
                  setCustomInput(e.target.value);
                  if (inputError) setInputError(null);
                }}
                placeholder={direction === 'deg-to-rad' ? 'Ej. 75' : 'Ej. 5pi/6'}
                className="flex-1 min-w-0 rounded-lg border border-stone-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 font-mono-math text-sm text-[#1c1917] dark:text-[#f3f0ea] placeholder:text-stone-400 dark:placeholder:text-slate-500 focus:border-[#1c2b8c] dark:focus:border-[#8da2fb] focus:outline-none focus:ring-2 focus:ring-[#1c2b8c]/20"
              />
              <button
                type="submit"
                className="rounded-lg bg-[#1c2b8c] hover:bg-[#162270] dark:bg-[#8da2fb] dark:hover:bg-[#a6b7fc] text-white dark:text-[#0e1117] px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                Convertir
              </button>
            </div>
            {inputError && (
              <p className="text-xs text-rose-700 dark:text-rose-400" role="alert">
                {inputError}
              </p>
            )}
          </form>

          {/* Ángulos notables rápidos */}
          <div className="space-y-2">
            <span className="block text-xs font-medium text-stone-600 dark:text-slate-300">
              Ángulos notables
            </span>
            <div className="grid grid-cols-4 gap-1.5">
              {QUICK_DEGREES.map((d) => {
                const isActive = Math.abs(degrees - d) < 0.1;
                const fracTex = piFractionToTex(d, 180);
                return (
                  <button
                    key={d}
                    type="button"
                    onClick={() => {
                      setDegrees(d);
                      setCustomInput('');
                      setInputError(null);
                    }}
                    className={`min-h-[38px] rounded-lg border px-1.5 py-1 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1c2b8c] dark:focus-visible:ring-[#8da2fb] ${
                      isActive
                        ? 'border-[#1c2b8c] bg-[#1c2b8c] text-white dark:border-[#8da2fb] dark:bg-[#8da2fb] dark:text-[#0e1117]'
                        : 'border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-[#1c1917] dark:text-[#f3f0ea] hover:border-[#1c2b8c]/50 dark:hover:border-[#8da2fb]/50'
                    }`}
                  >
                    {direction === 'deg-to-rad' ? (
                      <span className="font-mono-math">{d}°</span>
                    ) : (
                      <MathFormula tex={fracTex} />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Pie de controles: rango ampliado + reinicio */}
          <div className="flex items-center justify-between gap-2 pt-1 border-t border-[#1c2b8c]/10 dark:border-[#7c93ff]/15">
            <button
              type="button"
              onClick={() => setExtendedRange((v) => !v)}
              aria-pressed={extendedRange}
              className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                extendedRange
                  ? 'border-[#1c2b8c]/40 bg-white dark:bg-slate-900 text-[#1c2b8c] dark:text-[#93a8ff]'
                  : 'border-stone-200 dark:border-slate-700 bg-transparent text-stone-600 dark:text-slate-400'
              }`}
            >
              {extendedRange ? 'Rango: −360° a 720°' : 'Ampliar a ángulos > 360°'}
            </button>

            <button
              type="button"
              onClick={handleReset}
              aria-label="Reiniciar laboratorio de cambio de unidades"
              title="Reiniciar"
              className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-stone-600 dark:text-slate-400 hover:text-[#1c2b8c] dark:hover:text-[#93a8ff] hover:bg-white/70 dark:hover:bg-slate-800/70 transition-colors cursor-pointer whitespace-nowrap"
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
