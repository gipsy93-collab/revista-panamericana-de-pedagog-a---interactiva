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
  Target,
  BookMarked,
  ClipboardList,
  Compass,
} from 'lucide-react';
import {
  BrutalCard,
  BrutalSticker,
  BrutalQuote,
  PremiumTitle,
  Tilt3DCard,
} from '../BrutalistLib';
import {
  ARTICLE_META,
  THEORETICAL_PILLARS,
  PRISMA_PHASES,
  PRISMATIC_STATIONS,
  DELPHI_STAGES_FIG3,
  DELPHI_CRITERIA,
} from './constants';

export const Content4021: React.FC = () => {
  const [activePillarIdx, setActivePillarIdx] = useState<number>(0);
  const [activePhase, setActivePhase] = useState<number>(0);
  const [activeStationIdx, setActiveStationIdx] = useState<number>(0);
  const [activePrismPart, setActivePrismPart] = useState<'cuadro' | 'triangulo' | 'rectangulos'>(
    'rectangulos'
  );
  const [methodTab, setMethodTab] = useState<'delphi-fig3' | 'tabla2'>('delphi-fig3');

  const currentPillar = THEORETICAL_PILLARS[activePillarIdx];
  const currentPhase = PRISMA_PHASES[activePhase];
  const currentStation = PRISMATIC_STATIONS[activeStationIdx];

  const handleNextStation = () => {
    setActiveStationIdx((prev) => (prev + 1) % PRISMATIC_STATIONS.length);
  };

  return (
    <section className="bg-[#f8fafc] py-14 sm:py-20 md:py-24 px-4 sm:px-6 md:px-12 lg:px-20 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col gap-16 sm:gap-20">
        {/* BLOQUE 0: OBJETIVO GENERAL DEL ESTUDIO */}
        <div className="bg-zinc-950 text-white border-4 border-black rounded-3xl p-6 sm:p-8 md:p-10 shadow-[10px_10px_0_0_#4f46e5]">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex flex-col gap-3 max-w-4xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 bg-indigo-600 text-white font-mono text-[11px] font-black uppercase px-3 py-1 rounded-xl border border-white/20">
                  <Target size={14} /> Objetivo General del Estudio
                </span>
                <span className="font-mono text-[11px] uppercase text-cyan-300 font-bold">
                  Enfoque Mixto (Cualitativo + Cuantitativo)
                </span>
              </div>
              <p className="font-sans text-base sm:text-xl text-white/95 leading-relaxed font-medium">
                {ARTICLE_META.objective}
              </p>
            </div>
            <div className="flex flex-row lg:flex-col gap-2.5 shrink-0">
              <div className="bg-white/10 border border-white/15 px-4 py-2.5 rounded-2xl text-center">
                <span className="block font-mono text-[10px] uppercase text-cyan-300 font-bold">
                  Recibido · Aceptado
                </span>
                <span className="font-mono text-xs font-black">
                  {ARTICLE_META.received} → {ARTICLE_META.accepted}
                </span>
              </div>
              <div className="bg-white/10 border border-white/15 px-4 py-2.5 rounded-2xl text-center">
                <span className="block font-mono text-[10px] uppercase text-emerald-300 font-bold">
                  Publicación
                </span>
                <span className="font-mono text-xs font-black">
                  {ARTICLE_META.published} (N° 43)
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* BLOQUE 1: ARQUITECTURA TEÓRICA COMPLETA (4 EJES DEL ARTÍCULO) */}
        <div className="flex flex-col gap-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <BrutalSticker
                text="ARQUITECTURA TEÓRICA COMPLETA // PÁGS. 2–8"
                color="bg-black"
                className="text-white !rotate-0 shadow-[5px_5px_0_0_#4f46e5] rounded-2xl mb-4"
              />
              <PremiumTitle subtitle="CUATRO EJES CONCEPTUALES Y DIALOGO AUTORAL" accentColor="#4f46e5">
                Fundamentos de Aula Prisma-Viva
              </PremiumTitle>
            </div>
            <span className="font-mono text-xs font-bold uppercase bg-white border-2 border-black px-4 py-2 rounded-2xl shadow-[4px_4px_0_0_#000] self-start md:self-auto">
              Explora los 4 ejes teóricos del artículo
            </span>
          </div>

          {/* Selector de los 4 ejes teóricos */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {THEORETICAL_PILLARS.map((pillar, idx) => {
              const active = idx === activePillarIdx;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => setActivePillarIdx(idx)}
                  className={`text-left p-4 border-4 border-black rounded-2xl transition-all cursor-pointer ${
                    active
                      ? 'bg-indigo-600 text-white shadow-[6px_6px_0_0_#000] -translate-y-1'
                      : 'bg-white text-black hover:bg-indigo-50 shadow-[4px_4px_0_0_#000]'
                  }`}
                >
                  <span
                    className={`block font-mono text-[10px] font-black uppercase mb-1 ${
                      active ? 'text-cyan-200' : 'text-indigo-700'
                    }`}
                  >
                    {pillar.tag}
                  </span>
                  <span className="font-display text-sm sm:text-base uppercase font-black leading-snug block">
                    {pillar.title}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Contenido completo del eje teórico seleccionado */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPillar.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.24 }}
              className="bg-white border-4 border-black rounded-3xl p-6 sm:p-8 md:p-10 shadow-[10px_10px_0_0_#000]"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-7 flex flex-col gap-5">
                  <div>
                    <span className="inline-block font-mono text-xs font-black uppercase bg-indigo-100 text-indigo-900 border-2 border-black px-3 py-1 rounded-xl mb-3">
                      {currentPillar.tag}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-display uppercase font-black text-black leading-tight">
                      {currentPillar.title}
                    </h3>
                    <p className="font-sans text-base sm:text-lg text-black/80 leading-relaxed mt-3">
                      {currentPillar.lead}
                    </p>
                  </div>

                  {/* Aportes autorales detallados */}
                  <div className="space-y-3">
                    <span className="font-mono text-xs uppercase font-black text-black/55 flex items-center gap-2">
                      <BookMarked size={15} className="text-indigo-600" /> Corpus teórico articulado
                      en esta sección
                    </span>
                    {currentPillar.authors.map((a, idx) => (
                      <div
                        key={idx}
                        className="p-4 rounded-2xl border-2 border-black bg-[#f8fafc] flex flex-col gap-1"
                      >
                        <span className="font-mono text-xs font-black text-indigo-700 uppercase">
                          {a.citation}
                        </span>
                        <p className="font-sans text-sm sm:text-base text-black/85 leading-relaxed">
                          {a.contribution}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-5 flex flex-col gap-5">
                  <BrutalQuote
                    author={currentPillar.keyQuote.author}
                    className="bg-indigo-50 border-indigo-600 !p-6 sm:!p-7"
                  >
                    <span className="text-base sm:text-xl leading-relaxed block">
                      "{currentPillar.keyQuote.text}"
                    </span>
                  </BrutalQuote>

                  <div className="bg-zinc-950 text-white p-5 sm:p-6 rounded-3xl border-4 border-black shadow-[6px_6px_0_0_#06b6d4]">
                    <span className="font-mono text-[10px] font-black uppercase text-cyan-300 flex items-center gap-1.5 mb-2">
                      <Compass size={14} /> Implicación pedagógica clave
                    </span>
                    <p className="font-sans text-sm sm:text-base text-white/90 leading-relaxed">
                      {currentPillar.pedagogicalTakeaway}
                    </p>
                  </div>

                  {/* Tres niveles de lectura crítica como referencia permanente */}
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { name: 'Literal', sub: 'Explícito', cls: 'bg-cyan-50 border-cyan-600 text-cyan-950' },
                      { name: 'Inferencial', sub: 'Relacional', cls: 'bg-indigo-50 border-indigo-600 text-indigo-950' },
                      { name: 'Crítico', sub: 'Propositivo', cls: 'bg-violet-50 border-violet-600 text-violet-950' },
                    ].map((lvl) => (
                      <div
                        key={lvl.name}
                        className={`p-3 rounded-2xl border-2 text-center ${lvl.cls}`}
                      >
                        <span className="block font-display text-xs sm:text-sm uppercase font-black">
                          {lvl.name}
                        </span>
                        <span className="font-mono text-[10px] uppercase opacity-75">
                          {lvl.sub}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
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
                      <li
                        key={i}
                        className="flex items-start gap-2.5 text-sm sm:text-base font-medium text-black/85"
                      >
                        <CheckCircle2 size={18} className="text-indigo-600 shrink-0 mt-0.5" />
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
                despliegue de las tres cuadrículas en un caso aplicado de secundaria.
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
                Haz clic en cada componente geométrico del organizador (Franco-Gallego, 2024a,
                2024b) para inspeccionar su función cognitiva y su evolución en Aula Prisma-Viva.
              </p>
            </div>

            <BrutalCard color="bg-white" className="!p-5 sm:!p-7 shadow-[10px_10px_0_0_#4f46e5]">
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center mb-6">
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
                    <div className="flex items-center justify-between mb-3 gap-2">
                      <span className="font-display text-sm uppercase font-black flex items-center gap-2">
                        <Columns3 size={16} className="text-emerald-400" />
                        Rectángulos (3 base → 5 Prisma-Viva)
                      </span>
                      <span className="font-mono text-[9px] uppercase px-2 py-0.5 rounded-lg bg-emerald-600 text-white font-bold shrink-0">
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
                          Idea secundaria relevante extraída del texto (Literal)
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
                          Por qué esa idea es fundamental para el tema y el texto (Inferencial)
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
                          Postura argumentativa propia o diálogo con otros escenarios/textos (Crítico)
                        </span>
                      </div>
                    </div>
                  </button>
                </div>
              </div>

              <div className="bg-[#f8fafc] border-2 border-black rounded-2xl p-4 sm:p-5">
                {activePrismPart === 'cuadro' && (
                  <div className="flex items-start gap-3">
                    <BookOpen size={20} className="text-cyan-600 shrink-0 mt-0.5" />
                    <div>
                      <h5 className="font-display text-base uppercase font-black text-black">
                        Cuadro superior · Nivel Literal
                      </h5>
                      <p className="font-sans text-sm text-black/80 mt-1 leading-relaxed">
                        El lector ubica el título explícito del texto analizado. Este anclaje
                        corresponde al nivel literal de lectura y fija el marco de referencia del
                        documento.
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
                        El estudiante establece y desarrolla el tema general integrando el sentido
                        global del texto. Activa el procesamiento inferencial que conecta todas las
                        microestructuras.
                      </p>
                    </div>
                  </div>
                )}

                {activePrismPart === 'rectangulos' && (
                  <div className="flex items-start gap-3">
                    <Sparkles size={20} className="text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <h5 className="font-display text-base uppercase font-black text-black">
                        Rectángulos laterales · Descomposición y Problematización
                      </h5>
                      <p className="font-sans text-sm text-black/80 mt-1 leading-relaxed">
                        En la Figura 1 original se presentan tres rectángulos; al integrarse en Aula
                        Prisma-Viva se expanden a cinco rectángulos laterales, uno por cada estación
                        prismática. Cada bloque articula Microestructura → Funcionalidad → Crítica,
                        fortaleciendo rendimiento académico y autoconfianza (Franco-Gallego, 2024a).
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </BrutalCard>
          </div>
        </div>

        {/* BLOQUE 4: DISEÑO METODOLÓGICO DELPHI (FIGURA 3 Y TABLA 2) */}
        <div className="flex flex-col gap-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <BrutalSticker
                text="DISEÑO METODOLÓGICO // FIGURA 3 Y TABLA 2"
                color="bg-black"
                className="text-white !rotate-0 shadow-[5px_5px_0_0_#06b6d4] rounded-2xl mb-4"
              />
              <PremiumTitle subtitle="ENFOQUE MIXTO Y PROTOCOLO DELPHI" accentColor="#0891b2">
                Cómo se validó la metodología
              </PremiumTitle>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setMethodTab('delphi-fig3')}
                className={`px-4 py-2.5 border-2 border-black rounded-2xl font-mono text-xs font-black uppercase transition-all cursor-pointer ${
                  methodTab === 'delphi-fig3'
                    ? 'bg-cyan-600 text-white shadow-[4px_4px_0_0_#000]'
                    : 'bg-white text-black hover:bg-cyan-50'
                }`}
              >
                Figura 3: 5 Etapas Delphi
              </button>
              <button
                type="button"
                onClick={() => setMethodTab('tabla2')}
                className={`px-4 py-2.5 border-2 border-black rounded-2xl font-mono text-xs font-black uppercase transition-all cursor-pointer ${
                  methodTab === 'tabla2'
                    ? 'bg-cyan-600 text-white shadow-[4px_4px_0_0_#000]'
                    : 'bg-white text-black hover:bg-cyan-50'
                }`}
              >
                Tabla 2: Instrumento Likert
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {methodTab === 'delphi-fig3' ? (
              <motion.div
                key="delphi-fig3"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                className="bg-white border-4 border-black rounded-3xl p-6 sm:p-8 shadow-[10px_10px_0_0_#000]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-6 border-b-2 border-black/10 pb-4">
                  <span className="font-display text-lg sm:text-xl uppercase font-black text-black">
                    Etapas del Método Delphi (basado en Munaretto et al., 2013)
                  </span>
                  <span className="font-mono text-[11px] font-bold uppercase text-black/60">
                    Pág. 10 · Criterios de selección por convergencia académica y trayectoria
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                  {DELPHI_STAGES_FIG3.map((st, idx) => (
                    <Tilt3DCard key={st.stage} intensity={4}>
                      <div className="bg-[#f8fafc] border-2 border-black rounded-2xl p-4 h-full flex flex-col gap-2.5 shadow-[4px_4px_0_0_#000]">
                        <span
                          className={`${st.color} text-white font-mono text-[10px] font-black uppercase px-2.5 py-1 rounded-xl self-start`}
                        >
                          0{idx + 1} · {st.stage}
                        </span>
                        <h4 className="font-display text-sm sm:text-base uppercase font-black text-black leading-tight">
                          {st.label}
                        </h4>
                        <p className="font-sans text-xs sm:text-sm text-black/75 leading-relaxed">
                          {st.detail}
                        </p>
                      </div>
                    </Tilt3DCard>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="tabla2"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                className="bg-white border-4 border-black rounded-3xl p-6 sm:p-8 shadow-[10px_10px_0_0_#000]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                  <div className="flex items-center gap-2">
                    <ClipboardList size={20} className="text-cyan-600" />
                    <h4 className="font-display text-lg sm:text-xl uppercase font-black text-black">
                      Tabla 2 · Estructura del instrumento de validación (Likert 1–5 + Observaciones)
                    </h4>
                  </div>
                  <span className="font-mono text-[10px] font-black uppercase bg-cyan-50 border border-cyan-600 text-cyan-950 px-3 py-1 rounded-xl">
                    1 = Totalmente en desacuerdo · 5 = Totalmente de acuerdo
                  </span>
                </div>

                <div className="overflow-x-auto rounded-2xl border-2 border-black">
                  <table className="w-full text-left border-collapse min-w-[560px]">
                    <thead>
                      <tr className="bg-zinc-950 text-white font-mono text-[11px] uppercase">
                        <th className="p-3.5">Ítem</th>
                        <th className="p-3.5">Criterio / Dimensión</th>
                        <th className="p-3.5">Pregunta evaluada por los 15 jueces</th>
                        <th className="p-3.5">Registro</th>
                      </tr>
                    </thead>
                    <tbody className="font-sans text-xs sm:text-sm divide-y divide-black/10">
                      {DELPHI_CRITERIA.map((item) => (
                        <tr key={item.questionNum} className="hover:bg-cyan-50/50">
                          <td className="p-3.5 font-mono font-black text-indigo-700 whitespace-nowrap">
                            {item.questionNum}
                          </td>
                          <td className="p-3.5 font-bold text-black">{item.macroCriterion}</td>
                          <td className="p-3.5 text-black/85">{item.questionText}</td>
                          <td className="p-3.5 font-mono text-[11px] text-black/65 whitespace-nowrap">
                            Likert (1–5) + Obs.
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default Content4021;
