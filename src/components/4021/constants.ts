export const ARTICLE_META = {
  id: '4021',
  title:
    'Validación Delphi de la metodología activa Aula Prisma-Viva para fortalecer la comprensión lectora crítica en educación secundaria',
  subtitle: 'Aula Prisma-Viva y Comprensión Lectora Crítica',
  englishTitle:
    'Delphi validation of the active methodology Aula Prisma-Viva to strengthen critical reading comprehension in secondary education',
  authors:
    'Darwin-Valmore Franco-Gallego, Olga-Lucía Agudelo-Velásquez, Melania Sánchez-Masiá e Iban Mañas-Navarrete',
  shortAuthors: 'Franco-Gallego, Agudelo-Velásquez, Sánchez-Masiá & Mañas-Navarrete',
  institution: 'Universidad de las Islas Baleares (UIB), España',
  journal: 'Revista Panamericana de Pedagogía',
  volume: 'Vol. 43',
  vol: '43',
  year: '2027',
  date: '2027',
  received: '08-10-2026',
  accepted: '10-11-2026',
  published: '11-12-2026',
  doi: '10.21555/rpp.4021',
  themeColor: '#4f46e5',
  abstract:
    'El estudio valida mediante el método Delphi (6 expertos y 9 pares académicos) la metodología activa Aula Prisma-Viva, articulada en cinco fases y basada en el prisma conceptual como organizador gráfico para fortalecer la comprensión lectora crítica en educación secundaria. Con un IVC general de 0.91 (68/75), se confirma su solidez de contenido y aplicabilidad pedagógica.',
  keywords: [
    'Lectura crítica',
    'Metodologías activas',
    'Validación de contenido',
    'Método Delphi',
    'Educación secundaria',
  ],
};

export interface PhaseItem {
  id: number;
  code: string;
  name: string;
  shortName: string;
  duration: string;
  level: string;
  color: string;
  accentHex: string;
  summary: string;
  actions: string[];
  classroomOutcome: string;
}

