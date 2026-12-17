import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Layers,
  RotateCw,
  Clock,
  CheckCircle2,
  Brain,
  Sparkles,
  BookOpen,
  ArrowRight,
  Triangle,
  Square,
  Columns3,
} from 'lucide-react';
import {
  BrutalCard,
  BrutalSticker,
  BrutalQuote,
  PremiumTitle,
  Tilt3DCard,
} from '../BrutalistLib';
import { PRISMA_PHASES, PRISMATIC_STATIONS } from './constants';

export const Content4021: React.FC = () => {
  const [activePhase, setActivePhase] = useState<number>(0);
  const [activeStationIdx, setActiveStationIdx] = useState<number>(0);
  const [activePrismPart, setActivePrismPart] = useState<'cuadro' | 'triangulo' | 'rectangulos'>(
    'rectangulos'
  );

  const currentPhase = PRISMA_PHASES[activePhase];
  const currentStation = PRISMATIC_STATIONS[activeStationIdx];

  const handleNextStation = () => {
    setActiveStationIdx((prev) => (prev + 1) % PRISMATIC_STATIONS.length);
  };

  return (
    <section className="bg-[#f8fafc] py-14 sm:py-20 md:py-24 px-4 sm:px-6 md:px-12 lg:px-20 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col gap-16 sm:gap-20">
        {/* BLOQUE 1: FUNDAMENTOS NEUROCOGNITIVOS Y LECTURA CRÍTICA */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 flex flex-col gap-6">
            <BrutalSticker
              text="MARCO TEÓRICO // LECTURA CRÍTICA"
              color="bg-black"
              className="text-white !rotate-0 shadow-[5px_5px_0_0_#4f46e5] rounded-2xl self-start"
            />
            <PremiumTitle subtitle="MÁS ALLÁ DE LA DECODIFICACIÓN" accentColor="#4f46e5">
              De la neuroplasticidad al pensamiento crítico
            </PremiumTitle>
            <p className="text-base sm:text-lg text-black/80 font-sans leading-relaxed">
              Desde un enfoque neurocognitivo, leer coordina redes visuales, fonológicas,
              lingüísticas y semánticas (Dehaene et al., 2015), fortaleciendo la{' '}
              <strong className="text-indigo-700">neuroplasticidad</strong> mediante práctica
              sostenida (Perdue et al., 2022). Por eso, la lectura crítica trasciende decodificar
              signos y se despliega en tres niveles complementarios:{' '}
              <strong>literal, inferencial y crítico</strong>.
            </p>
            <BrutalQuote
              author="Estrada-Esquivel et al. (2025, p. 466) citado en Franco-Gallego et al. (2027)"
              className="bg-indigo-50 border-indigo-600 !p-6 sm:!p-8"
            >
              <span className="text-lg sm:text-2xl">
                "La lectura crítica no es simplemente una habilidad académica, sino una herramienta
                fundamental para un cambio social."
              </span>
            </BrutalQuote>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-4">
            {[
              {
                level: '01 · NIVEL LITERAL',
                title: 'Decodificación e información explícita',
                desc: 'Identifica el título, hechos explícitos y microestructuras (ideas secundarias relevantes) directamente presentes en el texto.',
                border: 'border-cyan-600',
                badge: 'bg-cyan-600',
              },
              {
                level: '02 · NIVEL INFERENCIAL',
                title: 'Tema general y funcionalidad',
                desc: 'Construye el tema global del documento y explica qué papel o propósito cumple cada idea secundaria en el tejido textual.',
                border: 'border-indigo-600',
                badge: 'bg-indigo-600',
              },
              {
                level: '03 · NIVEL CRÍTICO',
                title: 'Diálogo, postura e intertextualidad',
                desc: 'Confronta la postura propia con el autor, descubre supuestos implícitos y conecta las ideas con otros escenarios o textos.',
                border: 'border-violet-600',
                badge: 'bg-violet-600',
              },
            ].map((lvl) => (
              <Tilt3DCard key={lvl.level} intensity={5}>
                <div
                  className={`bg-white border-4 border-black border-l-[10px] ${lvl.border} p-5 rounded-3xl shadow-[6px_6px_0_0_#000]`}
                >
                  <span
                    className={`inline-block ${lvl.badge} text-white font-mono text-[10px] font-black uppercase px-2.5 py-0.5 rounded-lg mb-2`}
                  >
                    {lvl.level}
                  </span>
                  <h4 className="font-display text-lg sm:text-xl uppercase font-black text-black mb-1">
                    {lvl.title}
                  </h4>
                  <p className="font-sans text-sm text-black/75 leading-relaxed">{lvl.desc}</p>
                </div>
              </Tilt3DCard>
            ))}
          </div>
        </div>

        {/* BLOQUE 2: SIMULADOR DE LAS 5 FASES DE AULA PRISMA-VIVA */}
        <div className="flex flex-col gap-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <BrutalSticker
                text="SIMULADOR INTERACTIVO // FIGURA 2"
                color="bg-indigo-600"
                className="text-white !rotate-0 shadow-[4px_4px_0_0_#000] rounded-2xl mb-4"
              />
              <PremiumTitle subtitle="SECUENCIA DIDÁCTICA EN 5 FASES" accentColor="#4f46e5">
                Aula Prisma-Viva paso a paso
              </PremiumTitle>
            </div>
            <div className="font-mono text-xs font-bold uppercase bg-white border-2 border-black px-4 py-2 rounded-2xl shadow-[4px_4px_0_0_#000] self-start md:self-auto">
              Fase activa: {activePhase + 1} / {PRISMA_PHASES.length}
            </div>
          </div>

          {/* Selector horizontal de 5 fases (responsive) */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {PRISMA_PHASES.map((phase, idx) => {
              const isSelected = idx === activePhase;
              return (
                <button
                  key={phase.id}
                  type="button"
                  onClick={() => setActivePhase(idx)}
                  className={`text-left p-4 border-4 border-black rounded-2xl transition-all cursor-pointer ${
                    isSelected
                      ? `${phase.color} text-white shadow-[6px_6px_0_0_#000] -translate-y-1`
                      : 'bg-white text-black hover:bg-indigo-50 shadow-[4px_4px_0_0_#000]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-mono text-[10px] font-black uppercase opacity-80">
                      {phase.code}
                    </span>
                    <span
                      className={`w-2.5 h-2.5 rounded-full ${
                        isSelected ? 'bg-white' : 'bg-black/25'
                      }`}
                    />
                  </div>
                  <div className="font-display text-sm sm:text-base uppercase font-black leading-tight">
                    {phase.shortName}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Panel de detalle de la fase seleccionada */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPhase.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.25 }}
              className="bg-white border-4 border-black rounded-3xl p-6 sm:p-8 md:p-10 shadow-[10px_10px_0_0_#000]"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-7 flex flex-col gap-4">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span
                      className={`${currentPhase.color} text-white font-mono text-xs font-black uppercase px-3 py-1 rounded-xl border-2 border-black`}
                    >
                      {currentPhase.code}
                    </span>
                    <span className="font-mono text-xs font-bold uppercase bg-zinc-100 border-2 border-black px-3 py-1 rounded-xl flex items-center gap-1.5">
                      <Clock size={13} /> {currentPhase.duration}
                    </span>
                    <span className="font-mono text-xs font-bold uppercase bg-indigo-50 text-indigo-900 border-2 border-black px-3 py-1 rounded-xl">
                      {currentPhase.level}
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl md:text-4xl font-display uppercase font-black text-black leading-tight">
                    {currentPhase.name}
                  </h3>

                  <p className="font-sans text-base sm:text-lg text-black/80 leading-relaxed">
                    {currentPhase.summary}
                  </p>

                  <div className="bg-zinc-950 text-white p-4 sm:p-5 rounded-2xl border-2 border-black flex items-start gap-3">
                    <Sparkles size={20} className="text-cyan-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="block font-mono text-[10px] uppercase tracking-wider text-cyan-300 font-bold">
                        Producto esperado en el aula
                      </span>
                      <p className="font-sans text-sm sm:text-base text-white/90 mt-0.5">
                        {currentPhase.classroomOutcome}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5 bg-[#f8fafc] border-4 border-black rounded-2xl p-5 sm:p-6 flex flex-col gap-3">
                  <span className="font-mono text-xs uppercase font-black text-black/60 flex items-center gap-2">
                    <Layers size={15} className="text-indigo-600" /> Acciones clave de esta fase
                  </span>
                  <ul className="space-y-3">
                    {currentPhase.actions.map((act, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm sm:text-base font-medium text-black/85">
                        <CheckCircle2
                          size={18}
                          className="text-indigo-600 shrink-0 mt-0.5"
                        />
                        <span>{act}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="pt-2 flex justify-end">
                    <button
                      type="button"
                      onClick={() => setActivePhase((prev) => (prev + 1) % PRISMA_PHASES.length)}
                      className="inline-flex items-center gap-2 bg-black text-white px-4 py-2 rounded-xl font-mono text-xs font-bold uppercase hover:bg-indigo-600 transition-colors cursor-pointer"
                    >
                      Siguiente fase <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* BLOQUE 3: SIMULADOR DE LAS 5 ESTACIONES PRISMÁTICAS + PRISMA CONCEPTUAL */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Izquierda: Rotador de 5 Estaciones Prismáticas */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            <div>
              <BrutalSticker
                text="FASE 3 // ROTACIÓN CADA 5 MINUTOS"
                color="bg-violet-600"
                className="text-white !rotate-0 shadow-[4px_4px_0_0_#000] rounded-2xl mb-4"
              />
              <h3 className="text-3xl sm:text-4xl font-display uppercase font-black text-black leading-none">
                Estaciones Prismáticas
              </h3>
              <p className="font-sans text-sm sm:text-base text-black/75 mt-2">
                Explora cada estación para observar cómo cambia la pregunta detonadora y el
                análisis de un texto escolar sobre redes sociales y lectura juvenil.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {PRISMATIC_STATIONS.map((st, idx) => {
                const active = idx === activeStationIdx;
                return (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => setActiveStationIdx(idx)}
                    className={`px-3.5 py-2 border-2 border-black rounded-xl font-mono text-xs font-black uppercase transition-all cursor-pointer ${
                      active
                        ? `${st.color} text-white shadow-[4px_4px_0_0_#000] -translate-y-0.5`
                        : 'bg-white text-black hover:bg-zinc-100'
                    }`}
                  >
                    {idx + 1}. {st.name.replace('Estación ', '')}
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentStation.id}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.22 }}
                className="bg-white border-4 border-black rounded-3xl p-6 sm:p-7 shadow-[10px_10px_0_0_#000] flex flex-col gap-5"
              >
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span
                    className={`px-3 py-1 rounded-xl border-2 font-mono text-[10px] font-black uppercase ${currentStation.badgeBg}`}
                  >
                    {currentStation.tag}
                  </span>
                  <button
                    type="button"
                    onClick={handleNextStation}
                    className="inline-flex items-center gap-1.5 bg-zinc-950 text-white px-3 py-1.5 rounded-xl font-mono text-[11px] font-bold uppercase hover:bg-indigo-600 transition-colors cursor-pointer"
                  >
                    <RotateCw size={13} /> Rotar estación (5 min)
                  </button>
                </div>

                <div>
                  <h4 className="text-2xl sm:text-3xl font-display uppercase font-black text-black">
                    {currentStation.name}
                  </h4>
                  <p className="font-sans text-sm sm:text-base text-black/75 mt-1.5 leading-relaxed">
                    {currentStation.focus}
                  </p>
                </div>

                <div className="bg-indigo-50 border-2 border-black rounded-2xl p-4">
                  <span className="block font-mono text-[10px] uppercase font-black text-indigo-700 mb-1">
                    Pregunta detonadora de la estación
                  </span>
                  <p className="font-serif italic text-base sm:text-lg text-black font-semibold">
                    "{currentStation.guidingQuestion}"
                  </p>
                </div>

                {/* Cuadrículas de análisis para la estación activa */}
                <div className="space-y-3">
                  <div className="p-3.5 rounded-2xl border-2 border-black bg-zinc-50">
                    <span className="font-mono text-[10px] font-black uppercase text-cyan-700">
                      1 · Microestructura (Literal)
                    </span>
                    <p className="font-sans text-sm text-black/85 mt-1">
                      {currentStation.sampleMicrostructure}
                    </p>
                  </div>
                  <div className="p-3.5 rounded-2xl border-2 border-black bg-zinc-50">
                    <span className="font-mono text-[10px] font-black uppercase text-indigo-700">
                      2 · Funcionalidad (Inferencial)
                    </span>
                    <p className="font-sans text-sm text-black/85 mt-1">
                      {currentStation.sampleFunctionality}
                    </p>
                  </div>
                  <div className="p-3.5 rounded-2xl border-2 border-black bg-zinc-950 text-white">
                    <span className="font-mono text-[10px] font-black uppercase text-amber-400">
                      3 · Crítica (Postura e Intertextualidad)
                    </span>
                    <p className="font-sans text-sm text-white/90 mt-1">
                      {currentStation.sampleCritique}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Derecha: Explorador Interactivo del Prisma Conceptual (Figura 1) */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            <div>
              <BrutalSticker
                text="ORGANIZADOR GRÁFICO // FIGURA 1"
                color="bg-emerald-600"
                className="text-white !rotate-0 shadow-[4px_4px_0_0_#000] rounded-2xl mb-4"
              />
              <h3 className="text-3xl sm:text-4xl font-display uppercase font-black text-black leading-none">
                Arquitectura del Prisma Conceptual
              </h3>
              <p className="font-sans text-sm sm:text-base text-black/75 mt-2">
                Haz clic en cada figura geométrica del organizador gráfico (Franco-Gallego, 2024a)
                para inspeccionar su función cognitiva en la comprensión lectora.
              </p>
            </div>

            <BrutalCard
              color="bg-white"
              className="!p-5 sm:!p-7 shadow-[10px_10px_0_0_#4f46e5]"
            >
              {/* Diagrama interactivo fiel a la Figura 1 */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center mb-6">
                {/* Columna izquierda: Cuadro + Triángulo */}
                <div className="sm:col-span-5 flex flex-col items-center gap-4">
                  <button
                    type="button"
                    onClick={() => setActivePrismPart('cuadro')}
                    className={`w-full max-w-[180px] p-4 border-4 border-black rounded-2xl transition-all cursor-pointer text-center ${
                      activePrismPart === 'cuadro'
                        ? 'bg-cyan-600 text-white shadow-[5px_5px_0_0_#000] scale-105'
                        : 'bg-cyan-50 text-black hover:bg-cyan-100'
                    }`}
                  >
                    <Square size={18} className="mx-auto mb-1" />
                    <span className="block font-display text-sm uppercase font-black">
                      Cuadro: Título
                    </span>
                    <span className="font-mono text-[10px] uppercase opacity-80">
                      Nivel Literal
                    </span>
                  </button>

                  <div className="h-5 w-1 bg-black rounded-full" />

                  <button
                    type="button"
                    onClick={() => setActivePrismPart('triangulo')}
                    className={`w-full max-w-[200px] p-5 border-4 border-black rounded-3xl transition-all cursor-pointer text-center ${
                      activePrismPart === 'triangulo'
                        ? 'bg-indigo-600 text-white shadow-[5px_5px_0_0_#000] scale-105'
                        : 'bg-indigo-50 text-black hover:bg-indigo-100'
                    }`}
                  >
                    <Triangle size={20} className="mx-auto mb-1" />
                    <span className="block font-display text-sm uppercase font-black">
                      Triángulo: Tema General
                    </span>
                    <span className="font-mono text-[10px] uppercase opacity-80">
                      Nivel Inferencial
                    </span>
                  </button>
                </div>

                {/* Columna derecha: Rectángulos laterales con 3 cuadrículas */}
                <div className="sm:col-span-7 flex flex-col gap-3">
                  <button
                    type="button"
                    onClick={() => setActivePrismPart('rectangulos')}
                    className={`w-full text-left p-4 border-4 border-black rounded-2xl transition-all cursor-pointer ${
                      activePrismPart === 'rectangulos'
                        ? 'bg-zinc-950 text-white shadow-[6px_6px_0_0_#4f46e5]'
                        : 'bg-zinc-50 text-black hover:bg-zinc-100'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-display text-sm uppercase font-black flex items-center gap-2">
                        <Columns3 size={16} className="text-emerald-400" />
                        Rectángulos Laterales (3 o 5)
                      </span>
                      <span className="font-mono text-[9px] uppercase px-2 py-0.5 rounded-lg bg-emerald-600 text-white font-bold">
                        3 cuadrículas c/u
                      </span>
                    </div>

                    <div className="grid grid-cols-1 gap-2">
                      <div
                        className={`p-2.5 rounded-xl border-2 ${
                          activePrismPart === 'rectangulos'
                            ? 'border-cyan-400/50 bg-white/5'
                            : 'border-black/20 bg-white'
                        }`}
                      >
                        <span className="font-mono text-[10px] font-black uppercase text-cyan-500">
                          Microestructura
                        </span>
                        <span className="block text-xs opacity-80">
                          Idea secundaria relevante (Literal)
                        </span>
                      </div>
                      <div
                        className={`p-2.5 rounded-xl border-2 ${
                          activePrismPart === 'rectangulos'
                            ? 'border-indigo-400/50 bg-white/5'
                            : 'border-black/20 bg-white'
                        }`}
                      >
                        <span className="font-mono text-[10px] font-black uppercase text-indigo-400">
                          Funcionalidad
                        </span>
                        <span className="block text-xs opacity-80">
                          Propósito de la idea en el texto (Inferencial)
                        </span>
                      </div>
                      <div
                        className={`p-2.5 rounded-xl border-2 ${
                          activePrismPart === 'rectangulos'
                            ? 'border-amber-400/50 bg-white/5'
                            : 'border-black/20 bg-white'
                        }`}
                      >
                        <span className="font-mono text-[10px] font-black uppercase text-amber-400">
                          Crítica
                        </span>
                        <span className="block text-xs opacity-80">
                          Postura reflexiva e intertextualidad (Crítico)
                        </span>
                      </div>
                    </div>
                  </button>
                </div>
              </div>

              {/* Explicación dinámica de la pieza seleccionada */}
              <div className="bg-[#f8fafc] border-2 border-black rounded-2xl p-4 sm:p-5">
                {activePrismPart === 'cuadro' && (
                  <div className="flex items-start gap-3">
                    <BookOpen size={20} className="text-cyan-600 shrink-0 mt-0.5" />
                    <div>
                      <h5 className="font-display text-base uppercase font-black text-black">
                        Cuadro superior · Nivel Literal
                      </h5>
                      <p className="font-sans text-sm text-black/80 mt-1 leading-relaxed">
                        El lector registra el título explícito del texto analizado. Establece el
                        anclaje inicial del documento y activa la comprensión literal.
                      </p>
                    </div>
                  </div>
                )}

                {activePrismPart === 'triangulo' && (
                  <div className="flex items-start gap-3">
                    <Brain size={20} className="text-indigo-600 shrink-0 mt-0.5" />
                    <div>
                      <h5 className="font-display text-base uppercase font-black text-black">
                        Triángulo central · Nivel Inferencial
                      </h5>
                      <p className="font-sans text-sm text-black/80 mt-1 leading-relaxed">
                        El estudiante sintetiza y desarrolla el tema general del texto, conectando
                        implícitos y articulando la columna vertebral del discurso.
                      </p>
                    </div>
                  </div>
                )}

                {activePrismPart === 'rectangulos' && (
                  <div className="flex items-start gap-3">
                    <Sparkles size={20} className="text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <h5 className="font-display text-base uppercase font-black text-black">
                        Rectángulos laterales · Descomposición Multidimensional
                      </h5>
                      <p className="font-sans text-sm text-black/80 mt-1 leading-relaxed">
                        En el diseño base son tres rectángulos y en Aula Prisma-Viva se expanden a
                        cinco (uno por dimensión de análisis). Cada rectángulo guía al estudiante
                        desde la extracción de una microestructura hasta su funcionalidad y crítica
                        argumentada.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </BrutalCard>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Content4021;
