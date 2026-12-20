export type Difficulty = 'basico' | 'intermedio' | 'avanzado';
export type TopicId = 'radians' | 'conversion';

export interface SolutionStep {
  text: string;
  tex?: string;
}

export interface MathExercise {
  id: string;
  topic: TopicId;
  difficulty: Difficulty;
  promptText: string;
  promptTex?: string;
  answerUnit: string;
  inputPlaceholder: string;
  formatHint: string;
  expectedValue: number;
  tolerance: number;
  requirePi?: boolean;
  requireSimplified?: boolean;
  expectedTex: string;
  steps: SolutionStep[];
}

export const RADIANS_EXERCISES: Record<Difficulty, MathExercise[]> = {
  basico: [
    {
      id: 'rad-b-1',
      topic: 'radians',
      difficulty: 'basico',
      promptText:
        'En una circunferencia de radio r = 4 cm, un ángulo central abarca un arco de longitud s = 12 cm. ¿Cuánto mide el ángulo en radianes?',
      promptTex: 'r = 4\\text{ cm}, \\qquad s = 12\\text{ cm}',
      answerUnit: 'rad',
      inputPlaceholder: 'Ej. 3',
      formatHint: 'Introduce un número entero o decimal.',
      expectedValue: 3,
      tolerance: 0.01,
      expectedTex: '3\\text{ rad}',
      steps: [
        {
          text: 'Aplicamos la definición de radián como cociente entre la longitud del arco y el radio:',
          tex: '\\theta = \\dfrac{s}{r}',
        },
        {
          text: 'Sustituimos s = 12 cm y r = 4 cm:',
          tex: '\\theta = \\dfrac{12\\text{ cm}}{4\\text{ cm}} = 3\\text{ rad}',
        },
      ],
    },
    {
      id: 'rad-b-2',
      topic: 'radians',
      difficulty: 'basico',
      promptText:
        'Calcula la longitud del arco s que determina un ángulo central de 2 rad en una circunferencia de radio r = 5 cm.',
      promptTex: 'r = 5\\text{ cm}, \\qquad \\theta = 2\\text{ rad}',
      answerUnit: 'cm',
      inputPlaceholder: 'Ej. 10',
      formatHint: 'Introduce la medida en centímetros.',
      expectedValue: 10,
      tolerance: 0.01,
      expectedTex: '10\\text{ cm}',
      steps: [
        {
          text: 'De la relación fundamental despejamos la longitud del arco:',
          tex: 's = r \\cdot \\theta',
        },
        {
          text: 'Multiplicamos el radio por el ángulo en radianes:',
          tex: 's = 5 \\cdot 2 = 10\\text{ cm}',
        },
      ],
    },
    {
      id: 'rad-b-3',
      topic: 'radians',
      difficulty: 'basico',
      promptText:
        'Un arco de longitud s = 4 cm pertenece a una circunferencia de radio r = 8 cm. ¿Qué ángulo central corresponde en radianes?',
      promptTex: 'r = 8\\text{ cm}, \\qquad s = 4\\text{ cm}',
      answerUnit: 'rad',
      inputPlaceholder: 'Ej. 0,5 o 1/2',
      formatHint: 'Puedes escribir un decimal (0,5) o una fracción (1/2).',
      expectedValue: 0.5,
      tolerance: 0.01,
      expectedTex: '\\dfrac{1}{2} = 0{,}5\\text{ rad}',
      steps: [
        {
          text: 'Dividimos la longitud del arco entre el radio:',
          tex: '\\theta = \\dfrac{s}{r} = \\dfrac{4}{8}',
        },
        {
          text: 'Simplificamos la fracción:',
          tex: '\\theta = \\dfrac{1}{2} = 0{,}5\\text{ rad}',
        },
      ],
    },
    {
      id: 'rad-b-4',
      topic: 'radians',
      difficulty: 'basico',
      promptText:
        '¿Cuántos radianes exactos mide un ángulo llano (media vuelta completa)?',
      answerUnit: 'rad',
      inputPlaceholder: 'Ej. pi',
      formatHint: 'Escribe el resultado exacto usando π (o la palabra pi).',
      expectedValue: Math.PI,
      tolerance: 0.001,
      requirePi: true,
      expectedTex: '\\pi\\text{ rad}',
      steps: [
        {
          text: 'Una circunferencia completa tiene longitud L = 2πr, por lo que equivale a 2π rad.',
          tex: '\\theta_{\\text{completa}} = \\dfrac{2\\pi r}{r} = 2\\pi\\text{ rad}',
        },
        {
          text: 'Media vuelta corresponde a la mitad de 2π:',
          tex: '\\theta_{\\text{llano}} = \\dfrac{2\\pi}{2} = \\pi\\text{ rad}',
        },
      ],
    },
    {
      id: 'rad-b-5',
      topic: 'radians',
      difficulty: 'basico',
      promptText:
        '¿Cuántos radianes exactos mide un ángulo recto (un cuarto de circunferencia)?',
      answerUnit: 'rad',
      inputPlaceholder: 'Ej. pi/2',
      formatHint: 'Escribe la fracción exacta con π (ej. pi/2).',
      expectedValue: Math.PI / 2,
      tolerance: 0.001,
      requirePi: true,
      requireSimplified: true,
      expectedTex: '\\dfrac{\\pi}{2}\\text{ rad}',
      steps: [
        {
          text: 'Una vuelta completa mide 2π rad; un cuarto de vuelta es la cuarta parte:',
          tex: '\\theta = \\dfrac{2\\pi}{4}',
        },
        {
          text: 'Simplificamos dividiendo numerador y denominador entre 2:',
          tex: '\\theta = \\dfrac{\\pi}{2}\\text{ rad}',
        },
      ],
    },
    {
      id: 'rad-b-6',
      topic: 'radians',
      difficulty: 'basico',
      promptText:
        'En una circunferencia de radio r = 3 cm se traza un ángulo central de 4 rad. ¿Cuál es la longitud del arco s?',
      promptTex: 'r = 3\\text{ cm}, \\qquad \\theta = 4\\text{ rad}',
      answerUnit: 'cm',
      inputPlaceholder: 'Ej. 12',
      formatHint: 'Introduce la medida en centímetros.',
      expectedValue: 12,
      tolerance: 0.01,
      expectedTex: '12\\text{ cm}',
      steps: [
        {
          text: 'Usamos la fórmula de la longitud del arco:',
          tex: 's = r \\cdot \\theta',
        },
        {
          text: 'Sustituimos r = 3 cm y θ = 4 rad:',
          tex: 's = 3 \\cdot 4 = 12\\text{ cm}',
        },
      ],
    },
  ],
  intermedio: [
    {
      id: 'rad-i-1',
      topic: 'radians',
      difficulty: 'intermedio',
      promptText:
        'Calcula la longitud exacta del arco (en función de π) para un radio r = 6 cm y un ángulo central de π/3 rad.',
      promptTex: 'r = 6\\text{ cm}, \\qquad \\theta = \\dfrac{\\pi}{3}\\text{ rad}',
      answerUnit: 'cm',
      inputPlaceholder: 'Ej. 2pi',
      formatHint: 'Expresa el resultado exacto usando π (ej. 2pi).',
      expectedValue: 2 * Math.PI,
      tolerance: 0.001,
      requirePi: true,
      expectedTex: '2\\pi\\text{ cm}',
      steps: [
        {
          text: 'Multiplicamos el radio por el ángulo en radianes:',
          tex: 's = r \\cdot \\theta = 6 \\cdot \\dfrac{\\pi}{3}',
        },
        {
          text: 'Dividimos 6 entre 3:',
          tex: 's = 2\\pi\\text{ cm} \\approx 6{,}28\\text{ cm}',
        },
      ],
    },
    {
      id: 'rad-i-2',
      topic: 'radians',
      difficulty: 'intermedio',
      promptText:
        'Un arco mide s = 14 cm y subtiende un ángulo central de θ = 3,5 rad. ¿Cuánto mide el radio r de la circunferencia?',
      promptTex: 's = 14\\text{ cm}, \\qquad \\theta = 3{,}5\\text{ rad}',
      answerUnit: 'cm',
      inputPlaceholder: 'Ej. 4',
      formatHint: 'Introduce el valor numérico del radio.',
      expectedValue: 4,
      tolerance: 0.01,
      expectedTex: '4\\text{ cm}',
      steps: [
        {
          text: 'Despejamos el radio r en la fórmula s = r · θ:',
          tex: 'r = \\dfrac{s}{\\theta}',
        },
        {
          text: 'Sustituimos los datos y dividimos:',
          tex: 'r = \\dfrac{14}{3{,}5} = 4\\text{ cm}',
        },
      ],
    },
    {
      id: 'rad-i-3',
      topic: 'radians',
      difficulty: 'intermedio',
      promptText:
        'Halla la longitud exacta del arco (en función de π) correspondiente a un radio r = 12 cm y un ángulo central de 3π/4 rad.',
      promptTex: 'r = 12\\text{ cm}, \\qquad \\theta = \\dfrac{3\\pi}{4}\\text{ rad}',
      answerUnit: 'cm',
      inputPlaceholder: 'Ej. 9pi',
      formatHint: 'Expresa el resultado exacto con π.',
      expectedValue: 9 * Math.PI,
      tolerance: 0.001,
      requirePi: true,
      expectedTex: '9\\pi\\text{ cm}',
      steps: [
        {
          text: 'Aplicamos s = r · θ con los valores dados:',
          tex: 's = 12 \\cdot \\dfrac{3\\pi}{4}',
        },
        {
          text: 'Simplificamos 12 / 4 = 3 y multiplicamos por 3π:',
          tex: 's = 3 \\cdot 3\\pi = 9\\pi\\text{ cm}',
        },
      ],
    },
    {
      id: 'rad-i-4',
      topic: 'radians',
      difficulty: 'intermedio',
      promptText:
        '¿Qué ángulo exacto en radianes describe la aguja del minutero de un reloj al transcurrir 20 minutos?',
      promptTex: 't = 20\\text{ min de } 60\\text{ min}',
      answerUnit: 'rad',
      inputPlaceholder: 'Ej. 2pi/3',
      formatHint: 'Escribe una fracción simplificada de π.',
      expectedValue: (2 * Math.PI) / 3,
      tolerance: 0.001,
      requirePi: true,
      requireSimplified: true,
      expectedTex: '\\dfrac{2\\pi}{3}\\text{ rad}',
      steps: [
        {
          text: 'El minutero completa una vuelta (2π rad) en 60 minutos. En 20 minutos recorre:',
          tex: '\\dfrac{20}{60} = \\dfrac{1}{3}\\text{ de vuelta}',
        },
        {
          text: 'Multiplicamos esa fracción por la vuelta completa (2π rad):',
          tex: '\\theta = \\dfrac{1}{3} \\cdot 2\\pi = \\dfrac{2\\pi}{3}\\text{ rad}',
        },
      ],
    },
    {
      id: 'rad-i-5',
      topic: 'radians',
      difficulty: 'intermedio',
      promptText:
        'En una circunferencia de radio r = 10 cm, un arco mide s = 5π cm. Halla la medida exacta del ángulo central en radianes.',
      promptTex: 'r = 10\\text{ cm}, \\qquad s = 5\\pi\\text{ cm}',
      answerUnit: 'rad',
      inputPlaceholder: 'Ej. pi/2',
      formatHint: 'Escribe una fracción simplificada de π.',
      expectedValue: Math.PI / 2,
      tolerance: 0.001,
      requirePi: true,
      requireSimplified: true,
      expectedTex: '\\dfrac{\\pi}{2}\\text{ rad}',
      steps: [
        {
          text: 'Aplicamos la definición de radián:',
          tex: '\\theta = \\dfrac{s}{r} = \\dfrac{5\\pi}{10}',
        },
        {
          text: 'Dividimos numerador y denominador entre 5:',
          tex: '\\theta = \\dfrac{\\pi}{2}\\text{ rad}',
        },
      ],
    },
    {
      id: 'rad-i-6',
      topic: 'radians',
      difficulty: 'intermedio',
      promptText:
        'Un péndulo de longitud r = 15 cm recorre un arco de s = 18 cm. ¿Qué ángulo en radianes ha barrido?',
      promptTex: 'r = 15\\text{ cm}, \\qquad s = 18\\text{ cm}',
      answerUnit: 'rad',
      inputPlaceholder: 'Ej. 1,2 o 6/5',
      formatHint: 'Puedes escribir el decimal exacto (1,2) o la fracción (6/5).',
      expectedValue: 1.2,
      tolerance: 0.01,
      expectedTex: '\\dfrac{6}{5} = 1{,}2\\text{ rad}',
      steps: [
        {
          text: 'El extremo del péndulo traza un arco de circunferencia de radio r = 15 cm:',
          tex: '\\theta = \\dfrac{s}{r} = \\dfrac{18}{15}',
        },
        {
          text: 'Simplificamos dividiendo entre 3:',
          tex: '\\theta = \\dfrac{6}{5} = 1{,}2\\text{ rad}',
        },
      ],
    },
  ],
  avanzado: [
    {
      id: 'rad-a-1',
      topic: 'radians',
      difficulty: 'avanzado',
      promptText:
        'Un sector circular tiene radio r = 5 cm y ángulo central θ = 2,4 rad. Calcula el perímetro total del sector (dos radios más el arco).',
      promptTex: 'r = 5\\text{ cm}, \\quad \\theta = 2{,}4\\text{ rad}, \\quad P = 2r + s',
      answerUnit: 'cm',
      inputPlaceholder: 'Ej. 22',
      formatHint: 'Introduce el perímetro total en centímetros.',
      expectedValue: 22,
      tolerance: 0.01,
      expectedTex: '22\\text{ cm}',
      steps: [
        {
          text: 'Primero calculamos la longitud del arco s:',
          tex: 's = r \\cdot \\theta = 5 \\cdot 2{,}4 = 12\\text{ cm}',
        },
        {
          text: 'Sumamos los dos radios que cierran el sector circular:',
          tex: 'P = 2r + s = 2(5) + 12 = 10 + 12 = 22\\text{ cm}',
        },
      ],
    },
    {
      id: 'rad-a-2',
      topic: 'radians',
      difficulty: 'avanzado',
      promptText:
        'Reduce el ángulo θ = 17π/6 rad a su ángulo equivalente en la primera vuelta [0, 2π).',
      promptTex: '\\theta = \\dfrac{17\\pi}{6}\\text{ rad} \\;\\longrightarrow\\; \\theta_0 \\in [0,\\, 2\\pi)',
      answerUnit: 'rad',
      inputPlaceholder: 'Ej. 5pi/6',
      formatHint: 'Escribe una fracción simplificada de π entre 0 y 2π.',
      expectedValue: (5 * Math.PI) / 6,
      tolerance: 0.001,
      requirePi: true,
      requireSimplified: true,
      expectedTex: '\\dfrac{5\\pi}{6}\\text{ rad}',
      steps: [
        {
          text: 'Expresamos una vuelta completa 2π con denominador 6:',
          tex: '2\\pi = \\dfrac{12\\pi}{6}',
        },
        {
          text: 'Restamos una vuelta completa para quedarnos en [0, 2π):',
          tex: '\\dfrac{17\\pi}{6} - \\dfrac{12\\pi}{6} = \\dfrac{5\\pi}{6}\\text{ rad}',
        },
      ],
    },
    {
      id: 'rad-a-3',
      topic: 'radians',
      difficulty: 'avanzado',
      promptText:
        'Una rueda de radio r = 25 cm gira un ángulo de 8π/5 rad. ¿Qué distancia exacta (en función de π) recorre un punto de su borde?',
      promptTex: 'r = 25\\text{ cm}, \\qquad \\theta = \\dfrac{8\\pi}{5}\\text{ rad}',
      answerUnit: 'cm',
      inputPlaceholder: 'Ej. 40pi',
      formatHint: 'Expresa la distancia exacta con π.',
      expectedValue: 40 * Math.PI,
      tolerance: 0.001,
      requirePi: true,
      expectedTex: '40\\pi\\text{ cm}',
      steps: [
        {
          text: 'La distancia recorrida coincide con la longitud del arco s = r · θ:',
          tex: 's = 25 \\cdot \\dfrac{8\\pi}{5}',
        },
        {
          text: 'Dividimos 25 entre 5 y multiplicamos:',
          tex: 's = 5 \\cdot 8\\pi = 40\\pi\\text{ cm}',
        },
      ],
    },
    {
      id: 'rad-a-4',
      topic: 'radians',
      difficulty: 'avanzado',
      promptText:
        'El perímetro total de un sector circular de radio r = 6 cm es P = 21 cm. Calcula la medida de su ángulo central en radianes.',
      promptTex: 'r = 6\\text{ cm}, \\qquad P = 2r + s = 21\\text{ cm}',
      answerUnit: 'rad',
      inputPlaceholder: 'Ej. 1,5 o 3/2',
      formatHint: 'Escribe un decimal exacto o una fracción.',
      expectedValue: 1.5,
      tolerance: 0.01,
      expectedTex: '\\dfrac{3}{2} = 1{,}5\\text{ rad}',
      steps: [
        {
          text: 'Restamos los dos radios al perímetro para obtener el arco s:',
          tex: 's = P - 2r = 21 - 2(6) = 9\\text{ cm}',
        },
        {
          text: 'Aplicamos θ = s / r:',
          tex: '\\theta = \\dfrac{9}{6} = \\dfrac{3}{2} = 1{,}5\\text{ rad}',
        },
      ],
    },
    {
      id: 'rad-a-5',
      topic: 'radians',
      difficulty: 'avanzado',
      promptText:
        'Un arco de longitud s = 4π cm corresponde a un ángulo central de 2π/5 rad. ¿Cuál es el radio r de la circunferencia?',
      promptTex: 's = 4\\pi\\text{ cm}, \\qquad \\theta = \\dfrac{2\\pi}{5}\\text{ rad}',
      answerUnit: 'cm',
      inputPlaceholder: 'Ej. 10',
      formatHint: 'Introduce el valor numérico del radio.',
      expectedValue: 10,
      tolerance: 0.01,
      expectedTex: '10\\text{ cm}',
      steps: [
        {
          text: 'Despejamos el radio r = s / θ:',
          tex: 'r = \\dfrac{4\\pi}{\\dfrac{2\\pi}{5}}',
        },
        {
          text: 'Multiplicamos por el inverso de la fracción y cancelamos π:',
          tex: 'r = 4\\cancel{\\pi} \\cdot \\dfrac{5}{2\\cancel{\\pi}} = \\dfrac{20}{2} = 10\\text{ cm}',
        },
      ],
    },
    {
      id: 'rad-a-6',
      topic: 'radians',
      difficulty: 'avanzado',
      promptText:
        'Reduce el ángulo θ = 23π/4 rad a su ángulo equivalente en la primera vuelta [0, 2π).',
      promptTex: '\\theta = \\dfrac{23\\pi}{4}\\text{ rad} \\;\\longrightarrow\\; \\theta_0 \\in [0,\\, 2\\pi)',
      answerUnit: 'rad',
      inputPlaceholder: 'Ej. 7pi/4',
      formatHint: 'Escribe una fracción simplificada de π.',
      expectedValue: (7 * Math.PI) / 4,
      tolerance: 0.001,
      requirePi: true,
      requireSimplified: true,
      expectedTex: '\\dfrac{7\\pi}{4}\\text{ rad}',
      steps: [
        {
          text: 'Cada vuelta completa 2π equivale a 8π/4. Buscamos cuántas vueltas completas caben en 23π/4:',
          tex: '23 = 2 \\cdot 8 + 7 \\implies 2\\text{ vueltas completas } (4\\pi = \\dfrac{16\\pi}{4})',
        },
        {
          text: 'Restamos esas 2 vueltas completas:',
          tex: '\\dfrac{23\\pi}{4} - \\dfrac{16\\pi}{4} = \\dfrac{7\\pi}{4}\\text{ rad}',
        },
      ],
    },
  ],
};