export const PRISMA_PHASES: PhaseItem[] = [
  {
    id: 1,
    code: 'FASE 01',
    name: 'Activación del prisma',
    shortName: 'Activación',
    duration: 'Inicio',
    level: 'Motivación y encuadre',
    color: 'bg-indigo-600',
    accentHex: '#4f46e5',
    summary:
      'El docente selecciona el texto a analizar, formula preguntas detonadoras que abren el diálogo, presenta visualmente el prisma conceptual y conforma los equipos de trabajo.',
    actions: [
      'Selección intencionada del texto crítico',
      'Preguntas detonadoras para activar saberes previos',
      'Presentación visual del organizador gráfico',
      'Organización de equipos colaborativos',
    ],
    classroomOutcome: 'Equipos activados con propósito lector compartido y mapa visual claro.',
  },
  {
    id: 2,
    code: 'FASE 02',
    name: 'Lectura creativa',
    shortName: 'Lectura creativa',
    duration: 'Exploración',
    level: 'Literal e inferencial inicial',
    color: 'bg-cyan-600',
    accentHex: '#0891b2',
    summary:
      'Los estudiantes exploran el texto de forma individual o compartida mediante subrayados, iconos, anotaciones marginales y primeras interpretaciones situadas.',
    actions: [
      'Lectura individual o compartida en equipo',
      'Subrayado selectivo de ideas clave',
      'Uso de iconos y anotaciones visuales',
      'Registro de primeras hipótesis interpretativas',
    ],
    classroomOutcome: 'Texto intervenido y apropiado activamente por el estudiante.',
  },
  {
    id: 3,
    code: 'FASE 03',
    name: 'Estaciones prismáticas',
    shortName: 'Estaciones',
    duration: '5 min / estación',
    level: 'Análisis multidimensional',
    color: 'bg-violet-600',
    accentHex: '#7c3aed',
    summary:
      'El aula se organiza en cinco estaciones (ética, ideológica, estética, epistemológica y experiencial). Los equipos rotan cada 5 minutos respondiendo preguntas mediante lluvias de ideas o conceptos.',
    actions: [
      'Rotación grupal cada 5 minutos por las 5 dimensiones',
      'Respuestas colaborativas con lluvias de ideas y conceptos',
      'Diálogo multivocal desde ángulos complementarios',
      'Cuestionamiento situado de supuestos implícitos',
    ],
    classroomOutcome: 'Descomposición crítica del texto desde cinco lentes complementarios.',
  },
  {
    id: 4,
    code: 'FASE 04',
    name: 'Bitácora y síntesis del prisma',
    shortName: 'Síntesis',
    duration: 'Producción',
    level: 'Literal + Inferencial + Crítico',
    color: 'bg-emerald-600',
    accentHex: '#059669',
    summary:
      'Cada estudiante elabora su propio prisma conceptual a partir de las reflexiones de las estaciones: cuadro (título), triángulo (tema general) y rectángulos con tres cuadrículas (microestructura, funcionalidad y crítica).',
    actions: [
      'Cuadro: registro del título explícito (nivel literal)',
      'Triángulo: formulación del tema general (nivel inferencial)',
      'Rectángulos laterales: 3 cuadrículas por idea secundaria',
      'Integración de microestructura, funcionalidad y postura crítica',
    ],
    classroomOutcome: 'Prisma conceptual individual estructurado y argumentado.',
  },
  {
    id: 5,
    code: 'FASE 05',
    name: 'Cierre colectivo y metacognición',
    shortName: 'Cierre',
    duration: 'Socialización',
    level: 'Metacognición y co-evaluación',
    color: 'bg-amber-600',
    accentHex: '#d97706',
    summary:
      'Los equipos socializan, evalúan y reconstruyen sus prismas conceptuales. Pueden elegir el más sólido, enriquecer uno existente o co-construir un prisma colectivo desde cero.',
    actions: [
      'Socialización de prismas conceptuales por grupo',
      'Coevaluación de argumentos e inferencias',
      'Reconstrucción: elegir, alimentar o crear uno nuevo',
      'Reflexión metacognitiva sobre lo aprendido al leer',
    ],
    classroomOutcome: 'Producción colectiva con sentido y conciencia del propio proceso lector.',
  },
];

export interface PrismaticStation {
  id: string;
  name: string;
  tag: string;
  color: string;
  badgeBg: string;
  accentHex: string;
  focus: string;
  guidingQuestion: string;
  sampleMicrostructure: string;
  sampleFunctionality: string;
  sampleCritique: string;
}

