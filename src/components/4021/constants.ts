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
  objective:
    'Validar la metodología activa Aula Prisma-Viva como estrategia pedagógica para el fortalecimiento de la comprensión lectora crítica en educación secundaria, mediante la aplicación del método Delphi con expertos y pares académicos, utilizando una escala de valoración tipo Likert.',
  abstract:
    'El presente estudio validó la metodología activa Aula Prisma-Viva, diseñada para fortalecer la comprensión lectora crítica en educación secundaria mediante el prisma conceptual como organizador gráfico en cinco fases. A través del método Delphi (6 expertos y 9 pares académicos), se obtuvo un IVC general de 0.91 (68/75), demostrando la solidez de contenido y aplicabilidad de la propuesta, al tiempo que se señala la necesidad de avanzar hacia la validación práctica en aulas reales.',
  keywords: [
    'Lectura crítica',
    'Metodologías activas',
    'Validación de contenido',
    'Método Delphi',
    'Educación secundaria',
  ],
};

export interface TheoreticalPillar {
  id: string;
  tag: string;
  title: string;
  lead: string;
  authors: {
    citation: string;
    contribution: string;
  }[];
  keyQuote: {
    text: string;
    author: string;
  };
  pedagogicalTakeaway: string;
}

export const THEORETICAL_PILLARS: TheoreticalPillar[] = [
  {
    id: 'lectura-critica',
    tag: 'EJE 01 · PÁGS. 2–4',
    title: 'Cogitaciones en torno a la lectura crítica y su base neurocognitiva',
    lead: 'Leer críticamente trasciende la decodificación de signos: integra redes cerebrales plásticas, interacción lector-texto-contexto y emancipación social en tres niveles complementarios (literal, inferencial y crítico).',
    authors: [
      {
        citation: 'Herrera-Nuñez y Dapelo (2022)',
        contribution:
          'Las estrategias de lectura se correlacionan directa y significativamente con el rendimiento académico, especialmente en estudiantes de educación media con bajo rendimiento.',
      },
      {
        citation: 'Dehaene et al. (2015) y Perdue et al. (2022)',
        contribution:
          'Desde la neurocognición, leer coordina redes visuales, fonológicas, lingüísticas y semánticas; su práctica sostenida induce neuroplasticidad que fortalece la construcción de significados.',
      },
      {
        citation: 'Camarillo-Salazar et al. (2021)',
        contribution:
          'En el Modelo Simple de Lectura, la comprensión lectora emerge de la interacción entre decodificación y comprensión lingüística, base que la lectura crítica supera hacia tres niveles.',
      },
      {
        citation: 'González-Morales (2021) y Nascimento-Ferreira et al. (2022)',
        contribution:
          'Aplicar el pensamiento crítico a la lectura exige considerar particularidades textuales, generación del discurso y contexto situado del lector (modelos interactivos freireanos).',
      },
      {
        citation: 'Cobos-Aguilar (2016) y Estrada-Esquivel et al. (2025)',
        contribution:
          'Leer críticamente implica confrontar la postura propia con el autor, descubrir supuestos implícitos y formar sujetos emancipadores capaces de impulsar un cambio social.',
      },
    ],
    keyQuote: {
      text: 'La lectura crítica implica confrontar la postura propia con el texto, descubrir supuestos implícitos, analizar argumentos y proponer planteamientos que superen o modifiquen lo dicho por el autor.',
      author: 'Cobos-Aguilar (2016, p. 116), citado en Franco-Gallego et al. (2027, p. 4)',
    },
    pedagogicalTakeaway:
      'La escuela secundaria no puede quedarse en decodificar información literal; debe crear situaciones cognitivas de diálogo, inferencia y análisis crítico del discurso.',
  },
  {
    id: 'metodologias-activas',
    tag: 'EJE 02 · PÁGS. 4–5',
    title: 'Metodologías activas en el desarrollo del pensamiento crítico',
    lead: 'Las metodologías activas desplazan al estudiante de receptor pasivo a protagonista de su aprendizaje cooperativo, transformando simultáneamente el estilo de enseñanza docente.',
    authors: [
      {
        citation: 'Silva-Acuña et al. (2024)',
        contribution:
          'Se centran en el desarrollo de habilidades y competencias mediante participación activa, interacción social y construcción colectiva de saberes.',
      },
      {
        citation: 'Villalobos-López (2022)',
        contribution:
          'Fomentan la participación integral y dinámica del estudiante reconociendo sus intereses, experiencias y contextos particulares.',
      },
      {
        citation: 'Escarbajal-Frutos y Martínez-Galera (2023)',
        contribution:
          'Estrategias cooperativas como el ABP y el aprendizaje basado en retos producen beneficios simultáneos a nivel social, académico y afectivo.',
      },
      {
        citation: 'Cárdenas-Cordero et al. (2023)',
        contribution:
          'Repercuten también en el profesorado: aseguran que los estilos de enseñanza en el interaprendizaje provoquen pensamiento crítico y reflexivo.',
      },
      {
        citation: 'Buenaño-Barreno et al. (2021) y Sánchez-Gonzales y Nagamine-Miyashiro (2021)',
        contribution:
          'Potencian trabajo autónomo, compromiso, responsabilidad, proactividad y resolución de conflictos mediante ABP y aprendizaje basado en problemas.',
      },
    ],
    keyQuote: {
      text: 'El rol de las metodologías activas de aprendizaje se centra en fomentar la participación integral y dinámica del estudiante en su propio proceso, en lugar de ser solo receptor de conocimientos.',
      author: 'Villalobos-López (2022, p. 47), citado en Franco-Gallego et al. (2027, p. 4)',
    },
    pedagogicalTakeaway:
      'El fortalecimiento de la lectura crítica exige vincular dimensiones cognitivas, cooperativas y afectivas dentro de una secuencia didáctica estructurada.',
  },
  {
    id: 'prisma-conceptual',
    tag: 'EJE 03 · PÁGS. 5–6',
    title: 'El prisma conceptual como organizador gráfico integral',
    lead: 'Propuesto previamente por Franco-Gallego (2024a, 2024b), el prisma conceptual reúne en una única arquitectura visual los niveles literal, inferencial y crítico, impactando rendimiento y autoconfianza.',
    authors: [
      {
        citation: 'Franco-Gallego (2024b, p. 8)',
        contribution:
          'Desarrolla elementos visuales enfocados en los tres niveles de lectura crítica dentro de una sola estructura coherente (también aplicado con estudiantes con barreras para el aprendizaje).',
      },
      {
        citation: 'Franco-Gallego (2024a, p. 15)',
        contribution:
          'Su estructura clara y sencilla facilita la organización y el procesamiento de contenidos, repercutiendo en un incremento del rendimiento académico y la autoconfianza estudiantil.',
      },
    ],
    keyQuote: {
      text: 'Su estructura clara y sencilla ha facilitado la organización y procesamiento de los contenidos, lo que ha repercutido en un incremento del rendimiento académico y la autoconfianza de los estudiantes.',
      author: 'Franco-Gallego (2024a, p. 15), citado en Franco-Gallego et al. (2027, p. 6)',
    },
    pedagogicalTakeaway:
      'En el diseño base (Fig. 1) emplea 3 rectángulos laterales; en Aula Prisma-Viva se expande a 5 rectángulos, uno por cada dimensión prismática de análisis.',
  },
  {
    id: 'validacion-delphi',
    tag: 'EJE 04 · PÁGS. 8–11',
    title: 'Validación rigurosa de metodologías educativas y método Delphi',
    lead: 'Diseñar una estrategia emergente no basta: requiere pasar por juicio objetivo de voces autorizadas mediante enfoque mixto (escala Likert + análisis cualitativo de observaciones).',
    authors: [
      {
        citation: 'Abad-Basantes et al. (2024)',
        contribution:
          'Toda metodología emergente debe pasar por análisis, evaluación y validación de terceros conocedores para alcanzar objetividad y mayor alcance educativo.',
      },
      {
        citation: 'Luna-López et al. (2024)',
        contribution:
          'Es crucial verificar la idoneidad de los jueces según su educación formal y trayectoria profesional para que su juicio mejore realmente el objeto validado.',
      },
      {
        citation: 'Cañizares-Cedeño y Suárez-Mena (2022)',
        contribution:
          'El método Delphi es una técnica cualitativa de consenso basada en voces autorizadas de gran experiencia, idónea en campos emergentes con antecedentes dispersos.',
      },
      {
        citation: 'Ramírez-Chávez y Ramírez-Torres (2024) y Munaretto et al. (2013)',
        contribution:
          'Sistematizan el ciclo Delphi (definición del problema, validación por rondas, diseño de pretest, selección de jueces y ajustes) integrando análisis cuantitativos hasta el consenso.',
      },
      {
        citation: 'Astudillo-Torres y Chevez-Ponce (2021)',
        contribution:
          'Los cuestionarios con escala Likert de 5 puntos (de Totalmente en desacuerdo a Totalmente de acuerdo) sistematizan objetivamente las posturas de los jueces.',
      },
    ],
    keyQuote: {
      text: 'Este método se fundamenta en los criterios de voces autorizadas y de gran experiencia sobre el objeto de estudio en cuestión.',
      author: 'Cañizares-Cedeño y Suárez-Mena (2022, p. 531), citado en Franco-Gallego et al. (2027, p. 8)',
    },
    pedagogicalTakeaway:
      'El estudio combinó enfoque cualitativo (categorías y observaciones abiertas) y cuantitativo (medias, DE, % de acuerdo e IVC general) con 15 jueces idóneos.',
  },
];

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
      'El docente selecciona el texto a analizar, formula preguntas detonadoras que motivan el diálogo, realiza la presentación visual del prisma conceptual y conforma los equipos de trabajo.',
    actions: [
      'Selección intencionada del texto crítico',
      'Preguntas detonadoras formuladas por el docente',
      'Presentación visual del prisma conceptual',
      'Conformación de equipos colaborativos de trabajo',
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
      'Los estudiantes realizan una lectura individual o compartida para explorar el texto mediante subrayados, iconos, anotaciones marginales y primeras interpretaciones.',
    actions: [
      'Lectura individual o compartida del documento',
      'Subrayado selectivo de ideas relevantes',
      'Uso de iconos y anotaciones propias sobre el texto',
      'Registro de primeras interpretaciones e hipótesis',
    ],
    classroomOutcome: 'Texto intervenido activamente y apropiado por cada estudiante.',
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
      'El aula se organiza en cinco estaciones (ética, ideológica, estética, epistemológica y experiencial). Los grupos rotan cada cinco minutos respondiendo preguntas alusivas mediante lluvias de ideas o conceptos.',
    actions: [
      'Rotación grupal cada 5 minutos por las 5 dimensiones',
      'Respuestas colaborativas con lluvias de ideas o conceptos',
      'Interpretación multivocal desde ángulos complementarios',
      'Problematización ética, epistemológica e ideológica del texto',
    ],
    classroomOutcome: 'Descomposición crítica del discurso desde cinco lentes situados.',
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
      'Cada estudiante desarrolla su propio prisma conceptual a partir de las reflexiones de las estaciones: cuadro (título), triángulo (tema general) y cinco rectángulos laterales (uno por dimensión) con tres cuadrículas cada uno.',
    actions: [
      'Cuadro: registro explícito del título (nivel literal)',
      'Triángulo: síntesis del tema general (nivel inferencial)',
      'Cinco rectángulos laterales: una dimensión de análisis por bloque',
      'Tres cuadrículas por rectángulo: microestructura, funcionalidad y crítica',
    ],
    classroomOutcome: 'Prisma conceptual individual estructurado, multivocal y argumentado.',
  },
  {
    id: 5,
    code: 'FASE 05',
    name: 'Cierre colectivo y metacognición',
    shortName: 'Cierre',
    duration: 'Socialización',
    level: 'Metacognición y reconstrucción',
    color: 'bg-amber-600',
    accentHex: '#d97706',
    summary:
      'Socialización de los prismas conceptuales por grupo, evaluación y reconstrucción colectiva: el equipo puede escoger el mejor prisma, alimentar uno existente o construir uno nuevo desde cero.',
    actions: [
      'Socialización de prismas conceptuales por equipo',
      'Evaluación crítica entre pares de los argumentos construidos',
      'Reconstrucción: elegir el mejor, alimentar alguno o crear uno desde cero',
      'Cierre metacognitivo sobre cómo evolucionó la comprensión del texto',
    ],
    classroomOutcome: 'Producción colectiva con sentido y conciencia metacognitiva del proceso lector.',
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
    focus: 'Analiza los dilemas morales, el pensamiento ético, los valores en juego y las consecuencias humanas en el discurso.',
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

export const DELPHI_STAGES_FIG3 = [
  {
    stage: 'Primera etapa',
    label: 'Definición del problema',
    detail:
      'Delimitación de la brecha de comprensión lectora crítica en secundaria y de los atributos pedagógicos de Aula Prisma-Viva a validar.',
    color: 'bg-violet-600',
  },
  {
    stage: 'Segunda etapa',
    label: 'Validación (primera y segunda ronda)',
    detail:
      'Aplicación del cuestionario Likert con espacio abierto de observaciones; en este estudio el IVC = 0.91 (> 0.80) hizo suficiente una sola ronda.',
    color: 'bg-emerald-600',
  },
  {
    stage: 'Tercera etapa',
    label: 'Diseño de pretest',
    detail:
      'Construcción del cuestionario de 5 ítems articulados en cuatro dimensiones: claridad, pertinencia, coherencia y dificultad de implementación.',
    color: 'bg-cyan-600',
  },
  {
    stage: 'Cuarta etapa',
    label: 'Selección de participantes',
    detail:
      'Convocatoria intencionada de 15 jueces idóneos (6 doctores expertos + 9 pares académicos con trayectoria en educación, lengua y didáctica).',
    color: 'bg-amber-500',
  },
  {
    stage: 'Quinta etapa',
    label: 'Ajustes y aplicación de pretest',
    detail:
      'Integración de observaciones cualitativas (ejemplos, definiciones y descripciones en Claridad) para optimizar la transferencia del instrumento.',
    color: 'bg-rose-600',
  },
];

export interface DelphiCriterion {
  criterion: string;
  macroCriterion: string;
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
    macroCriterion: 'Claridad (comprensión lingüística)',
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
    macroCriterion: 'Pertinencia (relación con objetivos)',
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
    macroCriterion: 'Pertinencia (funcionalidad de estaciones)',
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
    macroCriterion: 'Coherencia (consistencia interna)',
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
    macroCriterion: 'Viabilidad en contextos reales',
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

export const QUALITATIVE_OBSERVATIONS = {
  experts: {
    title: 'Patrones cualitativos — Expertos (n = 6)',
    points: [
      'Organización lógica y secuencia progresiva de fases orientadas a la comprensión lectora crítica.',
      'Capacidad del enfoque para promover transmisión de información, aprendizajes significativos y activación de procesos cognitivos vinculados a la lectura.',
      'Valoración positiva de la representación visual (prisma conceptual) y su secuenciación como herramientas para planificar actividades.',
      'Exigencia crítica en Claridad: necesidad de incorporar ejemplos, definiciones y descripciones complementarias al instrumento sistematizado.',
    ],
  },
  peers: {
    title: 'Patrones cualitativos — Pares académicos (n = 9)',
    points: [
      'Coincidencia plena en que la metodología expresa una estructura clara, coherente y progresiva (100 % en Claridad, Pertinencia y Coherencia).',
      'Naturaleza innovadora y atractiva con alto potencial para generar motivación estudiantil en educación secundaria.',
      'Las cinco estaciones prismáticas presentan una secuencia lógica que posibilita el desarrollo de aprendizajes situados.',
      'Alta viabilidad operativa sin depender de recursos tecnológicos costosos ni infraestructura extraordinaria.',
    ],
  },
};

export const DISCUSSION_AND_ROADMAP = {
  discussionDialogues: [
    {
      axis: 'Solidez estructural de metodologías activas',
      finding: 'IVC general = 0.91 confirma adecuación y coherencia para grados de secundaria.',
      dialogue:
        'Converge con Abad-Basantes et al. (2024) y Buenaño-Barreno et al. (2021): toda metodología activa requiere estructuraciones claras y definidas para fortalecer el aprendizaje.',
    },
    {
      axis: 'Orden progresivo y reflexión crítica',
      finding: 'Coherencia alcanzó M = 4.78 en pares (100 %) y M = 4.50 en expertos (83.3 %).',
      dialogue:
        'Coincide con Escarbajal-Frutos y Martínez-Galera (2023): el orden constante de las etapas favorece la reflexión crítica y la construcción colectiva del conocimiento.',
    },
    {
      axis: 'Rigor y minuciosidad en Claridad',
      finding: 'Consenso parcial en expertos (66.7 %, < 70 %) reveló brechas descriptivas.',
      dialogue:
        'Se alinea con Luna-López et al. (2024) y Cañizares-Cedeño y Suárez-Mena (2022): la minuciosidad al sistematizar ejemplos y definiciones impacta directamente la aplicabilidad docente.',
    },
    {
      axis: 'Sinergia cognitivo-social',
      finding: 'Estaciones prismáticas lideraron la valoración de expertos (M = 4.83, DE = 0.41, 100 %).',
      dialogue:
        'Refuerza a Cárdenas-Cordero et al. (2023): la lectura crítica se potencia cuando las metodologías vinculan procesos cognitivos individuales con interacción social.',
    },
  ],
  limitation: {
    title: 'Validez de contenido ≠ Validez de aplicación práctica',
    text: 'El proceso se concentró exclusivamente en la validez de contenido (revisión teórica de claridad, pertinencia, coherencia y viabilidad por jueces). Aún no se ha comprobado empíricamente el funcionamiento de Aula Prisma-Viva en situaciones reales de aula con estudiantes de secundaria.',
  },
  roadmapSteps: [
    {
      step: '01 · Voz estudiantil',
      detail:
        'Trascender el juicio exclusivo de expertos y someter la metodología a la valoración directa de los propios estudiantes beneficiarios.',
    },
    {
      step: '02 · Intervención empírica',
      detail:
        'Implementar diseños cuasiexperimentales o de métodos mixtos con mediciones antes y después (pretest/postest) en contextos reales de secundaria.',
    },
    {
      step: '03 · Evaluación en 4 dimensiones',
      detail:
        'Diseñar y validar instrumentos que midan comprensión literal, inferencial, pragmática o funcional y crítico-intertextual.',
    },
    {
      step: '04 · Triangulación formativa',
      detail:
        'Complementar pruebas con rúbricas de desempeño, registros de observación en aula y procesos de reflexión metacognitiva.',
    },
  ],
  ethicsAndCredit: {
    ethics:
      'Estándares éticos internacionales: participación libre y voluntaria mediante consentimiento informado, confidencialidad y anonimato.',
    funding: 'Sin financiación específica de organismos públicos, comerciales ni sin fines de lucro. Sin conflictos de intereses.',
    openScience:
      'Objetos de Ciencia Abierta: datos disponibles previa solicitud razonable al autor correspondiente, sujetos a evaluación ética y uso exclusivamente académico.',
    credits: [
      {
        name: 'Darwin-Valmore Franco-Gallego',
        roles:
          'Análisis formal; Conceptualización; Curación de datos; Escritura - borrador original; Investigación; Metodología; Validación.',
      },
      {
        name: 'Olga-Lucía Agudelo-Velásquez',
        roles: 'Administración del proyecto; Escritura - revisión y edición; Supervisión.',
      },
      {
        name: 'Melania Sánchez-Masiá',
        roles: 'Administración del proyecto; Escritura - revisión y edición.',
      },
      {
        name: 'Iban Mañas-Navarrete',
        roles: 'Administración del proyecto; Escritura - revisión y edición.',
      },
    ],
  },
};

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
  { year: '2022', score: 409, source: 'OCDE (2023)', note: '51 % bajo el nivel 2 básico' },
  {
    year: '2025',
    score: 399,
    source: 'OCDE (2026)',
    note: 'Debajo de 2018 (variación 2022–2025 no significativa)',
  },
];

export type CompetencyDomain =
  | 'Fundamento Teórico'
  | 'Diseño Didáctico'
  | 'Evidencia Delphi'
  | 'Rigor y Proyección';

export interface PedagogicalQuizItem {
  id: number;
  domain: CompetencyDomain;
  bloomLevel: string;
  sectionRef: string;
  scenario?: string;
  question: string;
  hint: string;
  options: {
    text: string;
    diagnostic: string;
  }[];
  correctAnswer: number;
  deepExplanation: string;
  takeaway: string;
}

export const QUIZ_QUESTIONS: PedagogicalQuizItem[] = [
  {
    id: 1,
    domain: 'Fundamento Teórico',
    bloomLevel: 'Comprensión y Análisis',
    sectionRef: 'Introducción · Pág. 3 (PISA & Neurocognición)',
    scenario:
      'Un equipo directivo revisa los puntajes de lectura de Colombia en PISA (412 en 2018, 409 en 2022 y 399 en 2025) y nota que la diferencia entre 2022 y 2025 no fue estadísticamente significativa.',
    question:
      'Según el diagnóstico del artículo, ¿por qué estos datos siguen justificando urgentemente una metodología activa de lectura crítica con base neurocognitiva?',
    hint: 'Observa la comparación 2025 vs. 2018, el porcentaje bajo el nivel 2 en 2022 y el papel de la neuroplasticidad (Perdue et al., 2022).',
    options: [
      {
        text: 'Porque el resultado de 2025 cayó por debajo del nivel de 2018 y en 2022 el 51 % quedó bajo el umbral básico (nivel 2), lo que exige prácticas sostenidas que activen la neuroplasticidad más allá de la decodificación.',
        diagnostic:
          'Interpretación rigurosa: integra el matiz estadístico (2022–2025 no significativo, pero inferior a 2018), la brecha estructural del 51 % bajo nivel 2 y la base neurocognitiva.',
      },
      {
        text: 'Porque la caída de 10 puntos entre 2022 y 2025 fue la mayor pérdida estadísticamente significativa registrada en la región latinoamericana.',
        diagnostic:
          'Imprecisión estadística: el artículo advierte explícitamente (pág. 3) que la variación entre 2022 y 2025 NO fue estadísticamente significativa; la alerta proviene del retroceso respecto a 2018 y del 51 % bajo el nivel 2.',
      },
      {
        text: 'Porque desde la neurocognición basta con entrenar la decodificación fonológica repetitiva para superar el umbral básico de PISA.',
        diagnostic:
          'Error conceptual: citando a Dehaene et al. (2015) y Perdue et al. (2022), los autores enfatizan que enseñar a leer NO debe limitarse a decodificar, sino activar redes visuales, fonológicas, lingüísticas y semánticas mediante inferencia y análisis crítico.',
      },
      {
        text: 'Porque los resultados PISA demuestran que el rendimiento académico no guarda relación con las estrategias de lectura en educación media.',
        diagnostic:
          'Contradice la evidencia citada: Herrera-Nuñez y Dapelo (2022, p. 1) muestran una correlación directa y significativa entre estrategias de lectura y rendimiento académico, especialmente en estudiantes de bajo rendimiento.',
      },
    ],
    correctAnswer: 0,
    deepExplanation:
      'El artículo evita el sensacionalismo estadístico: reconoce que la variación 2022–2025 (409 a 399) no fue estadísticamente significativa, pero subraya dos hechos contundentes: 2025 se situó por debajo de 2018 (412) y el 51 % de los estudiantes en 2022 no alcanzó el nivel 2. Al articularlo con la neuroplasticidad (Dehaene et al., 2015; Perdue et al., 2022), concluye que se requieren prácticas sostenidas de interpretación, inferencia y análisis crítico.',
    takeaway:
      'Leer datos educativos con rigor significa distinguir significancia estadística interanual de tendencias estructurales acumuladas.',
  },
  {
    id: 2,
    domain: 'Fundamento Teórico',
    bloomLevel: 'Análisis Conceptual',
    sectionRef: 'Marco Teórico · Págs. 3–5 (Lectura crítica y metodologías activas)',
    question:
      '¿Cómo trasciende la lectura crítica al Modelo Simple de Lectura (Camarillo-Salazar et al., 2021) según el marco teórico construido por los autores?',
    hint: 'Recuerda qué añade el diálogo con el texto (Cobos-Aguilar, 2016), el contexto del lector (Nascimento-Ferreira et al., 2022) y el cambio social (Estrada-Esquivel et al., 2025).',
    options: [
      {
        text: 'Reemplaza por completo la decodificación lingüística por debates orales grupales sin análisis textual.',
        diagnostic:
          'Falsa dicotomía: la lectura crítica no elimina lo literal ni la decodificación, sino que integra de forma complementaria los niveles literal, inferencial y crítico.',
      },
      {
        text: 'Parte de decodificación y comprensión lingüística, pero añade confrontación de postura, detección de supuestos implícitos, mediación contextual del lector y proyección hacia la transformación social.',
        diagnostic:
          'Síntesis conceptual precisa: articula el Modelo Simple con los aportes de González-Morales (2021), Nascimento-Ferreira et al. (2022), Cobos-Aguilar (2016) y Estrada-Esquivel et al. (2025).',
      },
      {
        text: 'Se limita a medir velocidad lectora y memorización de ideas principales en pruebas estandarizadas individuales.',
        diagnostic:
          'Visión reduccionista: contradice la definición de lectura crítica como interacción activa entre pensamiento crítico, particularidades textuales y trabajo cooperativo.',
      },
      {
        text: 'Depende únicamente de recursos digitales avanzados para garantizar la participación activa del estudiante.',
        diagnostic:
          'Confunde medio con pedagogía: en las metodologías activas (Villalobos-López, 2022; Escarbajal-Frutos y Martínez-Galera, 2023) el eje es el protagonismo estudiantil y la interacción cooperativa, no la infraestructura costosa.',
      },
    ],
    correctAnswer: 1,
    deepExplanation:
      'Mientras el Modelo Simple explica la comprensión como el producto de decodificación × comprensión lingüística, la lectura crítica lleva ese vínculo a tres niveles complementarios (literal, inferencial y crítico). Exige dialogar con el autor, desenmascarar supuestos implícitos (Cobos-Aguilar, 2016), redefinir el sentido desde el contexto situado del lector (Nascimento-Ferreira et al., 2022) y concebir la lectura como herramienta de cambio social (Estrada-Esquivel et al., 2025).',
    takeaway:
      'Comprender literalmente lo que dice un texto es apenas el punto de partida; leer críticamente es dialogar con él y superarlo argumentativamente.',
  },
  {
    id: 3,
    domain: 'Diseño Didáctico',
    bloomLevel: 'Aplicación · Caso de Aula',
    sectionRef: 'El Prisma Conceptual · Figura 1 y Págs. 5–7',
    scenario:
      'En clase de 9.º grado, una estudiante trabaja con el Prisma Conceptual sobre una columna de opinión. Escribe: «Esta idea secundaria es clave porque conecta la falta de bibliotecas escolares con la desigualdad territorial del país, sosteniendo toda la tesis del autor».',
    question:
      '¿En qué componente exacto del Prisma Conceptual debe ubicar esa producción y qué diferencia ese bloque de las otras cuadrículas?',
    hint: 'Observa que la estudiante NO solo copió una idea ni debatió aún contra el autor: está explicando el papel/propósito que cumple esa idea en el texto.',
    options: [
      {
        text: 'En el Cuadro superior, porque recoge el título explícito del texto desde el nivel literal.',
        diagnostic:
          'Ubicación incorrecta: el cuadro superior corresponde únicamente al título explícito del texto (nivel literal).',
      },
      {
        text: 'En la cuadrícula de Microestructura, porque consiste en extraer literalmente una idea secundaria del texto.',
        diagnostic:
          'Confusión frecuente: la Microestructura extrae la idea secundaria explícita (nivel literal), pero aquí la estudiante está explicando POR QUÉ esa idea es fundamental para el texto.',
      },
      {
        text: 'En la cuadrícula de Funcionalidad, porque explica el propósito y la importancia de una microestructura para el desarrollo del tema y del texto en general.',
        diagnostic:
          'Aplicación exacta: distingue correctamente Microestructura (qué dice la idea), Funcionalidad (qué papel cumple en el texto) y Crítica (postura propia o diálogo intertextual).',
      },
      {
        text: 'En la cuadrícula de Crítica, porque ya confronta al autor con otros textos o escenarios externos.',
        diagnostic:
          'Salto prematuro: la estudiante explica la lógica interna del autor ("sosteniendo toda la tesis"), pero todavía no emite su postura valorativa ni la contrasta con otros escenarios o textos.',
      },
    ],
    correctAnswer: 2,
    deepExplanation:
      'El poder didáctico del Prisma Conceptual radica en hacer visible la transición cognitiva: Cuadro (título, literal) → Triángulo (tema general, inferencial) → Rectángulos laterales divididos en tres cuadrículas: 1) Microestructura (extraer idea secundaria, literal), 2) Funcionalidad (explicar su papel en el tema/texto) y 3) Crítica (postura argumentativa propia o diálogo con otros escenarios/textos).',
    takeaway:
      'La cuadrícula de Funcionalidad es el puente cognitivo que impide pasar abruptamente del copiado literal a opiniones sin sustento textual.',
  },
  {
    id: 4,
    domain: 'Diseño Didáctico',
    bloomLevel: 'Aplicación · Secuencia Aula Prisma-Viva',
    sectionRef: 'Metodología Aula Prisma-Viva · Figura 2 y Págs. 6–7',
    scenario:
      'Durante la Fase 3 de Aula Prisma-Viva, un equipo rota cada 5 minutos por las estaciones. En una estación cuestionan qué fuentes verificables respaldan las cifras del artículo y en la siguiente analizan qué intereses de poder oculta el autor.',
    question:
      '¿Qué estaciones acaban de recorrer y qué ocurre inmediatamente después en las Fases 4 y 5?',
    hint: 'Vincula «fuentes y validez» con una estación y «poder e intereses» con otra; luego revisa la secuencia de la Figura 2 (Bitácora/síntesis → Cierre colectivo).',
    options: [
      {
        text: 'Recorrieron Estética y Experiencial; luego en Fase 4 el docente califica las lluvias de ideas y en Fase 5 se repite la lectura literal.',
        diagnostic:
          'Error doble: Estética aborda forma/lenguaje y Experiencial conecta vivencias propias; además, la Fase 4 es síntesis individual del prisma y la Fase 5 es socialización y reconstrucción colectiva.',
      },
      {
        text: 'Recorrieron Epistemológica e Ideológica; luego en Fase 4 cada estudiante sintetiza su propio prisma conceptual y en Fase 5 el grupo socializa, evalúa y reconstruye un prisma colectivo.',
        diagnostic:
          'Dominio completo de la arquitectura: identifica las dimensiones exactas y la progresión clave de lo grupal-rotativo (Fase 3) → síntesis individual (Fase 4) → reconstrucción metacognitiva colectiva (Fase 5).',
      },
      {
        text: 'Recorrieron Ética y Epistemológica; luego en Fase 4 se conforman los equipos de trabajo y en Fase 5 se subrayan iconos del texto.',
        diagnostic:
          'Secuencia invertida: la conformación de equipos ocurre en la Fase 1 (Activación) y los subrayados/iconos en la Fase 2 (Lectura creativa), antes de las estaciones.',
      },
      {
        text: 'Recorrieron Ideológica y Ética; luego el proceso culmina porque las cinco estaciones sustituyen al prisma conceptual.',
        diagnostic:
          'Comprensión incompleta: las estaciones no sustituyen al prisma; son el insumo multidimensional para construir los cinco rectángulos del prisma conceptual en la Fase 4 y reconstruirlo en la Fase 5.',
      },
    ],
    correctAnswer: 1,
    deepExplanation:
      'Aula Prisma-Viva articula deliberadamente el aprendizaje individual y colaborativo: Fase 1 (Activación y equipos) → Fase 2 (Lectura creativa con subrayados/iconos) → Fase 3 (5 estaciones prismáticas rotativas cada 5 min: ética, ideológica, estética, epistemológica y experiencial) → Fase 4 (Bitácora y síntesis individual del prisma) → Fase 5 (Cierre colectivo: socializar, evaluar y escoger, alimentar o crear desde cero un prisma grupal).',
    takeaway:
      'La alternancia entre divergencia grupal (estaciones), convergencia individual (bitácora) y reconstrucción colectiva (cierre) sostiene la metacognición.',
  },
  {
    id: 5,
    domain: 'Evidencia Delphi',
    bloomLevel: 'Análisis de Datos · Tablas 3, 4 y 5',
    sectionRef: 'Resultados y Discusión · Págs. 11–13',
    scenario:
      'Al auditar la Tabla 5 del estudio, observas que el criterio «Claridad» obtuvo 100 % de acuerdo en pares académicos (M = 4.44, DE = 0.53), pero solo 66.7 % en expertos (M = 3.83, DE = 1.17), quedando marcado como «Parcial (expertos < 70 %)».',
    question:
      '¿Qué lectura metodológica y decisión de mejora se desprende rigurosamente de esta divergencia entre expertos y pares?',
    hint: 'Revisa la Discusión (pág. 13): ¿los jueces rechazaron la metodología o señalaron qué faltaba en la sistematización del instrumento?',
    options: [
      {
        text: 'Invalida toda la metodología porque un consenso parcial en un ítem anula automáticamente un IVC global de 0.91.',
        diagnostic:
          'Sobrerreacción metodológica: el IVC general (0.91) superó ampliamente el umbral de 0.80 y 4 de 5 criterios lograron consenso pleno en ambos grupos; un consenso parcial orienta ajustes focalizados, no el descarte.',
      },
      {
        text: 'Debe ignorarse la valoración de los expertos porque los 9 pares académicos (que son mayoría) alcanzaron 100 % de acuerdo.',
        diagnostic:
          'Sesgo mayoritario: el método Delphi valora cualitativamente la voz especializada de los doctores expertos precisamente para detectar vacíos técnicos que otros perfiles pueden pasar por alto.',
      },
      {
        text: 'Evidencia mayor exigencia de los expertos en la sistematización documental y señala la necesidad de incorporar ejemplos, definiciones y descripciones complementarias para facilitar su aplicación en otros escenarios.',
        diagnostic:
          'Análisis exacto (pág. 13): une el dato cuantitativo (66.7 %, alta DE = 1.17) con el hallazgo cualitativo de la Discusión y los postulados de Luna-López et al. (2024).',
      },
      {
        text: 'Demuestra que los docentes de secundaria no comprendieron las cinco estaciones prismáticas.',
        diagnostic:
          'Contradice los datos: los pares académicos (docentes en ejercicio) otorgaron 100 % de acuerdo en Claridad y 88.9 % en Estaciones prismáticas; quienes pidieron mayor explicitación documental fueron los doctores expertos.',
      },
    ],
    correctAnswer: 2,
    deepExplanation:
      'En la Discusión (pág. 13), los autores interpretan la postura más exigente de los expertos en Claridad (66.7 %, DE = 1.17) como una oportunidad de refinamiento: incorporar al instrumento sistematizado elementos complementarios ya previstos en la versión inicial —ejemplos, definiciones y descripciones— que garanticen minuciosidad y transferibilidad a otros contextos escolares (Luna-López et al., 2024; Cañizares-Cedeño y Suárez-Mena, 2022).',
    takeaway:
      'Las disidencias de los jueces expertos con mayor desviación estándar (DE) son oro metodológico para mejorar la claridad operativa antes de ir al aula.',
  },
  {
    id: 6,
    domain: 'Evidencia Delphi',
    bloomLevel: 'Evaluación Psicométrica · Tablas 3–5 e IVC',
    sectionRef: 'Resultados · Págs. 11–13 (Ecuaciones 1 y 2)',
    question:
      'Al comparar las Tablas 3 y 4 y la fórmula del IVC general (68/75 = 0.91), ¿qué hallazgo comparativo destaca entre los criterios mejor evaluados por cada grupo y la decisión sobre el número de rondas?',
    hint: 'Compara el criterio líder en Expertos (M = 4.83, DE = 0.41) frente al criterio líder en Pares (M = 4.78, DE = 0.44) y el umbral de 0.80 del IVC.',
    options: [
      {
        text: 'Los expertos otorgaron su valoración más alta y homogénea a las Estaciones prismáticas (M = 4.83, DE = 0.41, 100 %) y los pares a la Coherencia (M = 4.78, DE = 0.44, 100 %); al superar el IVC = 0.91 el umbral de 0.80, una sola ronda fue suficiente.',
        diagnostic:
          'Lectura sobresaliente de las tablas: captura tanto las fortalezas diferenciadas de ambos paneles como la justificación psicométrica de la ronda única.',
      },
      {
        text: 'El IVC = 0.91 se calculó promediando únicamente las calificaciones de 5 («Totalmente de acuerdo») de los 6 expertos.',
        diagnostic:
          'Error en la fórmula (Ecuación 1 y 2): el IVC general sumó TODAS las valoraciones positivas (4 y 5) de los 15 jueces en los 5 ítems (68 de 75 respuestas totales).',
      },
      {
        text: 'La Dificultad de implementación fue el criterio peor evaluado por ambos paneles, señalando que la metodología requiere laboratorios digitales costosos.',
        diagnostic:
          'Falso según Tablas 3–5: Dificultad de implementación obtuvo puntajes muy altos (Expertos M = 4.67, 83.3 %; Pares M = 4.56, 88.9 %), confirmando viabilidad sin recursos excesivos.',
      },
      {
        text: 'Se ejecutaron obligatoriamente tres rondas Delphi porque la coherencia tuvo una desviación estándar de 1.22 en expertos.',
        diagnostic:
          'Contradice la pág. 13: los autores establecen expresamente que, dado el IVC general de 0.91 (> 0.80), una sola ronda de validación fue suficiente.',
      },
    ],
    correctAnswer: 0,
    deepExplanation:
      'El contraste cuantitativo revela complementariedad entre perfiles: los doctores expertos valoraron con consenso unánime y mínima dispersión la riqueza teórica de las cinco estaciones prismáticas (M = 4.83, DE = 0.41, 100 %), mientras los pares docentes destacaron la coherencia progresiva de las fases (M = 4.78, DE = 0.44, 100 %). Globalmente, 68 de 75 respuestas fueron positivas (4 o 5), arrojando IVC = 0.91 (> 0.80).',
    takeaway:
      'Incluir tanto expertos doctores como pares en ejercicio permite validar simultáneamente el rigor conceptual y la viabilidad cotidiana en el aula.',
  },
  {
    id: 7,
    domain: 'Rigor y Proyección',
    bloomLevel: 'Evaluación Crítica · Validez',
    sectionRef: 'Conclusiones y Limitación · Pág. 14',
    scenario:
      'Un coordinador académico lee el resumen del artículo y afirma en reunión de profesores: «Como Aula Prisma-Viva obtuvo un IVC de 0.91 en la validación Delphi, ya está comprobado empíricamente que mejora la comprensión lectora de los estudiantes de secundaria».',
    question:
      '¿Qué precisión epistemológica deberías plantearle basándote directamente en la sección de Limitación del artículo?',
    hint: 'Distingue qué tipo de validez proporciona el juicio de expertos (validez de contenido) frente a la comprobación en aula real (validez de aplicación/práctica).',
    options: [
      {
        text: 'Que el coordinador tiene razón: un IVC superior a 0.90 equivale estadísticamente a un ensayo experimental exitoso en aulas reales.',
        diagnostic:
          'Error de inferencia metodológica: confundir validez de contenido por jueces con eficacia empírica en estudiantes es exactamente la falacia que la sección de Limitación previene.',
      },
      {
        text: 'Que el estudio demostró validez de contenido (solidez teórica, coherencia y viabilidad juzgada por expertos y pares), pero todavía no validez de aplicación práctica comprobada empíricamente en aulas reales.',
        diagnostic:
          'Rigor científico impecable: recoge exactamente la distinción central de las págs. 2 y 14 del artículo.',
      },
      {
        text: 'Que el método Delphi carece de validez científica y los resultados del artículo no permiten siquiera planificar pruebas piloto.',
        diagnostic:
          'Exageración injustificada: el Delphi sí aporta una validación de contenido rigurosa y necesaria (Abad-Basantes et al., 2024) que habilita precisamente el salto informado a la implementación empírica.',
      },
      {
        text: 'Que la única limitación del estudio fue no haber utilizado una escala Likert de 7 puntos en lugar de 5.',
        diagnostic:
          'Irrelevante frente al texto: los autores no cuestionan la escala de 5 puntos; la limitación sustantiva declarada es la ausencia aún de validación práctica en contextos reales de aula.',
      },
    ],
    correctAnswer: 1,
    deepExplanation:
      'Una marca de honestidad científica del artículo (pág. 14) es delimitar con claridad el alcance de sus conclusiones: el Delphi consolidó la validez de contenido (fundamentos teóricos, claridad, pertinencia, coherencia y viabilidad), pero comprobar si efectivamente incrementa la comprensión lectora crítica en situaciones reales exige abordar ahora la validez de aplicación/práctica.',
    takeaway:
      'Validar el diseño de una innovación educativa es el primer peldaño; demostrar su impacto real en los aprendizajes es el siguiente desafío empírico.',
  },
  {
    id: 8,
    domain: 'Rigor y Proyección',
    bloomLevel: 'Creación y Transferencia · Hoja de Ruta',
    sectionRef: 'Proyección y Aplicabilidad · Págs. 14–15',
    scenario:
      'Te invitan a diseñar la Fase II de esta línea de investigación en tres colegios de educación secundaria para contrastar la validez de contenido con la validez práctica de Aula Prisma-Viva.',
    question:
      '¿Qué arquitectura investigativa responde de manera más fiel y completa a las recomendaciones finales de Franco-Gallego et al. (2027)?',
    hint: 'Revisa los cuatro elementos de las págs. 14–15: voz estudiantil, tipo de diseño (antes/después), las 4 dimensiones evaluativas y los instrumentos complementarios.',
    options: [
      {
        text: 'Un diseño cuasiexperimental o mixto con mediciones antes/después en secundaria, incorporando la voz de los estudiantes, pruebas validadas en 4 dimensiones (literal, inferencial, pragmática/funcional y crítico-intertextual), rúbricas, registros de observación y metacognición.',
        diagnostic:
          'Transferencia magistral: integra los cuatro pilares exactos de la ruta investigativa propuesta en las págs. 14–15 del artículo.',
      },
      {
        text: 'Una nueva ronda Delphi con 30 doctores adicionales manteniendo excluida la participación de los estudiantes de secundaria.',
        diagnostic:
          'Insuficiente: los autores recomiendan explícitamente trascender el juicio exclusivo de expertos e incorporar las apreciaciones de los estudiantes beneficiarios en aulas reales.',
      },
      {
        text: 'Una única prueba final de opción múltiple centrada exclusivamente en ortografía y comprensión literal sin observación de aula.',
        diagnostic:
          'Desalineado con la metodología: omite el pretest/postest, las dimensiones inferencial, pragmática/funcional y crítico-intertextual, así como rúbricas y metacognición.',
      },
      {
        text: 'Una encuesta de satisfacción general al finalizar el año escolar sin instrumentos validados de desempeño lector.',
        diagnostic:
          'No mide eficacia formativa: la satisfacción percibida no basta para evaluar aprendizajes alcanzados, pertinencia, viabilidad y aplicabilidad sistemática.',
      },
    ],
    correctAnswer: 0,
    deepExplanation:
      'En las págs. 14–15, los autores trazan una hoja de ruta rigurosa para transitar de la validación teórica a la práctica: (1) incorporar la perspectiva de los estudiantes; (2) adoptar diseños cuasiexperimentales o mixtos con mediciones pretest/postest; (3) validar instrumentos en cuatro dimensiones (literal, inferencial, pragmática/funcional y crítico-intertextual); y (4) triangular con rúbricas de desempeño, registros de observación y reflexión metacognitiva.',
    takeaway:
      'La evaluación educativa de alto nivel triangula desempeño (pretest/postest y rúbricas), proceso en aula (observación) y conciencia del aprendiz (metacognición).',
  },
];
