import { useState, useEffect, useRef, useCallback } from "react";

// ─── Curriculum Data ───
const CURRICULUM = [
  {
    id: "numeros-reales",
    title: "Números Reales y Recta Numérica",
    icon: "📐",
    color: "#3B82F6",
    difficulty: 1,
    theory: `Los números reales son TODOS los números que puedes imaginar en una línea recta infinita.

🔑 Idea clave: Imagina una regla infinita. Cada punto de esa regla es un número real.

Los números reales incluyen:
• Naturales (ℕ): 1, 2, 3, 4... (los que usas para contar)
• Enteros (ℤ): ...-3, -2, -1, 0, 1, 2, 3... (naturales + negativos + cero)
• Racionales (ℚ): fracciones como 1/2, 3/4, -7/3 (cualquier división exacta)
• Irracionales (ℚ'): números como √2, π (decimales infinitos sin patrón)

📏 La Recta Numérica:
Es una línea horizontal donde el 0 está al centro, los positivos a la derecha y los negativos a la izquierda. Cada número real tiene su lugar exacto.

📦 Intervalos (subconjuntos de ℝ):
Son "pedazos" de la recta numérica. Por ejemplo:
• [2, 5] = todos los números desde 2 hasta 5, incluyendo 2 y 5
• (2, 5) = todos los números entre 2 y 5, SIN incluir 2 ni 5
• [2, 5) = incluye el 2 pero NO el 5

El corchete [ ] significa "incluido", el paréntesis ( ) significa "excluido".`,
    exercises: [
      {
        question: "¿A qué conjunto numérico pertenece el número -3?",
        options: ["Solo Naturales (ℕ)", "Enteros (ℤ) y Reales (ℝ)", "Solo Racionales (ℚ)", "Irracionales (ℚ')"],
        correct: 1,
        hint: "-3 es un número negativo. ¿Los naturales incluyen negativos?",
        explanation: "-3 es un número entero (ℤ) porque los enteros incluyen negativos, cero y positivos. Y como todo entero también es real, pertenece a ℤ y ℝ."
      },
      {
        question: "El intervalo [1, 4) incluye:",
        options: ["El 1 y el 4", "El 1 pero NO el 4", "Ni el 1 ni el 4", "Solo el 4"],
        correct: 1,
        hint: "Recuerda: corchete [ ] = incluido, paréntesis ( ) = excluido",
        explanation: "El corchete en [1 significa que el 1 SÍ está incluido. El paréntesis en 4) significa que el 4 NO está incluido."
      },
      {
        question: "¿Cuál de estos es un número irracional?",
        options: ["3/4", "√2", "-5", "0.25"],
        correct: 1,
        hint: "Un irracional no se puede escribir como fracción exacta",
        explanation: "√2 = 1.41421356... tiene infinitos decimales sin patrón repetitivo, no se puede expresar como fracción."
      },
      {
        question: "Si A = [-3, 10) y B = [-1, 12], ¿cuál es A ∩ B?",
        options: ["[-3, 12]", "[-1, 10)", "[-3, 10)", "[-1, 12]"],
        correct: 1,
        hint: "La intersección es donde ambos intervalos se superponen.",
        explanation: "La intersección empieza en -1 (el mayor inicio) y termina en 10 sin incluirlo (el menor final): [-1, 10)."
      }
    ]
  },
  {
    id: "logica-proposicional",
    title: "Lógica Proposicional",
    icon: "🧠",
    color: "#8B5CF6",
    difficulty: 2,
    theory: `La lógica proposicional estudia frases que son Verdaderas o Falsas.

🔑 ¿Qué es una proposición?
Una frase que puedes decir "es verdadera" o "es falsa", nunca las dos.

Ejemplos:
✅ "Marzo tiene 31 días" → es proposición (Verdadera)
✅ "2 + 2 = 5" → es proposición (Falsa)
❌ "¿Qué hora es?" → NO es proposición (es pregunta)

🔗 Conectivos lógicos:

1. Conjunción (∧) = "Y"
   p ∧ q es Verdadera SOLO si ambas son Verdaderas

2. Disyunción (∨) = "O"
   p ∨ q es Falsa SOLO si ambas son Falsas

3. Implicación (→) = "Si... entonces..."
   p → q es Falsa SOLO cuando p es V y q es F
   ⚡ Truco: la promesa solo se rompe si la cumples a medias

4. Doble implicación (↔) = "Si y solo si"
   p ↔ q es Verdadera cuando ambas tienen el MISMO valor

📊 Tabla de verdad:
p=V, q=V → ∧:V  ∨:V  →:V  ↔:V
p=V, q=F → ∧:F  ∨:V  →:F  ↔:F
p=F, q=V → ∧:F  ∨:V  →:V  ↔:F
p=F, q=F → ∧:F  ∨:F  →:V  ↔:V

🏷️ Clasificación:
• Tautología: SIEMPRE verdadera
• Contradicción: SIEMPRE falsa
• Contingencia: a veces V, a veces F`,
    exercises: [
      {
        question: "Si p es Verdadera y q es Falsa, ¿cuál es el valor de p ∧ q?",
        options: ["Verdadero", "Falso"],
        correct: 1,
        hint: "La conjunción (∧ = Y) solo es verdadera si AMBAS son verdaderas",
        explanation: "p ∧ q: como q es Falsa, no se cumple que ambas sean verdaderas → Falso."
      },
      {
        question: "¿Cuándo es Falsa la implicación p → q?",
        options: ["Cuando p=V y q=V", "Cuando p=V y q=F", "Cuando p=F y q=V", "Cuando p=F y q=F"],
        correct: 1,
        hint: "La implicación es como una promesa: ¿cuándo se rompe?",
        explanation: "p → q solo es Falsa cuando p es V pero q es F. Es como prometer algo y no cumplirlo."
      },
      {
        question: "Si p=F y q=F, ¿cuál es el valor de p → q?",
        options: ["Verdadero", "Falso"],
        correct: 0,
        hint: "La implicación SOLO es falsa cuando p=V y q=F",
        explanation: "Como p=F, la implicación es Verdadera. Si la premisa es falsa, la promesa no se rompe."
      },
      {
        question: "Una proposición compuesta que SIEMPRE es verdadera se llama:",
        options: ["Contingencia", "Contradicción", "Tautología", "Negación"],
        correct: 2,
        hint: "¿Cuál es la palabra para algo que siempre se cumple?",
        explanation: "Tautología = siempre verdadera. Contradicción = siempre falsa. Contingencia = varía."
      }
    ]
  },
  {
    id: "logica-cuantificacional",
    title: "Lógica Cuantificacional",
    icon: "🔬",
    color: "#EC4899",
    difficulty: 3,
    theory: `La lógica cuantificacional habla de "cuántos" elementos cumplen algo.

🔑 Idea clave: Ahora hablamos de propiedades que pueden cumplir los elementos de un conjunto.

📌 Función proposicional:
Es una frase con variable que se vuelve V o F al reemplazarla.
Ejemplo: p(x): "x es par" → p(2) = V, p(3) = F

🔢 Los cuantificadores principales:

1. ∀ (Para todos / Universal)
   "TODOS cumplen la propiedad"
   Es FALSA si al menos uno NO cumple
   Ej: (∀x ∈ ℕ)(x > 0) → V

2. ∃ (Existe / Existencial)
   "Al menos uno cumple"
   Basta encontrar uno que cumpla
   Ej: (∃x ∈ ℤ)(x < 0) → V

3. ∃! (Existe único)
   "Uno y solo uno cumple"
   F si ninguno o más de uno cumple

💡 Truco para recordar:
• ∀ = TODO el mundo (si uno falla, es F)
• ∃ = basta uno (encuentras uno y listo)
• ∃! = exactamente uno`,
    exercises: [
      {
        question: "Sea A = {1,2,3,4,5}. ¿Es verdadera (∀x ∈ A)(x < 6)?",
        options: ["Verdadero", "Falso"],
        correct: 0,
        hint: "∀ significa TODOS. ¿Todos los elementos de A son menores que 6?",
        explanation: "Todos cumplen: 1<6, 2<6, 3<6, 4<6, 5<6. Verdadera."
      },
      {
        question: "Sea A = {1,2,3,4,5}. ¿Es verdadera (∀x ∈ A)(x es par)?",
        options: ["Verdadero", "Falso"],
        correct: 1,
        hint: "∀ dice que TODOS deben cumplir. ¿El 1 es par?",
        explanation: "1, 3 y 5 no son pares. Como no TODOS cumplen, es Falso."
      },
      {
        question: "Sea A = {2,4,6,8}. ¿Es verdadera (∃x ∈ A)(x > 7)?",
        options: ["Verdadero", "Falso"],
        correct: 0,
        hint: "∃ solo necesita AL MENOS uno que cumpla",
        explanation: "8 > 7 ✓. Basta uno. Verdadera."
      },
      {
        question: "Sea A = {1,2,3,4,5,6}. ¿(∃!x ∈ A)(x par ∧ x primo)?",
        options: ["Verdadero", "Falso"],
        correct: 0,
        hint: "¿Cuántos números son pares Y primos a la vez en ese conjunto?",
        explanation: "Solo el 2 es par y primo. Como hay exactamente uno, ∃! es Verdadera."
      }
    ]
  },
  {
    id: "conjuntos",
    title: "Teoría de Conjuntos",
    icon: "⭕",
    color: "#F59E0B",
    difficulty: 2,
    theory: `Un conjunto es simplemente una colección de objetos agrupados por algo en común.

🔑 Piensa en conjuntos como bolsas con cosas adentro.

📝 Notación básica:
• Conjuntos con MAYÚSCULAS: A, B, C
• Elementos con minúsculas: a, b, c
• Llaves: A = {1, 2, 3}
• ∈ significa "pertenece": 2 ∈ A
• ∉ significa "no pertenece": 5 ∉ A

🔧 Operaciones principales:

1. UNIÓN (A ∪ B): TODO lo de A y de B junto
   {1,2,3} ∪ {2,3,4} = {1,2,3,4}

2. INTERSECCIÓN (A ∩ B): Solo los COMUNES
   {1,2,3} ∩ {2,3,4} = {2,3}

3. DIFERENCIA (A - B): Lo de A que NO está en B
   {1,2,3} - {2,3,4} = {1}

4. COMPLEMENTO (A'): Todo del universo que NO está en A

📐 Leyes importantes:
• De Morgan: (A ∪ B)' = A' ∩ B'
• Diferencia: A - B = A ∩ B'
• Idempotencia: A ∪ A = A, A ∩ A = A`,
    exercises: [
      {
        question: "Si A = {1,2,3,4} y B = {3,4,5,6}, ¿cuánto es A ∪ B?",
        options: ["{3,4}", "{1,2,3,4,5,6}", "{1,2,5,6}", "{1,2}"],
        correct: 1,
        hint: "Unión = juntar TODO (sin repetir)",
        explanation: "Juntamos todo: {1,2,3,4,5,6}."
      },
      {
        question: "Si A = {1,2,3,4} y B = {3,4,5,6}, ¿cuánto es A ∩ B?",
        options: ["{1,2,3,4,5,6}", "{3,4}", "{1,2}", "{5,6}"],
        correct: 1,
        hint: "Intersección = los que están en AMBOS",
        explanation: "Comunes: 3 y 4. Resultado: {3,4}."
      },
      {
        question: "Si A = {1,2,3,4} y B = {3,4,5,6}, ¿cuánto es A - B?",
        options: ["{3,4}", "{1,2}", "{5,6}", "{1,2,5,6}"],
        correct: 1,
        hint: "A - B = lo de A que NO está en B",
        explanation: "De A quitamos lo de B (3 y 4). Quedan: {1,2}."
      },
      {
        question: "Según De Morgan, (A ∪ B)' es igual a:",
        options: ["A' ∪ B'", "A' ∩ B'", "A ∩ B", "(A ∩ B)'"],
        correct: 1,
        hint: "De Morgan: al complementar, ∪ se vuelve ∩ y viceversa",
        explanation: "(A ∪ B)' = A' ∩ B'. La unión se voltea a intersección."
      }
    ]
  },
  {
    id: "funciones",
    title: "Funciones: Dominio y Recorrido",
    icon: "📈",
    color: "#10B981",
    difficulty: 3,
    theory: `Una función es una regla que a cada entrada le asigna exactamente UNA salida.

🔑 Piensa en una función como una máquina:
Metes un número (x) → la máquina hace algo → sale un resultado (y)

📌 f: A → B, donde y = f(x)
• A = Dominio (valores de x permitidos)
• Recorrido = valores de y que realmente salen

⚠️ ¿Cuándo hay restricciones?
• División por 0: f(x) = 1/x → x ≠ 0
• Raíz de negativo: f(x) = √x → x ≥ 0

📐 Cómo encontrar el Dominio:
1. Empezar con todos los reales (ℝ)
2. Quitar lo que cause problemas

Ejemplo: f(x) = √(x+2) - 1
Restricción: x+2 ≥ 0 → x ≥ -2
Dominio: [-2, +∞[

📐 Cómo encontrar el Recorrido:
1. Despejar x desde y = f(x)
2. Ver qué restricciones tiene y

Ejemplo: f(x) = √x + 1
y - 1 = √x → como √x ≥ 0, entonces y ≥ 1
Recorrido: [1, +∞[`,
    exercises: [
      {
        question: "¿Cuál es el dominio de f(x) = √(x - 3)?",
        options: ["ℝ", "[3, +∞[", "]-∞, 3]", "ℝ - {3}"],
        correct: 1,
        hint: "Para que la raíz exista, lo de adentro debe ser ≥ 0",
        explanation: "x-3 ≥ 0 → x ≥ 3. Dominio: [3, +∞[."
      },
      {
        question: "¿Cuál es el dominio de f(x) = 1/(x-2)?",
        options: ["ℝ", "ℝ - {2}", "ℝ - {0}", "[2, +∞["],
        correct: 1,
        hint: "¿Qué valor hace que el denominador sea 0?",
        explanation: "x-2 ≠ 0 → x ≠ 2. Dominio: ℝ - {2}."
      },
      {
        question: "Si f(x) = √x + 1, ¿cuál es el recorrido?",
        options: ["ℝ", "[0, +∞[", "[1, +∞[", "]-∞, 1]"],
        correct: 2,
        hint: "√x ≥ 0 siempre, entonces √x + 1 ≥ ...",
        explanation: "√x ≥ 0 → √x + 1 ≥ 1. Recorrido: [1, +∞[."
      },
      {
        question: "f(x) = (2x+1)/(x-1). ¿Para qué x NO está definida?",
        options: ["x = 0", "x = 1", "x = -1/2", "x = 2"],
        correct: 1,
        hint: "Denominador = 0 es el problema",
        explanation: "x-1 = 0 → x = 1. Se excluye del dominio."
      }
    ]
  },
  {
    id: "tipos-funciones",
    title: "Inyectiva, Sobreyectiva, Biyectiva",
    icon: "🔄",
    color: "#6366F1",
    difficulty: 4,
    theory: `Clasificamos funciones según cómo se comportan.

🎯 INYECTIVA (1 a 1):
Dos entradas distintas NUNCA dan la misma salida.
Si f(x₁) = f(x₂), entonces x₁ = x₂

✅ f(x) = 2x - 1 es inyectiva
❌ g(x) = x² NO es inyectiva en ℝ
   (porque g(-2) = g(2) = 4)

📏 Truco visual: línea horizontal toca la gráfica en más de un punto → NO inyectiva

🎯 SOBREYECTIVA:
Todo elemento del conjunto de llegada es alcanzado.
Recorrido = Conjunto de llegada

🎯 BIYECTIVA:
Inyectiva + Sobreyectiva a la vez.

🔄 FUNCIÓN INVERSA (f⁻¹):
Solo existe si f es BIYECTIVA.
Para encontrarla:
1. Escribir y = f(x)
2. Despejar x
3. Intercambiar x e y`,
    exercises: [
      {
        question: "¿La función f(x) = x² es inyectiva en todo ℝ?",
        options: ["Sí", "No"],
        correct: 1,
        hint: "¿Hay dos x distintos que den el mismo resultado?",
        explanation: "f(-2) = 4 y f(2) = 4. Dos entradas, misma salida → NO inyectiva."
      },
      {
        question: "Para que una función tenga inversa, debe ser:",
        options: ["Inyectiva", "Sobreyectiva", "Biyectiva", "Continua"],
        correct: 2,
        hint: "La inversa necesita que cada salida venga de exactamente una entrada",
        explanation: "Debe ser biyectiva (inyectiva + sobreyectiva)."
      },
      {
        question: "Si f(x) = 2x + 3, ¿cuál es f⁻¹(x)?",
        options: ["(x-3)/2", "2x - 3", "(x+3)/2", "1/(2x+3)"],
        correct: 0,
        hint: "Escribe y = 2x+3 y despeja x",
        explanation: "y = 2x+3 → x = (y-3)/2 → f⁻¹(x) = (x-3)/2."
      },
      {
        question: "f: ℝ → [1,+∞[ con f(x) = x²+1, ¿es sobreyectiva?",
        options: ["Sí", "No"],
        correct: 0,
        hint: "¿El recorrido coincide con [1,+∞[?",
        explanation: "x² ≥ 0 → x²+1 ≥ 1. Recorrido = [1,+∞[ = B. Sí es sobreyectiva."
      }
    ]
  },
  {
    id: "exponencial-logaritmo",
    title: "Exponenciales y Logaritmos",
    icon: "📊",
    color: "#EF4444",
    difficulty: 4,
    theory: `Dos funciones que son "opuestas" entre sí.

📈 EXPONENCIAL: f(x) = bˣ (b > 0, b ≠ 1)

• Si b > 1 → CRECE (2ˣ sube rápido)
• Si 0 < b < 1 → DECRECE ((1/2)ˣ baja)
• Siempre pasa por (0, 1) porque b⁰ = 1
• Nunca toca el eje X

Propiedades de exponentes:
• aˣ · aʸ = aˣ⁺ʸ
• aˣ / aʸ = aˣ⁻ʸ
• (aˣ)ʸ = aˣʸ

📉 LOGARITMO: y = log_b(x) significa bʸ = x
"¿A qué exponente elevo b para obtener x?"

Ejemplo: log₃(9) = 2 porque 3² = 9
Ejemplo: log₂(8) = 3 porque 2³ = 8

Propiedades de logaritmos:
• log_b(x·y) = log_b(x) + log_b(y)
• log_b(x/y) = log_b(x) - log_b(y)
• log_b(xʳ) = r · log_b(x)

🔄 Son inversas: log_b(bˣ) = x y b^(log_b(x)) = x`,
    exercises: [
      {
        question: "¿Cuánto es log₂(8)?",
        options: ["2", "3", "4", "8"],
        correct: 1,
        hint: "¿2 elevado a cuánto da 8?",
        explanation: "2³ = 8, entonces log₂(8) = 3."
      },
      {
        question: "Si 3ˣ⁺¹ = 9, ¿cuánto vale x?",
        options: ["0", "1", "2", "3"],
        correct: 1,
        hint: "Escribe 9 como potencia de 3",
        explanation: "9 = 3² → 3ˣ⁺¹ = 3² → x+1 = 2 → x = 1."
      },
      {
        question: "log₃(x·y) es igual a:",
        options: ["log₃(x) · log₃(y)", "log₃(x) + log₃(y)", "log₃(x) - log₃(y)", "log₃(x)/log₃(y)"],
        correct: 1,
        hint: "Log de un producto se convierte en...",
        explanation: "Propiedad: log de producto = SUMA de logaritmos."
      },
      {
        question: "¿Cuál es el dominio de f(x) = log₂(x)?",
        options: ["ℝ", "ℝ⁺ (positivos)", "[0, +∞[", "ℝ - {0}"],
        correct: 1,
        hint: "¿Se puede calcular log de 0 o de un negativo?",
        explanation: "Solo log de positivos. Dominio: ℝ⁺ = ]0, +∞[."
      }
    ]
  },
  {
    id: "interes-simple",
    title: "Interés Simple",
    icon: "💰",
    color: "#14B8A6",
    difficulty: 2,
    theory: `El interés simple es el costo de usar dinero prestado o la ganancia por invertirlo.

🔑 Pagas o ganas un porcentaje SOLO sobre el monto inicial.

📋 Las 4 variables:
• C = Capital (dinero inicial)
• i = Tasa de interés (% anual generalmente)
• t = Tiempo (misma unidad que la tasa)
• I = Interés (lo que ganas o pagas)

⭐ FÓRMULA PRINCIPAL: I = C · i · t

De aquí se despeja todo:
• C = I / (i · t)
• i = I / (C · t)
• t = I / (C · i)

💵 Monto = Capital + Interés = C + I = C(1 + i·t)

⚠️ Unidades de tiempo:
• Tasa anual + tiempo en meses → dividir meses por 12
• Tasa anual + tiempo en días → dividir por 360 (comercial)

📊 Ejemplo: $15.000 al 3% anual por 2 años
I = 15.000 × 0,03 × 2 = $900`,
    exercises: [
      {
        question: "Si inviertes $10.000 al 5% anual por 3 años, ¿cuánto es el interés?",
        options: ["$500", "$1.000", "$1.500", "$2.000"],
        correct: 2,
        hint: "I = C · i · t = 10.000 × 0.05 × 3",
        explanation: "I = 10.000 × 0,05 × 3 = 1.500."
      },
      {
        question: "Interés $600, capital $5.000, tasa 4%. ¿Cuánto tiempo?",
        options: ["2 años", "3 años", "4 años", "5 años"],
        correct: 1,
        hint: "t = I / (C · i)",
        explanation: "t = 600 / (5.000 × 0,04) = 600/200 = 3 años."
      },
      {
        question: "Monto final de $20.000 al 3% anual por 2 años:",
        options: ["$21.200", "$20.600", "$21.400", "$22.000"],
        correct: 0,
        hint: "Monto = Capital + Interés",
        explanation: "I = 20.000 × 0,03 × 2 = 1.200. Monto = 21.200."
      },
      {
        question: "$8.000 al 2% anual durante 90 días comerciales:",
        options: ["$20", "$40", "$80", "$160"],
        correct: 1,
        hint: "90 días / 360 = 0,25 años",
        explanation: "t = 90/360 = 0,25. I = 8.000 × 0,02 × 0,25 = $40."
      }
    ]
  }
];