export const PRISMATIC_STATIONS: PrismaticStation[] = [
  {
    id: 'etica',
    name: 'Estación Ética',
    tag: 'VALORES Y DILEMAS',
    color: 'bg-emerald-600',
    badgeBg: 'bg-emerald-50 text-emerald-900 border-emerald-600',
    accentHex: '#059669',
    focus: 'Analiza los dilemas morales, la responsabilidad social y las implicaciones humanas presentes en el texto.',
    guidingQuestion:
      '¿Qué valores promueve o vulnera el discurso del autor y quién se ve afectado por esas decisiones?',
    sampleMicrostructure:
      'El algoritmo de recomendación prioriza el tiempo de permanencia por encima del bienestar adolescente.',
    sampleFunctionality:
      'Sostiene la tesis central al evidenciar el conflicto entre rentabilidad digital y cuidado de los jóvenes.',
    sampleCritique:
      'Normalizar este diseño traslada toda la responsabilidad al usuario y omite el deber ético de las plataformas.',
  },
  {
    id: 'ideologica',
    name: 'Estación Ideológica',
    tag: 'PODER Y SUPUESTOS',
    color: 'bg-rose-600',
    badgeBg: 'bg-rose-50 text-rose-900 border-rose-600',
    accentHex: '#e11d48',
    focus: 'Descubre supuestos implícitos, relaciones de poder, sesgos y marcos sociopolíticos detrás de los argumentos.',
    guidingQuestion:
      '¿Desde qué posición de poder habla el texto y qué voces o perspectivas quedan invisibilizadas?',
    sampleMicrostructure:
      'Se presenta la conectividad móvil como sinónimo automático de progreso educativo e igualdad.',
    sampleFunctionality:
      'Refuerza el argumento tecnoptimista del artículo para justificar la digitalización acelerada.',
    sampleCritique:
      'Oculta las brechas estructurales de acceso y literacidad crítica en comunidades rurales o vulnerables.',
  },
  {
    id: 'estetica',
    name: 'Estación Estética',
    tag: 'LENGUAJE Y FORMA',
    color: 'bg-amber-500',
    badgeBg: 'bg-amber-50 text-amber-950 border-amber-600',
    accentHex: '#d97706',
    focus: 'Explora los recursos expresivos, metáforas, tono emocional y composición discursiva que construyen sentido.',
    guidingQuestion:
      '¿Cómo influyen las metáforas, el tono y el ritmo del texto en la emoción o persuasión del lector?',
    sampleMicrostructure:
      'El autor utiliza la metáfora de la "pantalla-espejo" para describir la hiperexposición juvenil.',
    sampleFunctionality:
      'Condensa simbólicamente la relación entre identidad digital y validación externa en una sola imagen.',
    sampleCritique:
      'Aunque resulta potente visualmente, simplifica la agencia creativa con la que los jóvenes reinterpretan las redes.',
  },
  {
    id: 'epistemologica',
    name: 'Estación Epistemológica',
    tag: 'RIGOR Y EVIDENCIA',
    color: 'bg-indigo-600',
    badgeBg: 'bg-indigo-50 text-indigo-950 border-indigo-600',
    accentHex: '#4f46e5',
    focus: 'Evalúa la validez del conocimiento, la calidad de las fuentes, la coherencia lógica y los datos citados.',
    guidingQuestion:
      '¿Qué evidencias respaldan las afirmaciones del texto y qué tan verificables o suficientes resultan?',
    sampleMicrostructure:
      'El texto cita encuestas de autopercepción para afirmar que los estudiantes ya no leen textos extensos.',
    sampleFunctionality:
      'Intenta otorgar respaldo empírico al diagnóstico de crisis lectora en educación secundaria.',
    sampleCritique:
      'Confunde correlación con causalidad y no contrasta datos de lectura digital con pruebas estandarizadas como PISA.',
  },
  {
    id: 'experiencial',
    name: 'Estación Experiencial',
    tag: 'CONTEXTO SITUADO',
    color: 'bg-cyan-600',
    badgeBg: 'bg-cyan-50 text-cyan-950 border-cyan-600',
    accentHex: '#0891b2',
    focus: 'Conecta el contenido textual con las vivencias, el entorno escolar y las problemáticas cotidianas del lector.',
    guidingQuestion:
      '¿De qué manera dialoga este texto con tu experiencia diaria en la escuela, la familia o la comunidad?',
    sampleMicrostructure:
      'Muchos estudiantes comparten noticias sin verificar su fuente cuando coinciden con lo que ya creen.',
    sampleFunctionality:
      'Ejemplifica cómo la falta de lectura crítica impacta directamente la conversación cotidiana juvenil.',
    sampleCritique:
      'En nuestro colegio esto ocurre a diario en grupos de mensajería; aplicar el prisma ayuda a frenar antes de reenviar.',
  },
];

export interface DelphiCriterion {
  criterion: string;
  shortLabel: string;
  questionNum: string;
  questionText: string;
  expertsMean: number;
  expertsSD: number;
  peersMean: number;
  peersSD: number;
  expertsAgreement: number;
  peersAgreement: number;
  consensus: string;
  isPartial: boolean;
}