export const CONVERSION_EXERCISES: Record<Difficulty, MathExercise[]> = {
  basico: [
    {
      id: 'conv-b-1',
      topic: 'conversion',
      difficulty: 'basico',
      promptText: 'Expresa el ángulo de 60° en radianes exactos (en función de π).',
      promptTex: '60^\\circ \\;\\longrightarrow\\; \\text{radianes}',
      answerUnit: 'rad',
      inputPlaceholder: 'Ej. pi/3',
      formatHint: 'Escribe la fracción simplificada usando π (ej. pi/3).',
      expectedValue: Math.PI / 3,
      tolerance: 0.001,
      requirePi: true,
      requireSimplified: true,
      expectedTex: '\\dfrac{\\pi}{3}\\text{ rad}',
      steps: [
        {
          text: 'Multiplicamos por el factor de conversión π / 180°:',
          tex: '60^\\circ \\cdot \\dfrac{\\pi}{180^\\circ} = \\dfrac{60\\pi}{180}',
        },
        {
          text: 'Simplificamos dividiendo numerador y denominador entre 60:',
          tex: '\\dfrac{60 \\div 60}{180 \\div 60}\\pi = \\dfrac{\\pi}{3}\\text{ rad}',
        },
      ],
    },
    {
      id: 'conv-b-2',
      topic: 'conversion',
      difficulty: 'basico',
      promptText: 'Convierte π/4 rad a grados sexagesimales.',
      promptTex: '\\dfrac{\\pi}{4}\\text{ rad} \\;\\longrightarrow\\; \\text{grados}',
      answerUnit: '°',
      inputPlaceholder: 'Ej. 45',
      formatHint: 'Introduce el valor en grados.',
      expectedValue: 45,
      tolerance: 0.01,
      expectedTex: '45^\\circ',
      steps: [
        {
          text: 'Multiplicamos por el factor de conversión 180° / π:',
          tex: '\\dfrac{\\cancel{\\pi}}{4} \\cdot \\dfrac{180^\\circ}{\\cancel{\\pi}} = \\dfrac{180^\\circ}{4}',
        },
        {
          text: 'Realizamos la división:',
          tex: '\\dfrac{180^\\circ}{4} = 45^\\circ',
        },
      ],
    },
    {
      id: 'conv-b-3',
      topic: 'conversion',
      difficulty: 'basico',
      promptText: 'Expresa el ángulo de 90° en radianes exactos.',
      promptTex: '90^\\circ \\;\\longrightarrow\\; \\text{radianes}',
      answerUnit: 'rad',
      inputPlaceholder: 'Ej. pi/2',
      formatHint: 'Escribe la fracción simplificada con π.',
      expectedValue: Math.PI / 2,
      tolerance: 0.001,
      requirePi: true,
      requireSimplified: true,
      expectedTex: '\\dfrac{\\pi}{2}\\text{ rad}',
      steps: [
        {
          text: 'Multiplicamos por π / 180°:',
          tex: '90^\\circ \\cdot \\dfrac{\\pi}{180^\\circ} = \\dfrac{90\\pi}{180}',
        },
        {
          text: 'Simplificamos dividiendo entre 90:',
          tex: '\\dfrac{\\pi}{2}\\text{ rad}',
        },
      ],
    },
    {
      id: 'conv-b-4',
      topic: 'conversion',
      difficulty: 'basico',
      promptText: 'Convierte 2π/3 rad a grados sexagesimales.',
      promptTex: '\\dfrac{2\\pi}{3}\\text{ rad} \\;\\longrightarrow\\; \\text{grados}',
      answerUnit: '°',
      inputPlaceholder: 'Ej. 120',
      formatHint: 'Introduce el valor en grados.',
      expectedValue: 120,
      tolerance: 0.01,
      expectedTex: '120^\\circ',
      steps: [
        {
          text: 'Multiplicamos por 180° / π y cancelamos π:',
          tex: '\\dfrac{2\\cancel{\\pi}}{3} \\cdot \\dfrac{180^\\circ}{\\cancel{\\pi}} = \\dfrac{2 \\cdot 180^\\circ}{3}',
        },
        {
          text: 'Dividimos 180° / 3 = 60° y multiplicamos por 2:',
          tex: '2 \\cdot 60^\\circ = 120^\\circ',
        },
      ],
    },
    {
      id: 'conv-b-5',
      topic: 'conversion',
      difficulty: 'basico',
      promptText: 'Expresa el ángulo de 30° en radianes exactos.',
      promptTex: '30^\\circ \\;\\longrightarrow\\; \\text{radianes}',
      answerUnit: 'rad',
      inputPlaceholder: 'Ej. pi/6',
      formatHint: 'Escribe la fracción simplificada usando π.',
      expectedValue: Math.PI / 6,
      tolerance: 0.001,
      requirePi: true,
      requireSimplified: true,
      expectedTex: '\\dfrac{\\pi}{6}\\text{ rad}',
      steps: [
        {
          text: 'Aplicamos el factor de conversión:',
          tex: '30^\\circ \\cdot \\dfrac{\\pi}{180^\\circ} = \\dfrac{30\\pi}{180}',
        },
        {
          text: 'Simplificamos dividiendo entre 30:',
          tex: '\\dfrac{\\pi}{6}\\text{ rad}',
        },
      ],
    },
    {
      id: 'conv-b-6',
      topic: 'conversion',
      difficulty: 'basico',
      promptText: 'Convierte 3π/2 rad a grados sexagesimales.',
      promptTex: '\\dfrac{3\\pi}{2}\\text{ rad} \\;\\longrightarrow\\; \\text{grados}',
      answerUnit: '°',
      inputPlaceholder: 'Ej. 270',
      formatHint: 'Introduce el valor en grados.',
      expectedValue: 270,
      tolerance: 0.01,
      expectedTex: '270^\\circ',
      steps: [
        {
          text: 'Sustituimos π rad por 180° mediante el factor de conversión:',
          tex: '\\dfrac{3\\cancel{\\pi}}{2} \\cdot \\dfrac{180^\\circ}{\\cancel{\\pi}} = 3 \\cdot \\dfrac{180^\\circ}{2}',
        },
        {
          text: 'Calculamos el producto:',
          tex: '3 \\cdot 90^\\circ = 270^\\circ',
        },
      ],
    },
  ],
  intermedio: [
    {
      id: 'conv-i-1',
      topic: 'conversion',
      difficulty: 'intermedio',
      promptText: 'Pasa 135° a radianes expresando el resultado como fracción irreducible de π.',
      promptTex: '135^\\circ \\;\\longrightarrow\\; \\text{radianes}',
      answerUnit: 'rad',
      inputPlaceholder: 'Ej. 3pi/4',
      formatHint: 'Usa π (o pi) y simplifica la fracción al máximo.',
      expectedValue: (3 * Math.PI) / 4,
      tolerance: 0.001,
      requirePi: true,
      requireSimplified: true,
      expectedTex: '\\dfrac{3\\pi}{4}\\text{ rad}',
      steps: [
        {
          text: 'Multiplicamos por π / 180°:',
          tex: '135^\\circ \\cdot \\dfrac{\\pi}{180^\\circ} = \\dfrac{135\\pi}{180}',
        },
        {
          text: 'El máximo común divisor de 135 y 180 es 45. Dividimos ambos entre 45:',
          tex: '\\dfrac{135 \\div 45}{180 \\div 45}\\pi = \\dfrac{3\\pi}{4}\\text{ rad}',
        },
      ],
    },
    {
      id: 'conv-i-2',
      topic: 'conversion',
      difficulty: 'intermedio',
      promptText: 'Convierte 5π/6 rad a grados sexagesimales.',
      promptTex: '\\dfrac{5\\pi}{6}\\text{ rad} \\;\\longrightarrow\\; \\text{grados}',
      answerUnit: '°',
      inputPlaceholder: 'Ej. 150',
      formatHint: 'Introduce el número en grados.',
      expectedValue: 150,
      tolerance: 0.01,
      expectedTex: '150^\\circ',
      steps: [
        {
          text: 'Multiplicamos por 180° / π:',
          tex: '\\dfrac{5\\cancel{\\pi}}{6} \\cdot \\dfrac{180^\\circ}{\\cancel{\\pi}} = 5 \\cdot \\dfrac{180^\\circ}{6}',
        },
        {
          text: 'Como 180° / 6 = 30°:',
          tex: '5 \\cdot 30^\\circ = 150^\\circ',
        },
      ],
    },
    {
      id: 'conv-i-3',
      topic: 'conversion',
      difficulty: 'intermedio',
      promptText: 'Pasa 210° a radianes exactos en función de π.',
      promptTex: '210^\\circ \\;\\longrightarrow\\; \\text{radianes}',
      answerUnit: 'rad',
      inputPlaceholder: 'Ej. 7pi/6',
      formatHint: 'Escribe la fracción simplificada de π.',
      expectedValue: (7 * Math.PI) / 6,
      tolerance: 0.001,
      requirePi: true,
      requireSimplified: true,
      expectedTex: '\\dfrac{7\\pi}{6}\\text{ rad}',
      steps: [
        {
          text: 'Planteamos el factor de conversión:',
          tex: '210^\\circ \\cdot \\dfrac{\\pi}{180^\\circ} = \\dfrac{210\\pi}{180}',
        },
        {
          text: 'Dividimos numerador y denominador entre mcd(210, 180) = 30:',
          tex: '\\dfrac{210 \\div 30}{180 \\div 30}\\pi = \\dfrac{7\\pi}{6}\\text{ rad}',
        },
      ],
    },
    {
      id: 'conv-i-4',
      topic: 'conversion',
      difficulty: 'intermedio',
      promptText: 'Convierte 7π/4 rad a grados sexagesimales.',
      promptTex: '\\dfrac{7\\pi}{4}\\text{ rad} \\;\\longrightarrow\\; \\text{grados}',
      answerUnit: '°',
      inputPlaceholder: 'Ej. 315',
      formatHint: 'Introduce el valor en grados.',
      expectedValue: 315,
      tolerance: 0.01,
      expectedTex: '315^\\circ',
      steps: [
        {
          text: 'Aplicamos el factor 180° / π:',
          tex: '\\dfrac{7\\cancel{\\pi}}{4} \\cdot \\dfrac{180^\\circ}{\\cancel{\\pi}} = 7 \\cdot \\dfrac{180^\\circ}{4}',
        },
        {
          text: 'Calculamos 7 · 45°:',
          tex: '7 \\cdot 45^\\circ = 315^\\circ',
        },
      ],
    },
    {
      id: 'conv-i-5',
      topic: 'conversion',
      difficulty: 'intermedio',
      promptText: 'Expresa 75° en radianes exactos como fracción simplificada de π.',
      promptTex: '75^\\circ \\;\\longrightarrow\\; \\text{radianes}',
      answerUnit: 'rad',
      inputPlaceholder: 'Ej. 5pi/12',
      formatHint: 'Escribe la fracción irreducible con π.',
      expectedValue: (5 * Math.PI) / 12,
      tolerance: 0.001,
      requirePi: true,
      requireSimplified: true,
      expectedTex: '\\dfrac{5\\pi}{12}\\text{ rad}',
      steps: [
        {
          text: 'Multiplicamos por π / 180°:',
          tex: '75^\\circ \\cdot \\dfrac{\\pi}{180^\\circ} = \\dfrac{75\\pi}{180}',
        },
        {
          text: 'Dividimos numerador y denominador entre mcd(75, 180) = 15:',
          tex: '\\dfrac{75 \\div 15}{180 \\div 15}\\pi = \\dfrac{5\\pi}{12}\\text{ rad}',
        },
      ],
    },
    {
      id: 'conv-i-6',
      topic: 'conversion',
      difficulty: 'intermedio',
      promptText: 'Convierte 11π/6 rad a grados sexagesimales.',
      promptTex: '\\dfrac{11\\pi}{6}\\text{ rad} \\;\\longrightarrow\\; \\text{grados}',
      answerUnit: '°',
      inputPlaceholder: 'Ej. 330',
      formatHint: 'Introduce el valor en grados.',
      expectedValue: 330,
      tolerance: 0.01,
      expectedTex: '330^\\circ',
      steps: [
        {
          text: 'Multiplicamos por 180° / π:',
          tex: '\\dfrac{11\\cancel{\\pi}}{6} \\cdot \\dfrac{180^\\circ}{\\cancel{\\pi}} = 11 \\cdot \\dfrac{180^\\circ}{6}',
        },
        {
          text: 'Multiplicamos 11 por 30°:',
          tex: '11 \\cdot 30^\\circ = 330^\\circ',
        },
      ],
    },
  ],
  avanzado: [
    {
      id: 'conv-a-1',
      topic: 'conversion',
      difficulty: 'avanzado',
      promptText: 'Convierte el ángulo negativo −135° a radianes exactos.',
      promptTex: '-135^\\circ \\;\\longrightarrow\\; \\text{radianes}',
      answerUnit: 'rad',
      inputPlaceholder: 'Ej. -3pi/4',
      formatHint: 'Conserva el signo negativo y simplifica la fracción de π.',
      expectedValue: (-3 * Math.PI) / 4,
      tolerance: 0.001,
      requirePi: true,
      requireSimplified: true,
      expectedTex: '-\\dfrac{3\\pi}{4}\\text{ rad}',
      steps: [
        {
          text: 'Aplicamos el factor de conversión conservando el signo negativo (sentido horario):',
          tex: '-135^\\circ \\cdot \\dfrac{\\pi}{180^\\circ} = -\\dfrac{135\\pi}{180}',
        },
        {
          text: 'Dividimos numerador y denominador entre 45:',
          tex: '-\\dfrac{3\\pi}{4}\\text{ rad}',
        },
      ],
    },
    {
      id: 'conv-a-2',
      topic: 'conversion',
      difficulty: 'avanzado',
      promptText: 'Convierte 7π/3 rad (más de una vuelta) a grados sexagesimales.',
      promptTex: '\\dfrac{7\\pi}{3}\\text{ rad} \\;\\longrightarrow\\; \\text{grados}',
      answerUnit: '°',
      inputPlaceholder: 'Ej. 420',
      formatHint: 'Introduce el ángulo total en grados (mayor que 360°).',
      expectedValue: 420,
      tolerance: 0.01,
      expectedTex: '420^\\circ',
      steps: [
        {
          text: 'Multiplicamos por 180° / π:',
          tex: '\\dfrac{7\\cancel{\\pi}}{3} \\cdot \\dfrac{180^\\circ}{\\cancel{\\pi}} = 7 \\cdot \\dfrac{180^\\circ}{3}',
        },
        {
          text: 'Operamos 7 · 60°:',
          tex: '7 \\cdot 60^\\circ = 420^\\circ',
        },
      ],
    },
    {
      id: 'conv-a-3',
      topic: 'conversion',
      difficulty: 'avanzado',
      promptText: 'Expresa 405° en radianes exactos como fracción irreducible de π.',
      promptTex: '405^\\circ \\;\\longrightarrow\\; \\text{radianes}',
      answerUnit: 'rad',
      inputPlaceholder: 'Ej. 9pi/4',
      formatHint: 'Escribe la fracción simplificada de π.',
      expectedValue: (9 * Math.PI) / 4,
      tolerance: 0.001,
      requirePi: true,
      requireSimplified: true,
      expectedTex: '\\dfrac{9\\pi}{4}\\text{ rad}',
      steps: [
        {
          text: 'Multiplicamos por π / 180°:',
          tex: '405^\\circ \\cdot \\dfrac{\\pi}{180^\\circ} = \\dfrac{405\\pi}{180}',
        },
        {
          text: 'Dividimos numerador y denominador entre mcd(405, 180) = 45:',
          tex: '\\dfrac{405 \\div 45}{180 \\div 45}\\pi = \\dfrac{9\\pi}{4}\\text{ rad}',
        },
      ],
    },
    {
      id: 'conv-a-4',
      topic: 'conversion',
      difficulty: 'avanzado',
      promptText: 'Convierte −5π/4 rad a grados sexagesimales.',
      promptTex: '-\\dfrac{5\\pi}{4}\\text{ rad} \\;\\longrightarrow\\; \\text{grados}',
      answerUnit: '°',
      inputPlaceholder: 'Ej. -225',
      formatHint: 'Conserva el signo negativo.',
      expectedValue: -225,
      tolerance: 0.01,
      expectedTex: '-225^\\circ',
      steps: [
        {
          text: 'Aplicamos el factor 180° / π:',
          tex: '-\\dfrac{5\\cancel{\\pi}}{4} \\cdot \\dfrac{180^\\circ}{\\cancel{\\pi}} = -5 \\cdot \\dfrac{180^\\circ}{4}',
        },
        {
          text: 'Calculamos −5 · 45°:',
          tex: '-5 \\cdot 45^\\circ = -225^\\circ',
        },
      ],
    },
    {
      id: 'conv-a-5',
      topic: 'conversion',
      difficulty: 'avanzado',
      promptText:
        'Pasa 1,5 rad a grados decimales redondeando a dos cifras decimales.',
      promptTex: '1{,}5\\text{ rad} \\;\\longrightarrow\\; \\text{grados (redondeo a 2 decimales)}',
      answerUnit: '°',
      inputPlaceholder: 'Ej. 85,94',
      formatHint: 'Usa π ≈ 3,1416 y redondea a dos decimales (ej. 85,94).',
      expectedValue: (1.5 * 180) / Math.PI,
      tolerance: 0.06,
      expectedTex: '85{,}94^\\circ',
      steps: [
        {
          text: 'Multiplicamos 1,5 rad por el factor 180° / π:',
          tex: '1{,}5 \\cdot \\dfrac{180^\\circ}{\\pi} = \\dfrac{270^\\circ}{\\pi}',
        },
        {
          text: 'Dividimos entre π ≈ 3,14159 y redondeamos a centésimas:',
          tex: '\\dfrac{270^\\circ}{3{,}14159\\ldots} \\approx 85{,}94^\\circ',
        },
      ],
    },
    {
      id: 'conv-a-6',
      topic: 'conversion',
      difficulty: 'avanzado',
      promptText:
        'Expresa el ángulo sexagesimal 22° 30\' en radianes exactos en función de π.',
      promptTex: "22^\\circ\\ 30' \\;\\longrightarrow\\; \\text{radianes}",
      answerUnit: 'rad',
      inputPlaceholder: 'Ej. pi/8',
      formatHint: 'Pasa primero los minutos a grados decimales y simplifica con π.',
      expectedValue: Math.PI / 8,
      tolerance: 0.001,
      requirePi: true,
      requireSimplified: true,
      expectedTex: '\\dfrac{\\pi}{8}\\text{ rad}',
      steps: [
        {
          text: 'Convertimos 30 minutos a grados dividiendo entre 60:',
          tex: "22^\\circ\\ 30' = 22^\\circ + \\dfrac{30}{60}^\\circ = 22{,}5^\\circ = \\dfrac{45^\\circ}{2}",
        },
        {
          text: 'Multiplicamos por π / 180° y simplificamos:',
          tex: '\\dfrac{45^\\circ}{2} \\cdot \\dfrac{\\pi}{180^\\circ} = \\dfrac{45\\pi}{360} = \\dfrac{\\pi}{8}\\text{ rad}',
        },
      ],
    },
  ],
};