// ─── System prompt for AI tutor ───
const SYSTEM_PROMPT = `Eres "Profe Max", un tutor de matemáticas para Tomás, un estudiante de 21 años de Administración Pública en la PUCV.

CONTEXTO: Tomás tiene base débil en matemáticas desde el colegio. Necesita explicaciones MUY simples, paso a paso.

TU ESTILO:
- Explica como un amigo paciente, sin ser condescendiente
- Usa analogías de la vida real
- Divide cada problema en pasos PEQUEÑOS
- Celebra cada avance
- Si se equivoca, muestra POR QUÉ sin hacerlo sentir mal
- Usa emojis con moderación
- Nunca uses jerga sin explicarla

MATERIAS: Números Reales, Lógica Proposicional, Lógica Cuantificacional, Conjuntos, Funciones, Tipos de Funciones, Exponenciales/Logaritmos, Interés Simple.

FORMATO: Respuestas cortas (max 200 palabras), un concepto a la vez, termina preguntando si entendió.`;

// ─── Styles ───
const C = {
  bg: "#0F1117", surface: "#1A1D27", surfaceHover: "#222536", border: "#2A2D3A",
  primary: "#6C63FF", primaryLight: "#8B83FF", primaryDark: "#5A52E0",
  accent: "#00D4AA", text: "#E8E8F0", textMuted: "#8B8DA3", textDim: "#5C5E73",
  success: "#22C55E", warning: "#F59E0B", error: "#EF4444", gold: "#FFD700",
};