export const DELPHI_CRITERIA: DelphiCriterion[] = [
  {
    criterion: 'Claridad',
    shortLabel: 'Claridad',
    questionNum: 'Ítem 1',
    questionText:
      'La metodología Aula Prisma-Viva presenta una estructura clara y comprensible en todas sus fases.',
    expertsMean: 3.83,
    expertsSD: 1.17,
    peersMean: 4.44,
    peersSD: 0.53,
    expertsAgreement: 66.7,
    peersAgreement: 100,
    consensus: 'Parcial (expertos < 70 %)',
    isPartial: true,
  },
  {
    criterion: 'Pertinencia',
    shortLabel: 'Pertinencia',
    questionNum: 'Ítem 2',
    questionText:
      'La metodología es pertinente para promover la comprensión crítica y profunda de textos en educación secundaria.',
    expertsMean: 4.33,
    expertsSD: 0.82,
    peersMean: 4.56,
    peersSD: 0.53,
    expertsAgreement: 83.3,
    peersAgreement: 100,
    consensus: 'Sí',
    isPartial: false,
  },
  {
    criterion: 'Estaciones prismáticas',
    shortLabel: 'Estaciones',
    questionNum: 'Ítem 3',
    questionText:
      'Las cinco estaciones prismáticas abordan dimensiones clave para una lectura crítica situada.',
    expertsMean: 4.83,
    expertsSD: 0.41,
    peersMean: 4.22,
    peersSD: 0.67,
    expertsAgreement: 100,
    peersAgreement: 88.9,
    consensus: 'Sí',
    isPartial: false,
  },
  {
    criterion: 'Coherencia',
    shortLabel: 'Coherencia',
    questionNum: 'Ítem 4',
    questionText: 'Las fases están articuladas de forma lógica y progresiva.',
    expertsMean: 4.5,
    expertsSD: 1.22,
    peersMean: 4.78,
    peersSD: 0.44,
    expertsAgreement: 83.3,
    peersAgreement: 100,
    consensus: 'Sí',
    isPartial: false,
  },
  {
    criterion: 'Dificultad de implementación',
    shortLabel: 'Implementación',
    questionNum: 'Ítem 5',
    questionText:
      'La metodología puede ser implementada sin requerimientos excesivos de recursos o infraestructura.',
    expertsMean: 4.67,
    expertsSD: 0.82,
    peersMean: 4.56,
    peersSD: 0.73,
    expertsAgreement: 83.3,
    peersAgreement: 88.9,
    consensus: 'Sí',
    isPartial: false,
  },
];

export interface JudgeProfile {
  code: string;
  role: 'Experto' | 'Par académico';
  degree: string;
}

export const JUDGES_TABLE_1: JudgeProfile[] = [
  { code: 'E1', role: 'Experto', degree: 'Doctorado en Ciencias Pedagógicas' },
  { code: 'E2', role: 'Experto', degree: 'Doctorado en Educación' },
  { code: 'E3', role: 'Experto', degree: 'Doctorado en Educación' },
  { code: 'E4', role: 'Experto', degree: 'Doctorado en Ciencias Pedagógicas' },
  { code: 'E5', role: 'Experto', degree: 'Doctorado en Ciencias Pedagógicas' },
  { code: 'E6', role: 'Experto', degree: 'Doctorado' },
  { code: 'P1', role: 'Par académico', degree: 'Maestría en Educación' },
  { code: 'P2', role: 'Par académico', degree: 'Licenciatura en Humanidades y Lengua Castellana' },
  { code: 'P3', role: 'Par académico', degree: 'Especialización en Tecnología Educativa' },
  { code: 'P4', role: 'Par académico', degree: 'Licenciatura en Humanidades y Lengua Castellana' },
  { code: 'P5', role: 'Par académico', degree: 'Maestría en Atención al Niño con Discapacidad' },
  { code: 'P6', role: 'Par académico', degree: 'Especialización en Didáctica' },
  { code: 'P7', role: 'Par académico', degree: 'Licenciatura en Literatura y Lengua Castellana' },
  { code: 'P8', role: 'Par académico', degree: 'Especialización en Didáctica' },
  { code: 'P9', role: 'Par académico', degree: 'Licenciatura en Diseño Industrial' },
];

export const PISA_COLOMBIA_DATA = [
  { year: '2018', score: 412, source: 'OCDE (2019)', note: 'Línea base reciente en lectura' },
  { year: '2022', score: 409, source: 'OCDE (2023)', note: '51 % por debajo del nivel 2 básico' },
  { year: '2025', score: 399, source: 'OCDE (2026)', note: '13 puntos por debajo de 2018' },
];

