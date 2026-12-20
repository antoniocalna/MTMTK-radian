export function gcd(a: number, b: number): number {
  let x = Math.abs(Math.round(a));
  let y = Math.abs(Math.round(b));
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

export function simplifyFraction(num: number, den: number): { num: number; den: number } {
  if (den === 0) return { num, den: 1 };
  const sign = den < 0 ? -1 : 1;
  const n = Math.round(num) * sign;
  const d = Math.abs(Math.round(den));
  if (n === 0) return { num: 0, den: 1 };
  const g = gcd(n, d);
  return { num: n / g, den: d / g };
}

/**
 * Formats a number using Spanish decimal comma for clean mathematical display.
 */
export function formatEsNumber(value: number, maxDecimals = 2): string {
  const rounded = Number(value.toFixed(maxDecimals));
  if (Object.is(rounded, -0)) return '0';
  return rounded.toFixed(maxDecimals).replace(/\.?0+$/, '').replace('.', ',');
}

export function formatEsFixed(value: number, decimals = 2): string {
  const fixed = Math.abs(value) < 1e-9 ? 0 : value;
  return fixed.toFixed(decimals).replace('.', ',');
}

/**
 * Formats a fraction of pi (num * pi / den) into clean LaTeX.
 */
export function piFractionToTex(num: number, den: number): string {
  const { num: n, den: d } = simplifyFraction(num, den);
  if (n === 0) return '0';
  const sign = n < 0 ? '-' : '';
  const absN = Math.abs(n);

  if (d === 1) {
    if (absN === 1) return `${sign}\\pi`;
    return `${sign}${absN}\\pi`;
  }

  const numerator = absN === 1 ? '\\pi' : `${absN}\\pi`;
  return `${sign}\\dfrac{${numerator}}{${d}}`;
}

/**
 * Converts a degree value (if rational/integer or half-integer) to an exact pi fraction LaTeX string.
 */
export function degreesToExactPiFraction(deg: number): { num: number; den: number; tex: string; isExact: boolean } {
  // Check if deg * 2 is very close to an integer (supports integers and .5 degrees)
  const scaled = Math.round(deg * 2);
  if (Math.abs(deg * 2 - scaled) < 1e-4) {
    const simplified = simplifyFraction(scaled, 360);
    return {
      ...simplified,
      tex: piFractionToTex(simplified.num, simplified.den),
      isExact: true,
    };
  }
  return {
    num: 0,
    den: 1,
    tex: `${formatEsNumber((deg * Math.PI) / 180, 3)}\\text{ rad}`,
    isExact: false,
  };
}

/**
 * Finds the nearest simple pi fraction if within tolerance (for radian slider display).
 */
export function radiansToNotablePiTex(rad: number, tolerance = 0.012): string | null {
  if (Math.abs(rad) < tolerance) return '0';
  const ratio = rad / Math.PI;
  const denominators = [1, 2, 3, 4, 6, 8, 12];
  for (const den of denominators) {
    const num = Math.round(ratio * den);
    if (Math.abs(ratio - num / den) * Math.PI < tolerance) {
      return piFractionToTex(num, den);
    }
  }
  return null;
}

/**
 * Converts decimal degrees into degrees, minutes, seconds (sexagesimal).
 */
export function degreesToDMS(deg: number): { sign: string; d: number; m: number; s: number; formatted: string } {
  const sign = deg < -1e-6 ? '-' : '';
  const absDeg = Math.abs(deg);
  let d = Math.floor(absDeg + 1e-9);
  const remMin = (absDeg - d) * 60;
  let m = Math.floor(remMin + 1e-9);
  let s = Math.round((remMin - m) * 60);

  if (s >= 60) {
    s = 0;
    m += 1;
  }
  if (m >= 60) {
    m = 0;
    d += 1;
  }

  const formatted = `${sign}${d}° ${String(m).padStart(2, '0')}' ${String(s).padStart(2, '0')}"`;
  return { sign, d, m, s, formatted };
}

export interface ParsedMathAnswer {
  valid: boolean;
  value: number;
  hasPi: boolean;
  isFraction: boolean;
  rawNum?: number;
  rawDen?: number;
  isSimplified?: boolean;
}

/**
 * Parses student mathematical answers safely without eval().
 * Supports:
 * - Decimals with . or , (e.g. "1,57", "57.3")
 * - Degrees / minutes (e.g. "45°", "45° 30'")
 * - Fractions (e.g. "3/4", "-5/6")
 * - Pi expressions (e.g. "pi", "π", "3pi/4", "3π/4", "pi/6", "-2π", "2*pi/3", "3/4 pi")
 * - Simple square roots (e.g. "sqrt(2)", "√2")
 */
export function parseMathAnswer(rawInput: string): ParsedMathAnswer {
  const trimmed = rawInput.trim();
  if (!trimmed) {
    return { valid: false, value: NaN, hasPi: false, isFraction: false };
  }

  // Handle DMS format like 45° 30' or 45°30'15"
  const dmsMatch = trimmed.match(/^([+-]?\d+(?:[.,]\d+)?)\s*°\s*(\d+(?:[.,]\d+)?)?\s*['’]?\s*(\d+(?:[.,]\d+)?)?\s*["”]?$/);
  if (dmsMatch) {
    const d = parseFloat(dmsMatch[1].replace(',', '.'));
    const m = dmsMatch[2] ? parseFloat(dmsMatch[2].replace(',', '.')) : 0;
    const s = dmsMatch[3] ? parseFloat(dmsMatch[3].replace(',', '.')) : 0;
    const sign = d < 0 ? -1 : 1;
    const value = sign * (Math.abs(d) + m / 60 + s / 3600);
    return { valid: Number.isFinite(value), value, hasPi: false, isFraction: false };
  }

  // Normalize text
  let cleaned = trimmed
    .toLowerCase()
    .replace(/radianes|rad|grados|cm|m\b|°/g, '')
    .replace(/,/g, '.')
    .replace(/π/g, 'pi')
    .replace(/√\s*(\d+(?:\.\d+)?)/g, 'sqrt($1)')
    .replace(/×|·/g, '*')
    .replace(/\s+/g, '');

  if (!cleaned) {
    return { valid: false, value: NaN, hasPi: false, isFraction: false };
  }

  const hasPi = cleaned.includes('pi');

  // Check explicit simple fraction of integers or integer*pi: e.g. -3pi/4, pi/6, 6/4, 3/4pi
  const fracPiMatch = cleaned.match(/^([+-]?)(\d*)(\*?pi)?\/(\d+)$/);
  if (fracPiMatch) {
    const sign = fracPiMatch[1] === '-' ? -1 : 1;
    const numStr = fracPiMatch[2];
    const piPart = fracPiMatch[3];
    const den = parseInt(fracPiMatch[4], 10);
    if (den === 0) return { valid: false, value: NaN, hasPi, isFraction: true };
    const coeff = numStr === '' ? (piPart ? 1 : NaN) : parseInt(numStr, 10);
    if (Number.isNaN(coeff)) return { valid: false, value: NaN, hasPi, isFraction: true };
    const rawNum = sign * coeff;
    const value = (rawNum * (piPart ? Math.PI : 1)) / den;
    const simplified = gcd(rawNum, den) === 1 && den > 1;
    return {
      valid: Number.isFinite(value),
      value,
      hasPi: Boolean(piPart),
      isFraction: true,
      rawNum,
      rawDen: den,
      isSimplified: simplified,
    };
  }

  // Check form like (3/4)pi or 3/4*pi
  const fracBeforePi = cleaned.match(/^([+-]?)(\d+)\/(\d+)\*?pi$/);
  if (fracBeforePi) {
    const sign = fracBeforePi[1] === '-' ? -1 : 1;
    const rawNum = sign * parseInt(fracBeforePi[2], 10);
    const den = parseInt(fracBeforePi[3], 10);
    if (den === 0) return { valid: false, value: NaN, hasPi: true, isFraction: true };
    const value = (rawNum * Math.PI) / den;
    const simplified = gcd(rawNum, den) === 1 && den > 1;
    return {
      valid: Number.isFinite(value),
      value,
      hasPi: true,
      isFraction: true,
      rawNum,
      rawDen: den,
      isSimplified: simplified,
    };
  }

  // Safe recursive descent expression parser for +, -, *, /, parentheses, pi, sqrt(...)
  try {
    // Insert implicit multiplication: 2pi -> 2*pi, 2( -> 2*(, pi2 -> pi*2, )pi -> )*pi, )2 -> )*2
    cleaned = cleaned
      .replace(/(\d)(pi|sqrt|\()/g, '$1*$2')
      .replace(/(pi)(\d|\()/g, '$1*$2')
      .replace(/(\))(\d|pi|sqrt|\()/g, '$1*$2');

    const tokens = tokenizeMath(cleaned);
    if (!tokens) return { valid: false, value: NaN, hasPi, isFraction: cleaned.includes('/') };
    const state = { pos: 0 };
    const value = parseAddSub(tokens, state);
    if (state.pos !== tokens.length || !Number.isFinite(value)) {
      return { valid: false, value: NaN, hasPi, isFraction: cleaned.includes('/') };
    }
    return {
      valid: true,
      value,
      hasPi,
      isFraction: cleaned.includes('/'),
      isSimplified: true,
    };
  } catch {
    return { valid: false, value: NaN, hasPi, isFraction: false };
  }
}

type Token =
  | { type: 'num'; value: number }
  | { type: 'op'; value: '+' | '-' | '*' | '/' }
  | { type: 'lparen' }
  | { type: 'rparen' }
  | { type: 'sqrt' };

function tokenizeMath(expr: string): Token[] | null {
  const tokens: Token[] = [];
  let i = 0;
  while (i < expr.length) {
    const ch = expr[i];
    if (/[0-9.]/.test(ch)) {
      let numStr = '';
      let dots = 0;
      while (i < expr.length && /[0-9.]/.test(expr[i])) {
        if (expr[i] === '.') dots++;
        numStr += expr[i++];
      }
      if (dots > 1 || numStr === '.') return null;
      tokens.push({ type: 'num', value: parseFloat(numStr) });
    } else if (expr.startsWith('pi', i)) {
      tokens.push({ type: 'num', value: Math.PI });
      i += 2;
    } else if (expr.startsWith('sqrt', i)) {
      tokens.push({ type: 'sqrt' });
      i += 4;
    } else if (ch === '+' || ch === '-' || ch === '*' || ch === '/') {
      tokens.push({ type: 'op', value: ch });
      i++;
    } else if (ch === '(') {
      tokens.push({ type: 'lparen' });
      i++;
    } else if (ch === ')') {
      tokens.push({ type: 'rparen' });
      i++;
    } else {
      return null;
    }
  }
  return tokens;
}

function parseAddSub(tokens: Token[], state: { pos: number }): number {
  let left = parseMulDiv(tokens, state);
  while (state.pos < tokens.length) {
    const tok = tokens[state.pos];
    if (tok.type !== 'op' || (tok.value !== '+' && tok.value !== '-')) break;
    state.pos++;
    const right = parseMulDiv(tokens, state);
    left = tok.value === '+' ? left + right : left - right;
  }
  return left;
}

function parseMulDiv(tokens: Token[], state: { pos: number }): number {
  let left = parseUnary(tokens, state);
  while (state.pos < tokens.length) {
    const tok = tokens[state.pos];
    if (tok.type !== 'op' || (tok.value !== '*' && tok.value !== '/')) break;
    state.pos++;
    const right = parseUnary(tokens, state);
    if (tok.value === '/' && right === 0) return NaN;
    left = tok.value === '*' ? left * right : left / right;
  }
  return left;
}

function parseUnary(tokens: Token[], state: { pos: number }): number {
  if (state.pos < tokens.length) {
    const tok = tokens[state.pos];
    if (tok.type === 'op' && tok.value === '+') {
      state.pos++;
      return parseUnary(tokens, state);
    }
    if (tok.type === 'op' && tok.value === '-') {
      state.pos++;
      return -parseUnary(tokens, state);
    }
  }
  return parsePrimary(tokens, state);
}

function parsePrimary(tokens: Token[], state: { pos: number }): number {
  if (state.pos >= tokens.length) return NaN;
  const tok = tokens[state.pos];
  if (tok.type === 'num') {
    state.pos++;
    return tok.value;
  }
  if (tok.type === 'sqrt') {
    state.pos++;
    const inner = parsePrimary(tokens, state);
    return inner < 0 ? NaN : Math.sqrt(inner);
  }
  if (tok.type === 'lparen') {
    state.pos++;
    const val = parseAddSub(tokens, state);
    if (state.pos >= tokens.length || tokens[state.pos].type !== 'rparen') return NaN;
    state.pos++;
    return val;
  }
  return NaN;
}

/**
 * Generates a clean live KaTeX preview from student text input (e.g., "3pi/4" -> "\dfrac{3\pi}{4}").
 */
export function inputToPreviewTex(rawInput: string): string | null {
  const trimmed = rawInput.trim();
  if (!trimmed) return null;

  // Format simple fractions nicely as \dfrac{num}{den}
  const simpleFrac = trimmed.match(/^([+-]?[^/]+)\/([^/]+)$/);
  if (simpleFrac) {
    const num = simpleFrac[1]
      .trim()
      .replace(/pi|π/gi, '\\pi')
      .replace(/\*/g, '\\cdot ');
    const den = simpleFrac[2]
      .trim()
      .replace(/pi|π/gi, '\\pi')
      .replace(/\*/g, '\\cdot ');
    if (num && den) {
      return `\\dfrac{${num}}{${den}}`;
    }
  }

  return trimmed
    .replace(/pi|π/gi, '\\pi')
    .replace(/√(\d+)/g, '\\sqrt{$1}')
    .replace(/sqrt\(([^)]+)\)/gi, '\\sqrt{$1}')
    .replace(/\*/g, '\\cdot ')
    .replace(/°/g, '^\\circ');
}