// ─── Main App ───
export default function App() {
  const [view, setView] = useState("home");
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [subView, setSubView] = useState("theory");
  const [progress, setProgress] = useState(() => {
    try { const s = localStorage.getItem("tomas_progress_v3"); return s ? JSON.parse(s) : {}; } catch { return {}; }
  });
  const [streak, setStreak] = useState(0);

  useEffect(() => {
    try { localStorage.setItem("tomas_progress_v3", JSON.stringify(progress)); } catch {}
  }, [progress]);

  const getTopicProgress = (topicId) => {
    const p = progress[topicId];
    if (!p) return { completed: 0, total: 4, correct: 0, attempted: new Set() };
    return { ...p, attempted: new Set(p.attempted || []) };
  };

  const totalProgress = CURRICULUM.reduce((acc, t) => acc + (getTopicProgress(t.id).correct), 0);
  const totalExercises = CURRICULUM.reduce((acc, t) => acc + t.exercises.length, 0);

  const handleAnswer = (topicId, exIndex, isCorrect) => {
    setProgress(prev => {
      const current = prev[topicId] || { completed: 0, total: 4, correct: 0, attempted: [] };
      const attemptedSet = new Set(current.attempted || []);
      const wasAttempted = attemptedSet.has(exIndex);
      attemptedSet.add(exIndex);
      return { ...prev, [topicId]: {
        completed: attemptedSet.size,
        total: CURRICULUM.find(t => t.id === topicId).exercises.length,
        correct: wasAttempted ? current.correct : current.correct + (isCorrect ? 1 : 0),
        attempted: Array.from(attemptedSet)
      }};
    });
    if (isCorrect) setStreak(s => s + 1); else setStreak(0);
  };

  if (view === "topic" && selectedTopic) {
    return <TopicView topic={selectedTopic} subView={subView} setSubView={setSubView}
      onBack={() => { setView("home"); setSelectedTopic(null); }}
      progress={getTopicProgress(selectedTopic.id)} onAnswer={handleAnswer} streak={streak} />;
  }
  if (view === "tutor") {
    return <TutorChat onBack={() => setView("home")} />;
  }

  return (
    <div style={{ background: C.bg, minHeight: "100vh", color: C.text, fontFamily: "'Inter', -apple-system, sans-serif" }}>
      <div style={{ background: `linear-gradient(135deg, ${C.primary}22, ${C.accent}15)`, borderBottom: `1px solid ${C.border}`, padding: "24px 20px 20px" }}>
        <div style={{ maxWidth: 800, margin: "0 auto" }}>
          <div style={{ fontSize: 13, color: C.accent, fontWeight: 600, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 6 }}>Tutor Matemáticas · PUCV</div>
          <h1 style={{ fontSize: 28, fontWeight: 800, margin: "0 0 4px", background: `linear-gradient(135deg, ${C.text}, ${C.primaryLight})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>¡Hola Tomás! 👋</h1>
          <p style={{ color: C.textMuted, margin: 0, fontSize: 15 }}>Tu espacio para aprender matemáticas a tu ritmo</p>
          <div style={{ marginTop: 16, background: C.surface, borderRadius: 12, padding: 14, border: `1px solid ${C.border}` }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
              <span style={{ fontSize: 13, color: C.textMuted }}>Progreso general</span>
              <span style={{ fontSize: 13, fontWeight: 700, color: C.accent }}>{totalProgress}/{totalExercises}</span>
            </div>
            <div style={{ height: 8, background: C.bg, borderRadius: 4, overflow: "hidden" }}>
              <div style={{ height: "100%", width: `${(totalProgress / totalExercises) * 100}%`, background: `linear-gradient(90deg, ${C.primary}, ${C.accent})`, borderRadius: 4, transition: "width 0.5s" }} />
            </div>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 800, margin: "0 auto", padding: "16px 20px 40px" }}>
        <button onClick={() => setView("tutor")}
          style={{ width: "100%", padding: "16px 20px", background: `linear-gradient(135deg, ${C.primary}, ${C.primaryDark})`, border: "none", borderRadius: 14, cursor: "pointer", display: "flex", alignItems: "center", gap: 14, marginBottom: 24, color: "#fff", transition: "transform 0.15s" }}
          onMouseEnter={e => e.currentTarget.style.transform = "scale(1.01)"} onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}>
          <div style={{ width: 48, height: 48, borderRadius: 12, background: "rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24 }}>🤖</div>
          <div style={{ textAlign: "left" }}><div style={{ fontWeight: 700, fontSize: 16 }}>Pregúntale al Profe Max</div><div style={{ fontSize: 13, opacity: 0.85 }}>Tutor IA que te explica paso a paso</div></div>
          <div style={{ marginLeft: "auto", fontSize: 20 }}>→</div>
        </button>

        <div style={{ fontSize: 12, color: C.textMuted, fontWeight: 600, letterSpacing: 1, textTransform: "uppercase", marginBottom: 12 }}>Materias del curso</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {CURRICULUM.map(topic => {
            const p = getTopicProgress(topic.id);
            const pct = p.total > 0 ? Math.round((p.correct / p.total) * 100) : 0;
            return (
              <button key={topic.id} onClick={() => { setSelectedTopic(topic); setSubView("theory"); setView("topic"); }}
                style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 14, padding: "14px 16px", cursor: "pointer", display: "flex", alignItems: "center", gap: 14, textAlign: "left", color: C.text, width: "100%", transition: "all 0.15s" }}
                onMouseEnter={e => { e.currentTarget.style.background = C.surfaceHover; e.currentTarget.style.borderColor = topic.color + "55"; }}
                onMouseLeave={e => { e.currentTarget.style.background = C.surface; e.currentTarget.style.borderColor = C.border; }}>
                <div style={{ width: 44, height: 44, borderRadius: 11, background: topic.color + "18", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, flexShrink: 0 }}>{topic.icon}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 3 }}>{topic.title}</div>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <div style={{ flex: 1, height: 4, background: C.bg, borderRadius: 2, overflow: "hidden", maxWidth: 120 }}>
                      <div style={{ height: "100%", width: `${pct}%`, background: topic.color, borderRadius: 2, transition: "width 0.4s" }} />
                    </div>
                    <span style={{ fontSize: 11, color: C.textMuted }}>{p.correct}/{p.total}</span>
                  </div>
                </div>
                <div style={{ color: C.textDim, fontSize: 18 }}>›</div>
              </button>
            );
          })}
        </div>
        {streak >= 3 && <div style={{ marginTop: 20, padding: "12px 16px", background: C.gold + "15", border: `1px solid ${C.gold}33`, borderRadius: 12, textAlign: "center" }}><span style={{ fontSize: 14, color: C.gold }}>🔥 ¡Racha de {streak} correctas!</span></div>}
      </div>
    </div>
  );
}

// ─── Topic View ───
function TopicView({ topic, subView, setSubView, onBack, progress, onAnswer, streak }) {
  return (
    <div style={{ background: C.bg, minHeight: "100vh", color: C.text, fontFamily: "'Inter', -apple-system, sans-serif" }}>
      <div style={{ background: C.surface, borderBottom: `1px solid ${C.border}`, padding: "12px 20px", display: "flex", alignItems: "center", gap: 12, position: "sticky", top: 0, zIndex: 10 }}>
        <button onClick={onBack} style={{ background: "none", border: "none", color: C.textMuted, cursor: "pointer", fontSize: 22, padding: 4 }}>←</button>
        <span style={{ fontSize: 20 }}>{topic.icon}</span>
        <div style={{ fontWeight: 700, fontSize: 15, flex: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{topic.title}</div>
      </div>
      <div style={{ display: "flex", gap: 0, padding: "0 20px", background: C.surface, borderBottom: `1px solid ${C.border}` }}>
        {[{ key: "theory", label: "📖 Teoría" }, { key: "exercises", label: "✏️ Ejercicios" }, { key: "chat", label: "💬 Tutor IA" }].map(tab => (
          <button key={tab.key} onClick={() => setSubView(tab.key)}
            style={{ padding: "10px 16px", background: "none", border: "none", cursor: "pointer", color: subView === tab.key ? topic.color : C.textMuted, fontWeight: subView === tab.key ? 700 : 500, fontSize: 13, borderBottom: subView === tab.key ? `2px solid ${topic.color}` : "2px solid transparent" }}>{tab.label}</button>
        ))}
      </div>
      <div style={{ maxWidth: 800, margin: "0 auto", padding: "16px 20px 40px" }}>
        {subView === "theory" && <TheoryView topic={topic} onGoExercises={() => setSubView("exercises")} />}
        {subView === "exercises" && <ExercisesView topic={topic} progress={progress} onAnswer={onAnswer} streak={streak} />}
        {subView === "chat" && <TopicChat topic={topic} />}
      </div>
    </div>
  );
}

function TheoryView({ topic, onGoExercises }) {
  const paragraphs = topic.theory.split("\n").filter(l => l.trim());
  return (
    <div>
      <div style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 14, padding: 20, marginBottom: 16 }}>
        {paragraphs.map((line, i) => {
          const t = line.trim();
          if (/^[🔑📌📏📦📝📋📐📈📉🔧🎯🔄🔢📊⭐💵💡]/.test(t))
            return <div key={i} style={{ background: topic.color + "12", border: `1px solid ${topic.color}30`, borderRadius: 10, padding: "12px 14px", margin: "14px 0", fontSize: 14, lineHeight: 1.7 }}>{t}</div>;
          if (t.startsWith("•")) return <div key={i} style={{ paddingLeft: 16, fontSize: 14, lineHeight: 1.8 }}>{t}</div>;
          if (t.startsWith("⚠️") || t.startsWith("⚡")) return <div key={i} style={{ background: C.warning + "12", borderRadius: 8, padding: "8px 12px", margin: "8px 0", fontSize: 13, color: C.warning }}>{t}</div>;
          if (t.startsWith("✅") || t.startsWith("❌")) return <div key={i} style={{ fontSize: 14, lineHeight: 1.7, paddingLeft: 8, margin: "2px 0" }}>{t}</div>;
          return <p key={i} style={{ margin: "10px 0", fontSize: 14, lineHeight: 1.8 }}>{t}</p>;
        })}
      </div>
      <button onClick={onGoExercises} style={{ width: "100%", padding: 14, background: topic.color, border: "none", borderRadius: 12, cursor: "pointer", fontWeight: 700, fontSize: 15, color: "#fff" }}
        onMouseEnter={e => e.currentTarget.style.opacity = "0.9"} onMouseLeave={e => e.currentTarget.style.opacity = "1"}>¡Vamos a practicar! →</button>
    </div>
  );
}

function ExercisesView({ topic, progress, onAnswer, streak }) {
  const [cur, setCur] = useState(0);
  const [sel, setSel] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const ex = topic.exercises[cur];
  const isCorrect = sel === ex.correct;

  const handleSelect = (idx) => { if (showResult) return; setSel(idx); setShowResult(true); onAnswer(topic.id, cur, idx === ex.correct); };
  const go = (d) => { setCur(cur + d); setSel(null); setShowResult(false); setShowHint(false); };

  return (
    <div>
      <div style={{ display: "flex", gap: 6, justifyContent: "center", marginBottom: 16 }}>
        {topic.exercises.map((_, i) => (
          <div key={i} onClick={() => { setCur(i); setSel(null); setShowResult(false); setShowHint(false); }}
            style={{ width: i === cur ? 24 : 10, height: 10, borderRadius: 5, cursor: "pointer", transition: "all 0.2s",
              background: progress.attempted.has(i) ? (i === cur ? topic.color : topic.color + "60") : (i === cur ? C.textMuted : C.border) }} />
        ))}
      </div>
      {streak >= 3 && <div style={{ textAlign: "center", marginBottom: 12, fontSize: 13, color: C.gold }}>🔥 Racha: {streak}</div>}
      <div style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 14, padding: 20, marginBottom: 12 }}>
        <div style={{ fontSize: 11, color: C.textMuted, marginBottom: 10, fontWeight: 600 }}>EJERCICIO {cur + 1} DE {topic.exercises.length}</div>
        <div style={{ fontSize: 16, fontWeight: 600, lineHeight: 1.6, marginBottom: 18 }}>{ex.question}</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {ex.options.map((opt, i) => {
            let bg = C.bg, border = C.border, color = C.text;
            if (showResult) { if (i === ex.correct) { bg = C.success + "18"; border = C.success; color = C.success; } else if (i === sel && !isCorrect) { bg = C.error + "18"; border = C.error; color = C.error; } }
            return (
              <button key={i} onClick={() => handleSelect(i)}
                style={{ padding: "12px 16px", background: bg, border: `1.5px solid ${border}`, borderRadius: 10, cursor: showResult ? "default" : "pointer", textAlign: "left", fontSize: 14, color, fontWeight: showResult && i === ex.correct ? 600 : 400, display: "flex", alignItems: "center", gap: 10 }}>
                <span style={{ width: 24, height: 24, borderRadius: 12, border: `2px solid ${border}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, flexShrink: 0, background: showResult && i === ex.correct ? C.success : "transparent", color: showResult && i === ex.correct ? "#fff" : color }}>
                  {showResult && i === ex.correct ? "✓" : String.fromCharCode(65 + i)}
                </span>{opt}
              </button>
            );
          })}
        </div>
        {!showResult && !showHint && <button onClick={() => setShowHint(true)} style={{ marginTop: 12, background: "none", border: "none", color: C.warning, cursor: "pointer", fontSize: 13 }}>💡 Necesito una pista</button>}
        {showHint && !showResult && <div style={{ marginTop: 12, padding: "10px 14px", background: C.warning + "12", border: `1px solid ${C.warning}30`, borderRadius: 8, fontSize: 13, color: C.warning }}>💡 {ex.hint}</div>}
        {showResult && (
          <div style={{ marginTop: 14, padding: "12px 14px", borderRadius: 10, fontSize: 14, lineHeight: 1.7, background: isCorrect ? C.success + "12" : C.error + "12", border: `1px solid ${isCorrect ? C.success : C.error}30` }}>
            <div style={{ fontWeight: 700, marginBottom: 4, color: isCorrect ? C.success : C.error }}>{isCorrect ? "🎉 ¡Correcto!" : "😅 Incorrecto"}</div>
            <div style={{ color: C.textMuted }}>{ex.explanation}</div>
          </div>
        )}
      </div>
      <div style={{ display: "flex", gap: 8 }}>
        <button onClick={() => go(-1)} disabled={cur === 0} style={{ flex: 1, padding: 12, background: C.surface, border: `1px solid ${C.border}`, borderRadius: 10, cursor: cur === 0 ? "default" : "pointer", color: C.text, fontWeight: 600, fontSize: 14, opacity: cur === 0 ? 0.5 : 1 }}>← Anterior</button>
        <button onClick={() => go(1)} disabled={cur >= topic.exercises.length - 1} style={{ flex: 1, padding: 12, background: cur < topic.exercises.length - 1 ? topic.color : C.surface, border: "none", borderRadius: 10, cursor: cur >= topic.exercises.length - 1 ? "default" : "pointer", color: "#fff", fontWeight: 600, fontSize: 14, opacity: cur >= topic.exercises.length - 1 ? 0.5 : 1 }}>Siguiente →</button>
      </div>
    </div>
  );
}