export const QUIZ_QUESTIONS = [
  {
    question:
      '¿Qué puntaje obtuvo el Índice de Validez de Contenido (IVC) general en la validación Delphi de Aula Prisma-Viva?',
    options: [
      'IVC = 0.75 (56/75 respuestas positivas), requiriendo segunda ronda',
      'IVC = 0.80 (60/75 respuestas positivas), justo en el umbral mínimo',
      'IVC = 0.91 (68/75 respuestas positivas), superando el umbral de 0.80 en una sola ronda',
      'IVC = 0.96 (72/75 respuestas positivas), con consenso total en los cinco criterios',
    ],
    correctAnswer: 2,
    feedback:
      'Correcto: se registraron 68 valoraciones positivas (4 o 5 en escala Likert) de un total de 75 respuestas (15 jueces × 5 ítems), logrando un IVC general = 0.91, muy por encima del 0.80 requerido, por lo que una sola ronda fue suficiente.',
  },
  {
    question:
      'En la Tabla 5 del consenso Delphi, ¿en cuál criterio se registró un consenso parcial entre los jueces expertos?',
    options: [
      'Estaciones prismáticas (66.7 % en pares académicos)',
      'Claridad (66.7 % de acuerdo en expertos frente a 100 % en pares académicos)',
      'Dificultad de implementación (66.7 % en expertos por falta de infraestructura)',
      'Coherencia (66.7 % en expertos por orden de las fases)',
    ],
    correctAnswer: 1,
    feedback:
      'Exacto: en Claridad los expertos alcanzaron un 66.7 % de acuerdo (por debajo del 70 %, con M = 3.83 y DE = 1.17), mientras los pares lograron 100 %. Esto mostró la necesidad de añadir ejemplos, definiciones y descripciones complementarias al instrumento.',
  },
  {
    question:
      'En el organizador gráfico del Prisma Conceptual (Figura 1), ¿qué niveles de lectura corresponden al cuadro del título y al triángulo del tema general?',
    options: [
      'Ambos corresponden exclusivamente al nivel crítico-intertextual',
      'Cuadro (título) = nivel literal; Triángulo (tema general) = nivel inferencial',
      'Cuadro (título) = nivel inferencial; Triángulo (tema general) = nivel literal',
      'Cuadro (título) = funcionalidad; Triángulo (tema general) = microestructura',
    ],
    correctAnswer: 1,
    feedback:
      'Así es: el cuadro recoge el título explícito del texto (nivel literal), el triángulo formula el tema general (nivel inferencial) y los rectángulos laterales integran microestructura, funcionalidad y crítica.',
  },
  {
    question:
      '¿Cuáles son las cinco dimensiones que estructuran las estaciones prismáticas rotativas (cada 5 minutos) en la Fase 3?',
    options: [
      'Literal, inferencial, gramatical, sintáctica y ortográfica',
      'Cognitiva, emocional, digital, lúdica y evaluativa',
      'Ética, ideológica, estética, epistemológica y experiencial',
      'Histórica, económica, política, jurídica y psicológica',
    ],
    correctAnswer: 2,
    feedback:
      'Correcto: en la Fase 3 los equipos rotan cada 5 minutos por las cinco estaciones prismáticas —ética, ideológica, estética, epistemológica y experiencial— para construir una interpretación multivocal y situada.',
  },
  {
    question:
      '¿Cuál es la principal limitación metodológica que los autores señalan explícitamente en las conclusiones del estudio?',
    options: [
      'La muestra no incluyó doctores en educación en el panel de expertos',
      'La escala Likert de cinco puntos resultó insuficiente para medir consenso',
      'Se evaluó únicamente la validez de contenido (revisión teórica), sin comprobar aún la validez de aplicación empírica en aula real con estudiantes',
      'Las estaciones prismáticas requieren equipamiento tecnológico costoso en secundaria',
    ],
    correctAnswer: 2,
    feedback:
      'Exacto: el estudio validó el contenido de la metodología con 15 jueces, pero aún requiere avanzar hacia estudios cuasiexperimentales o mixtos en aulas reales de secundaria para contrastar la validez de contenido con la validez práctica.',
  },
];
