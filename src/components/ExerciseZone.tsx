import { useRef, useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  ArrowRight,
  Eye,
  RotateCcw,
  AlertCircle,
} from 'lucide-react';
import {
  CONVERSION_EXERCISES,
  Difficulty,
  MathExercise,
  RADIANS_EXERCISES,
  TopicId,
} from '../data/exercises';
import { MathFormula } from './MathFormula';
import { inputToPreviewTex, parseMathAnswer } from '../utils/mathUtils';

interface ExerciseZoneProps {
  topic: TopicId;
  id?: string;
}

const DIFFICULTY_META: { key: Difficulty; label: string; subtitle: string }[] = [
  { key: 'basico', label: 'Básico', subtitle: 'Relaciones directas y ángulos fundamentales' },
  { key: 'intermedio', label: 'Intermedio', subtitle: 'Fracciones de π, despejes y problemas de arco' },
  { key: 'avanzado', label: 'Avanzado', subtitle: 'Sectores, giros mayores de 2π, negativos y minutos' },
];

type FeedbackStatus = 'idle' | 'correct' | 'wrong' | 'needs-pi' | 'needs-simplify' | 'invalid';

export function ExerciseZone({ topic, id }: ExerciseZoneProps) {
  const bank = topic === 'radians' ? RADIANS_EXERCISES : CONVERSION_EXERCISES;

  const [difficulty, setDifficulty] = useState<Difficulty>('basico');
  const [indexByDiff, setIndexByDiff] = useState<Record<Difficulty, number>>({
    basico: 0,
    intermedio: 0,
    avanzado: 0,
  });
  const [solvedIds, setSolvedIds] = useState<Record<string, boolean>>({});
  const [answerInput, setAnswerInput] = useState<string>('');
  const [status, setStatus] = useState<FeedbackStatus>('idle');
  const [showSolution, setShowSolution] = useState<boolean>(false);

  const inputRef = useRef<HTMLInputElement | null>(null);

  const exercises = bank[difficulty];
  const currentIndex = indexByDiff[difficulty] % exercises.length;
  const exercise: MathExercise = exercises[currentIndex];

  const solvedInDifficulty = exercises.filter((ex) => solvedIds[ex.id]).length;
  const totalSolved = (['basico', 'intermedio', 'avanzado'] as Difficulty[]).reduce(
    (acc, diff) => acc + bank[diff].filter((ex) => solvedIds[ex.id]).length,
    0
  );
  const totalCount =
    bank.basico.length + bank.intermedio.length + bank.avanzado.length;

  const resetQuestionUI = () => {
    setAnswerInput('');
    setStatus('idle');
    setShowSolution(false);
  };

  const handleDifficultyChange = (nextDiff: Difficulty) => {
    setDifficulty(nextDiff);
    resetQuestionUI();
  };

  const handleNext = () => {
    setIndexByDiff((prev) => ({
      ...prev,
      [difficulty]: (prev[difficulty] + 1) % exercises.length,
    }));
    resetQuestionUI();
    setTimeout(() => inputRef.current?.focus(), 0);
  };

  const handleSelectQuestion = (idx: number) => {
    setIndexByDiff((prev) => ({
      ...prev,
      [difficulty]: idx,
    }));
    resetQuestionUI();
  };

  const insertToken = (token: string) => {
    const input = inputRef.current;
    if (!input) {
      setAnswerInput((prev) => prev + token);
      return;
    }
    const start = input.selectionStart ?? answerInput.length;
    const end = input.selectionEnd ?? answerInput.length;
    const next = answerInput.slice(0, start) + token + answerInput.slice(end);
    setAnswerInput(next);
    if (status !== 'idle') setStatus('idle');
    requestAnimationFrame(() => {
      input.focus();
      const caret = start + token.length;
      input.setSelectionRange(caret, caret);
    });
  };

  const handleCheck = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = parseMathAnswer(answerInput);

    if (!parsed.valid) {
      setStatus('invalid');
      return;
    }

    const diff = Math.abs(parsed.value - exercise.expectedValue);

    if (diff <= exercise.tolerance) {
      // Check if pi was required (exact multiple of pi)
      if (exercise.requirePi && !parsed.hasPi) {
        setStatus('needs-pi');
        return;
      }
      // Check if fraction can be simplified further
      if (exercise.requireSimplified && parsed.isFraction && parsed.isSimplified === false) {
        setStatus('needs-simplify');
        return;
      }

      setStatus('correct');
      setShowSolution(true);
      setSolvedIds((prev) => ({ ...prev, [exercise.id]: true }));
    } else {
      setStatus('wrong');
      setShowSolution(true);
    }
  };

  const previewTex = inputToPreviewTex(answerInput);
  const currentDiffMeta = DIFFICULTY_META.find((d) => d.key === difficulty)!;

  return (
    <section
      id={id}
      aria-label={
        topic === 'radians'
          ? 'Zona de ejercicios de los radianes'
          : 'Zona de ejercicios de cambio de unidades'
      }
      className="rounded-2xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-900/85 p-5 sm:p-7 shadow-sm transition-colors duration-300"
    >
      {/* Cabecera de la zona práctica + selector de dificultad */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-stone-200/80 dark:border-slate-800">
        <div>
          <div className="flex flex-wrap items-center gap-2 font-mono-math text-xs text-stone-500 dark:text-slate-400">
            <span className="text-[#1c2b8c] dark:text-[#93a8ff] font-semibold">
              Práctica interactiva
            </span>
            <span aria-hidden="true">·</span>
            <span>
              Resueltos: {totalSolved} / {totalCount}
            </span>
          </div>
          <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#1c1917] dark:text-[#f3f0ea] mt-1">
            {topic === 'radians'
              ? 'Ejercicios sobre radianes y arcos'
              : 'Ejercicios de cambio de unidades'}
          </h3>
        </div>

        {/* Selector de dificultad limpio (botones segmentados funcionales) */}
        <div
          role="tablist"
          aria-label="Nivel de dificultad"
          className="inline-flex items-center gap-1 rounded-xl bg-stone-100 dark:bg-slate-800/90 p-1 self-start md:self-auto"
        >
          {DIFFICULTY_META.map((item) => {
            const active = difficulty === item.key;
            return (
              <button
                key={item.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleDifficultyChange(item.key)}
                className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1c2b8c] dark:focus-visible:ring-[#8da2fb] ${
                  active
                    ? 'bg-[#1c2b8c] text-white dark:bg-[#8da2fb] dark:text-[#0e1117] shadow-xs'
                    : 'text-stone-600 dark:text-slate-300 hover:text-[#1c1917] dark:hover:text-white'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Subbarra de navegación de ejercicios del nivel actual */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-stone-500 dark:text-slate-400">
        <p>{currentDiffMeta.subtitle}</p>
        <div className="flex items-center gap-1.5" aria-label="Selector de ejercicio">
          {exercises.map((ex, idx) => {
            const isCurrent = idx === currentIndex;
            const isSolved = Boolean(solvedIds[ex.id]);
            return (
              <button
                key={ex.id}
                type="button"
                onClick={() => handleSelectQuestion(idx)}
                aria-label={`Ejercicio ${idx + 1}${isSolved ? ' (resuelto)' : ''}`}
                className={`h-7 w-7 rounded-md font-mono-math text-xs font-semibold transition-colors cursor-pointer ${
                  isCurrent
                    ? 'bg-[#1c2b8c] text-white dark:bg-[#8da2fb] dark:text-[#0e1117]'
                    : isSolved
                      ? 'bg-emerald-50 text-emerald-800 border border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800'
                      : 'bg-stone-100 text-stone-600 hover:bg-stone-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                }`}
              >
                {idx + 1}
              </button>
            );
          })}
          <span className="ml-2 font-mono-math">
            {solvedInDifficulty}/{exercises.length}
          </span>
        </div>
      </div>

      {/* Enunciado del ejercicio */}
      <div className="mt-5 rounded-xl border border-stone-200/80 dark:border-slate-800 bg-[#faf7f2]/70 dark:bg-slate-950/50 p-5">
        <p className="font-mono-math text-xs text-stone-500 dark:text-slate-400">
          Ejercicio {currentIndex + 1} de {exercises.length} · Nivel {currentDiffMeta.label.toLowerCase()}
        </p>
        <p className="mt-2 text-[15px] sm:text-base font-medium leading-relaxed text-[#1c1917] dark:text-[#f3f0ea]">
          {exercise.promptText}
        </p>
        {exercise.promptTex && (
          <div className="mt-3 rounded-lg bg-white dark:bg-slate-900 border border-stone-200/70 dark:border-slate-800 px-4 py-2.5 text-center">
            <MathFormula tex={exercise.promptTex} display />
          </div>
        )}
      </div>

      {/* Formulario de respuesta con teclado matemático auxiliar y vista previa KaTeX */}
      <form onSubmit={handleCheck} className="mt-5 space-y-3">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1">
            <label htmlFor={`answer-${exercise.id}`} className="sr-only">
              Tu respuesta
            </label>
            <div className="flex items-center rounded-xl border border-stone-300 dark:border-slate-700 bg-white dark:bg-slate-950/80 focus-within:border-[#1c2b8c] dark:focus-within:border-[#8da2fb] focus-within:ring-2 focus-within:ring-[#1c2b8c]/20 transition-colors">
              <input
                ref={inputRef}
                id={`answer-${exercise.id}`}
                type="text"
                autoComplete="off"
                value={answerInput}
                onChange={(e) => {
                  setAnswerInput(e.target.value);
                  if (status !== 'idle') setStatus('idle');
                }}
                placeholder={exercise.inputPlaceholder}
                className="w-full bg-transparent px-4 py-3 font-mono-math text-base text-[#1c1917] dark:text-[#f3f0ea] placeholder:text-stone-400 dark:placeholder:text-slate-500 focus:outline-none"
              />
              <span className="pr-4 font-mono-math text-sm font-semibold text-stone-500 dark:text-slate-400 select-none">
                {exercise.answerUnit}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="submit"
              className="flex-1 sm:flex-none rounded-xl bg-[#1c2b8c] hover:bg-[#162270] dark:bg-[#8da2fb] dark:hover:bg-[#a6b7fc] text-white dark:text-[#0e1117] px-5 py-3 text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1c2b8c] dark:focus-visible:ring-[#8da2fb]"
            >
              Comprobar
            </button>

            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-stone-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-[#1c2b8c]/50 dark:hover:border-[#8da2fb]/50 text-[#1c1917] dark:text-[#f3f0ea] px-4 py-3 text-sm font-medium transition-colors cursor-pointer whitespace-nowrap"
            >
              Siguiente
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Botones de inserción rápida matemática + vista previa KaTeX en vivo */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs text-stone-500 dark:text-slate-400 mr-1">
              Insertar:
            </span>
            {['π', '/', '-', ','].map((sym) => (
              <button
                key={sym}
                type="button"
                onClick={() => insertToken(sym)}
                className="min-h-[34px] min-w-[36px] rounded-lg border border-stone-200 dark:border-slate-700 bg-stone-50 dark:bg-slate-800 hover:border-[#1c2b8c]/50 dark:hover:border-[#8da2fb]/50 font-mono-math text-sm font-semibold text-[#1c1917] dark:text-[#f3f0ea] transition-colors cursor-pointer"
              >
                {sym}
              </button>
            ))}

            {!showSolution && (
              <button
                type="button"
                onClick={() => setShowSolution(true)}
                className="ml-2 inline-flex items-center gap-1 text-xs font-medium text-stone-500 dark:text-slate-400 hover:text-[#1c2b8c] dark:hover:text-[#93a8ff] transition-colors cursor-pointer"
              >
                <Eye className="h-3.5 w-3.5" />
                Ver resolución
              </button>
            )}
          </div>

          <div className="flex items-center gap-2 text-xs text-stone-500 dark:text-slate-400">
            {previewTex ? (
              <span className="inline-flex items-center gap-2 rounded-lg bg-stone-100 dark:bg-slate-800/80 px-2.5 py-1 text-[#1c1917] dark:text-[#f3f0ea]">
                <span className="text-stone-500 dark:text-slate-400">Vista previa:</span>
                <MathFormula tex={`${previewTex}\\text{ ${exercise.answerUnit}}`} />
              </span>
            ) : (
              <span>{exercise.formatHint}</span>
            )}
          </div>
        </div>
      </form>

      {/* Mensajes de feedback accesible (icono + texto explícito) */}
      {status === 'invalid' && (
        <div
          role="alert"
          className="mt-4 flex items-start gap-2.5 rounded-xl border border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/40 p-3.5 text-sm text-amber-900 dark:text-amber-200"
        >
          <AlertCircle className="h-4 w-4 mt-0.5 shrink-0" />
          <p>
            No se ha podido interpretar la expresión. {exercise.formatHint}
          </p>
        </div>
      )}

      {status === 'needs-pi' && (
        <div
          role="status"
          className="mt-4 flex items-start gap-2.5 rounded-xl border border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/40 p-3.5 text-sm text-amber-900 dark:text-amber-200"
        >
          <AlertCircle className="h-4 w-4 mt-0.5 shrink-0" />
          <p>
            Tu aproximación decimal es correcta, pero este ejercicio pide el <strong>valor exacto en función de π</strong> (por ejemplo, escribe <code className="font-mono-math font-semibold">pi/3</code> o pulsa el botón <code className="font-mono-math font-semibold">π</code>).
          </p>
        </div>
      )}

      {status === 'needs-simplify' && (
        <div
          role="status"
          className="mt-4 flex items-start gap-2.5 rounded-xl border border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/40 p-3.5 text-sm text-amber-900 dark:text-amber-200"
        >
          <AlertCircle className="h-4 w-4 mt-0.5 shrink-0" />
          <p>
            ¡Casi! La fracción que has escrito es equivalente al resultado, pero todavía se puede <strong>simplificar</strong> dividiendo numerador y denominador por su máximo común divisor. Inténtalo de nuevo.
          </p>
        </div>
      )}

      {status === 'correct' && (
        <div
          role="status"
          className="mt-4 flex items-start justify-between gap-3 rounded-xl border border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 p-4 text-sm text-emerald-900 dark:text-emerald-200"
        >
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="h-5 w-5 mt-0.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
            <div>
              <p className="font-semibold">¡Correcto!</p>
              <p className="mt-0.5">
                La respuesta exacta es{' '}
                <MathFormula tex={exercise.expectedTex} className="font-semibold" />.
              </p>
            </div>
          </div>
          {solvedInDifficulty === exercises.length && difficulty !== 'avanzado' && (
            <button
              type="button"
              onClick={() =>
                handleDifficultyChange(difficulty === 'basico' ? 'intermedio' : 'avanzado')
              }
              className="rounded-lg bg-emerald-700 hover:bg-emerald-800 dark:bg-emerald-500 dark:hover:bg-emerald-400 text-white dark:text-slate-950 px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Subir a {difficulty === 'basico' ? 'Intermedio' : 'Avanzado'}
            </button>
          )}
        </div>
      )}

      {status === 'wrong' && (
        <div
          role="alert"
          className="mt-4 flex items-start justify-between gap-3 rounded-xl border border-rose-300 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/40 p-4 text-sm text-rose-900 dark:text-rose-200"
        >
          <div className="flex items-start gap-2.5">
            <XCircle className="h-5 w-5 mt-0.5 shrink-0 text-rose-600 dark:text-rose-400" />
            <div>
              <p className="font-semibold">Respuesta incorrecta</p>
              <p className="mt-0.5">
                Revisa la resolución paso a paso más abajo y vuelve a intentarlo o pasa al siguiente ejercicio.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              setAnswerInput('');
              setStatus('idle');
              inputRef.current?.focus();
            }}
            className="inline-flex items-center gap-1 rounded-lg border border-rose-300 dark:border-rose-700 px-2.5 py-1.5 text-xs font-medium hover:bg-rose-100/70 dark:hover:bg-rose-900/50 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reintentar
          </button>
        </div>
      )}

      {/* Resolución paso a paso con KaTeX */}
      {showSolution && (
        <div className="mt-4 rounded-xl border border-stone-200 dark:border-slate-800 bg-stone-50/80 dark:bg-slate-950/60 p-4 sm:p-5">
          <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-stone-200/80 dark:border-slate-800">
            <p className="font-mono-math text-xs font-semibold text-[#1c2b8c] dark:text-[#93a8ff]">
              Resolución paso a paso
            </p>
            <span className="text-xs text-stone-500 dark:text-slate-400">
              Solución: <MathFormula tex={exercise.expectedTex} className="font-semibold text-[#1c1917] dark:text-[#f3f0ea]" />
            </span>
          </div>
          <ol className="mt-3 space-y-3 text-sm text-stone-700 dark:text-slate-300">
            {exercise.steps.map((step, i) => (
              <li key={i} className="flex gap-3">
                <span className="font-mono-math text-xs font-bold text-[#1c2b8c] dark:text-[#93a8ff] mt-0.5 shrink-0">
                  {i + 1}.
                </span>
                <div className="flex-1 min-w-0 space-y-1.5">
                  <p>{step.text}</p>
                  {step.tex && (
                    <div className="rounded-lg bg-white dark:bg-slate-900 border border-stone-200/70 dark:border-slate-800 px-3 py-2 text-center">
                      <MathFormula tex={step.tex} display />
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
      )}
    </section>
  );
}