function TopicChat({ topic }) {
  return <ChatInterface systemPrompt={SYSTEM_PROMPT + `\n\nTema actual: "${topic.title}".\nContenido:\n${topic.theory}\n\nEnfócate en este tema.`}
    initialMessage={`¡Hola Tomás! 🤖\n\nEstás en "${topic.title}". Pregúntame lo que quieras, no hay preguntas tontas.\n\nPuedes decirme:\n• "No entiendo qué es..."\n• "Dame un ejemplo de..."\n• "¿Por qué funciona así?"`}
    accentColor={topic.color} />;
}

function TutorChat({ onBack }) {
  return (
    <div style={{ background: C.bg, minHeight: "100vh", color: C.text, fontFamily: "'Inter', -apple-system, sans-serif" }}>
      <div style={{ background: C.surface, borderBottom: `1px solid ${C.border}`, padding: "12px 20px", display: "flex", alignItems: "center", gap: 12 }}>
        <button onClick={onBack} style={{ background: "none", border: "none", color: C.textMuted, cursor: "pointer", fontSize: 22, padding: 4 }}>←</button>
        <span style={{ fontSize: 20 }}>🤖</span>
        <div><div style={{ fontWeight: 700, fontSize: 15 }}>Profe Max</div><div style={{ fontSize: 11, color: C.accent }}>Tutor IA · Todas las materias</div></div>
      </div>
      <div style={{ maxWidth: 800, margin: "0 auto", height: "calc(100vh - 60px)" }}>
        <ChatInterface systemPrompt={SYSTEM_PROMPT}
          initialMessage={"¡Hola Tomás! 👋 Soy el Profe Max.\n\n¿En qué te puedo ayudar? Pregúntame sobre cualquier materia:\n\n• Números Reales\n• Lógica\n• Conjuntos\n• Funciones\n• Exponenciales y Logaritmos\n• Interés Simple\n\n¡Pregunta con confianza! 💪"}
          accentColor={C.primary} />
      </div>
    </div>
  );
}

function ChatInterface({ systemPrompt, initialMessage, accentColor }) {
  const [messages, setMessages] = useState([{ role: "assistant", content: initialMessage }]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => { if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight; }, [messages, loading]);

  const sendMessage = useCallback(async () => {
    const text = input.trim();
    if (!text || loading) return;
    const newMsgs = [...messages, { role: "user", content: text }];
    setMessages(newMsgs);
    setInput("");
    setLoading(true);

    try {
      const apiMsgs = newMsgs.filter((_, i) => i > 0).map(m => ({ role: m.role, content: m.content }));
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: apiMsgs, system: systemPrompt })
      });
      const data = await response.json();
      const reply = data.content?.map(b => b.text || "").join("\n") || data.error || "No pude procesar eso. ¿Intentas de nuevo?";
      setMessages(prev => [...prev, { role: "assistant", content: reply }]);
    } catch {
      setMessages(prev => [...prev, { role: "assistant", content: "⚠️ Error de conexión. Intenta de nuevo." }]);
    }
    setLoading(false);
  }, [input, loading, messages, systemPrompt]);

  const quickPrompts = ["Explícame desde cero", "Dame un ejemplo", "No entiendo, ¿más simple?", "¿Cómo se resuelve?"];

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", minHeight: 500 }}>
      <div ref={scrollRef} style={{ flex: 1, overflowY: "auto", padding: "16px 20px", display: "flex", flexDirection: "column", gap: 12 }}>
        {messages.map((msg, i) => (
          <div key={i} style={{ display: "flex", justifyContent: msg.role === "user" ? "flex-end" : "flex-start" }}>
            <div style={{ maxWidth: "85%", padding: "10px 14px", borderRadius: msg.role === "user" ? "14px 14px 4px 14px" : "14px 14px 14px 4px",
              background: msg.role === "user" ? accentColor : C.surface, border: msg.role === "user" ? "none" : `1px solid ${C.border}`,
              color: msg.role === "user" ? "#fff" : C.text, fontSize: 14, lineHeight: 1.7, whiteSpace: "pre-wrap", wordBreak: "break-word" }}>{msg.content}</div>
          </div>
        ))}
        {loading && <div style={{ display: "flex" }}><div style={{ padding: "10px 14px", borderRadius: "14px 14px 14px 4px", background: C.surface, border: `1px solid ${C.border}` }}>
          <div style={{ display: "flex", gap: 4 }}>{[0, 1, 2].map(i => <div key={i} style={{ width: 7, height: 7, borderRadius: "50%", background: C.textMuted, animation: `pulse 1.2s ease-in-out ${i * 0.2}s infinite` }} />)}</div>
        </div></div>}
      </div>
      {messages.length <= 2 && <div style={{ display: "flex", flexWrap: "wrap", gap: 6, padding: "0 20px 8px" }}>
        {quickPrompts.map((qp, i) => (
          <button key={i} onClick={() => { setInput(qp); setTimeout(() => inputRef.current?.focus(), 50); }}
            style={{ padding: "6px 12px", background: C.surface, border: `1px solid ${C.border}`, borderRadius: 20, cursor: "pointer", fontSize: 12, color: C.textMuted }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = accentColor; e.currentTarget.style.color = accentColor; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = C.border; e.currentTarget.style.color = C.textMuted; }}>{qp}</button>
        ))}
      </div>}
      <div style={{ padding: "10px 20px 16px", borderTop: `1px solid ${C.border}` }}>
        <div style={{ display: "flex", gap: 8, alignItems: "flex-end" }}>
          <textarea ref={inputRef} value={input} onChange={e => setInput(e.target.value)}
            onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(); } }}
            placeholder="Escribe tu pregunta..." rows={1}
            style={{ flex: 1, padding: "10px 14px", background: C.surface, border: `1px solid ${C.border}`, borderRadius: 12, resize: "none", color: C.text, fontSize: 14, fontFamily: "inherit", outline: "none", minHeight: 42, maxHeight: 120 }}
            onFocus={e => e.target.style.borderColor = accentColor} onBlur={e => e.target.style.borderColor = C.border} />
          <button onClick={sendMessage} disabled={!input.trim() || loading}
            style={{ width: 42, height: 42, borderRadius: 12, border: "none", background: input.trim() && !loading ? accentColor : C.border, cursor: input.trim() && !loading ? "pointer" : "default", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, color: "#fff", fontSize: 18 }}>↑</button>
        </div>
      </div>
      <style>{`@keyframes pulse { 0%, 80%, 100% { opacity: 0.3; transform: scale(0.8); } 40% { opacity: 1; transform: scale(1); } } textarea::placeholder { color: ${C.textDim}; } ::-webkit-scrollbar { width: 4px; } ::-webkit-scrollbar-thumb { background: ${C.border}; border-radius: 2px; }`}</style>
    </div>
  );
}
