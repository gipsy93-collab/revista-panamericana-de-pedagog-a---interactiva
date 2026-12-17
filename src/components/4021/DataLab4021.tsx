import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  BarChart3,
  Users,
  AlertTriangle,
  TrendingDown,
  Award,
  Filter,
  Calculator,
  ChevronDown,
  MessageSquareQuote,
  Compass,
  ShieldCheck,
  GitCompareArrows,
} from 'lucide-react';
import {
  BrutalCard,
  BrutalSticker,
  PremiumTitle,
  RapidCounter,
  Tilt3DCard,
} from '../BrutalistLib';
import {
  DELPHI_CRITERIA,
  JUDGES_TABLE_1,
  PISA_COLOMBIA_DATA,
  QUALITATIVE_OBSERVATIONS,
  DISCUSSION_AND_ROADMAP,
} from './constants';

type DelphiView = 'consensus' | 'means' | 'qualitative';
type JudgeFilter = 'all' | 'Experto' | 'Par académico';
type ClosingTab = 'discussion' | 'roadmap' | 'ethics';

export const DataLab4021: React.FC = () => {
  const [delphiView, setDelphiView] = useState<DelphiView>('consensus');
  const [judgeFilter, setJudgeFilter] = useState<JudgeFilter>('all');
  const [isTable1Open, setIsTable1Open] = useState<boolean>(false);
  const [closingTab, setClosingTab] = useState<ClosingTab>('discussion');

  const filteredJudges =
    judgeFilter === 'all'
      ? JUDGES_TABLE_1
      : JUDGES_TABLE_1.filter((j) => j.role === judgeFilter);

  return (
    <section className="bg-[#eef2ff] py-14 sm:py-20 md:py-24 px-4 sm:px-6 md:px-12 lg:px-20 border-y-[12px] border-black overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col gap-12 sm:gap-16">
        {/* Encabezado del Laboratorio */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6">
          <div>
            <BrutalSticker
              text="DATA LAB // RESULTADOS, DISCUSIÓN Y HOJA DE RUTA"
              color="bg-black"
              className="text-white mb-4 !rotate-0 shadow-[5px_5px_0_0_#4f46e5] rounded-2xl"
            />
            <PremiumTitle subtitle="TABLAS 1, 3, 4 Y 5 · CUALITATIVO · OCDE PISA" accentColor="#4f46e5">
              Evidencia Empírica 4021
            </PremiumTitle>
          </div>

          <Tilt3DCard intensity={6} className="w-full md:w-auto">
            <div className="bg-white border-4 border-black p-4 sm:p-5 rounded-3xl shadow-[8px_8px_0_0_#4f46e5] flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-indigo-600 text-white border-2 border-black flex items-center justify-center shrink-0">
                <Calculator size={24} />
              </div>
              <div>
                <span className="block font-mono text-[10px] uppercase font-black text-black/50">
                  IVC GENERAL = 68 / 75
                </span>
                <div className="flex items-baseline gap-2">
                  <span className="font-display text-3xl sm:text-4xl font-black text-indigo-700">
                    <RapidCounter target={0.91} decimals={2} />
                  </span>
                  <span className="font-mono text-[11px] font-bold uppercase text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-lg border border-emerald-600">
                    &gt; 0.80 (1 ronda)
                  </span>
                </div>
              </div>
            </div>
          </Tilt3DCard>
        </div>

        {/* I. MÉTRICAS GLOBALES EN 4 TARJETAS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {[
            {
              tag: 'PANEL DELPHI',
              value: 15,
              suffix: '',
              decimals: 0,
              accent: 'bg-indigo-600',
              sub: '6 expertos (PhD) + 9 pares académicos',
            },
            {
              tag: 'IVC GENERAL',
              value: 0.91,
              suffix: '',
              decimals: 2,
              accent: 'bg-emerald-600',
              sub: '68 valoraciones positivas (4-5) de 75',
            },
            {
              tag: 'CONSENSO PARCIAL',
              value: 66.7,
              suffix: '%',
              decimals: 1,
              accent: 'bg-amber-500',
              sub: 'Claridad en expertos (< 70 %)',
            },
            {
              tag: 'PISA 2022 COLOMBIA',
              value: 51,
              suffix: '%',
              decimals: 0,
              accent: 'bg-rose-600',
              sub: 'Estudiantes bajo el nivel 2 en lectura',
            },
          ].map((kpi, idx) => (
            <Tilt3DCard key={idx} intensity={5}>
              <div className="bg-white border-4 border-black p-5 sm:p-6 rounded-3xl shadow-[6px_6px_0_0_#000] h-full flex flex-col justify-between">
                <span
                  className={`${kpi.accent} text-white px-2.5 py-1 text-[10px] font-mono font-black uppercase rounded-lg self-start mb-3`}
                >
                  {kpi.tag}
                </span>
                <div className="text-4xl sm:text-5xl font-display font-black text-black mb-2">
                  <RapidCounter
                    target={kpi.value}
                    decimals={kpi.decimals}
                    suffix={kpi.suffix}
                  />
                </div>
                <p className="font-mono text-[11px] uppercase font-bold text-black/60 leading-snug">
                  {kpi.sub}
                </p>
              </div>
            </Tilt3DCard>
          ))}
        </div>

        {/* II. TABLAS 3, 4, 5 + OBSERVACIONES CUALITATIVAS */}
        <BrutalCard
          title="TABLAS 3, 4 Y 5 // EXPERTOS (n=6) VS. PARES ACADÉMICOS (n=9)"
          color="bg-white"
          className="!p-5 sm:!p-8 md:!p-10 shadow-[12px_12px_0_0_#000]"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setDelphiView('consensus')}
                className={`px-4 py-2.5 border-2 border-black rounded-2xl font-mono text-xs font-black uppercase transition-all cursor-pointer ${
                  delphiView === 'consensus'
                    ? 'bg-indigo-600 text-white shadow-[4px_4px_0_0_#000]'
                    : 'bg-zinc-100 text-black hover:bg-indigo-50'
                }`}
              >
                Tabla 5: % Consenso
              </button>
              <button
                type="button"
                onClick={() => setDelphiView('means')}
                className={`px-4 py-2.5 border-2 border-black rounded-2xl font-mono text-xs font-black uppercase transition-all cursor-pointer ${
                  delphiView === 'means'
                    ? 'bg-indigo-600 text-white shadow-[4px_4px_0_0_#000]'
                    : 'bg-zinc-100 text-black hover:bg-indigo-50'
                }`}
              >
                Tablas 3 y 4: Medias (M) y DE
              </button>
              <button
                type="button"
                onClick={() => setDelphiView('qualitative')}
                className={`px-4 py-2.5 border-2 border-black rounded-2xl font-mono text-xs font-black uppercase transition-all cursor-pointer ${
                  delphiView === 'qualitative'
                    ? 'bg-indigo-600 text-white shadow-[4px_4px_0_0_#000]'
                    : 'bg-zinc-100 text-black hover:bg-indigo-50'
                }`}
              >
                Observaciones Cualitativas
              </button>
            </div>

            {delphiView !== 'qualitative' && (
              <div className="flex items-center gap-4 font-mono text-[11px] font-bold uppercase">
                <span className="flex items-center gap-1.5">
                  <span className="w-3.5 h-3.5 rounded-md bg-indigo-600 border border-black inline-block" />
                  Expertos (n=6)
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-3.5 h-3.5 rounded-md bg-cyan-500 border border-black inline-block" />
                  Pares (n=9)
                </span>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8">
              {delphiView === 'qualitative' ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {[
                    {
                      data: QUALITATIVE_OBSERVATIONS.experts,
                      badge: 'bg-indigo-600 text-white',
                      box: 'bg-indigo-50/70',
                    },
                    {
                      data: QUALITATIVE_OBSERVATIONS.peers,
                      badge: 'bg-cyan-500 text-black',
                      box: 'bg-cyan-50/70',
                    },
                  ].map((panel) => (
                    <div
                      key={panel.data.title}
                      className={`p-5 rounded-3xl border-2 border-black ${panel.box} flex flex-col gap-4`}
                    >
                      <span
                        className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border-2 border-black font-mono text-[10px] font-black uppercase self-start ${panel.badge}`}
                      >
                        <MessageSquareQuote size={14} /> {panel.data.title}
                      </span>
                      <ul className="space-y-3">
                        {panel.data.points.map((pt, i) => (
                          <li
                            key={i}
                            className="bg-white border-2 border-black rounded-2xl p-3.5 font-sans text-sm text-black/85 leading-relaxed"
                          >
                            {pt}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="space-y-5">
                  {DELPHI_CRITERIA.map((row, idx) => {
                    const expPct =
                      delphiView === 'consensus'
                        ? row.expertsAgreement
                        : (row.expertsMean / 5) * 100;
                    const peerPct =
                      delphiView === 'consensus'
                        ? row.peersAgreement
                        : (row.peersMean / 5) * 100;

                    return (
                      <div
                        key={row.criterion}
                        className={`p-4 sm:p-5 rounded-2xl border-2 border-black ${
                          row.isPartial ? 'bg-amber-50' : 'bg-[#f8fafc]'
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-[10px] font-black uppercase bg-black text-white px-2 py-0.5 rounded-lg">
                              {row.questionNum}
                            </span>
                            <h4 className="font-display text-base sm:text-lg uppercase font-black text-black">
                              {row.criterion}
                            </h4>
                          </div>
                          <span
                            className={`font-mono text-[10px] font-black uppercase px-2.5 py-1 rounded-xl border ${
                              row.isPartial
                                ? 'bg-amber-200 text-amber-950 border-amber-700'
                                : 'bg-emerald-100 text-emerald-900 border-emerald-600'
                            }`}
                          >
                            Consenso: {row.consensus}
                          </span>
                        </div>

                        <div className="space-y-2.5">
                          <div>
                            <div className="flex justify-between font-mono text-[11px] font-bold mb-1">
                              <span className="text-indigo-900">Expertos (n=6)</span>
                              <span className="text-black">
                                {delphiView === 'consensus'
                                  ? `${row.expertsAgreement}% acuerdo`
                                  : `M = ${row.expertsMean.toFixed(2)} · DE = ${row.expertsSD.toFixed(2)}`}
                              </span>
                            </div>
                            <div className="h-4 w-full bg-white border-2 border-black rounded-xl overflow-hidden">
                              <motion.div
                                key={`${delphiView}-exp-${row.criterion}`}
                                initial={{ width: 0 }}
                                whileInView={{ width: `${expPct}%` }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.7, delay: idx * 0.06 }}
                                className={`h-full ${
                                  row.isPartial ? 'bg-amber-500' : 'bg-indigo-600'
                                }`}
                              />
                            </div>
                          </div>

                          <div>
                            <div className="flex justify-between font-mono text-[11px] font-bold mb-1">
                              <span className="text-cyan-900">Pares académicos (n=9)</span>
                              <span className="text-black">
                                {delphiView === 'consensus'
                                  ? `${row.peersAgreement}% acuerdo`
                                  : `M = ${row.peersMean.toFixed(2)} · DE = ${row.peersSD.toFixed(2)}`}
                              </span>
                            </div>
                            <div className="h-4 w-full bg-white border-2 border-black rounded-xl overflow-hidden">
                              <motion.div
                                key={`${delphiView}-peer-${row.criterion}`}
                                initial={{ width: 0 }}
                                whileInView={{ width: `${peerPct}%` }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.7, delay: idx * 0.06 + 0.1 }}
                                className="h-full bg-cyan-500"
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Panel lateral: Ecuación IVC + Contraste y Claridad */}
            <div className="lg:col-span-4 flex flex-col gap-5">
              <div className="bg-zinc-950 text-white border-4 border-black rounded-3xl p-6 shadow-[8px_8px_0_0_#4f46e5]">
                <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs font-black uppercase mb-3">
                  <BarChart3 size={18} /> Ecuación IVC General
                </div>
                <div className="bg-white/10 border border-white/20 rounded-2xl p-4 font-mono text-xs sm:text-sm text-center space-y-2 mb-4">
                  <div className="text-white/80">
                    # positivos (4–5) en todos los ítems y jueces
                  </div>
                  <div className="h-0.5 bg-cyan-400/60 w-4/5 mx-auto" />
                  <div className="text-white/80"># respuestas totales (15 × 5)</div>
                  <div className="text-2xl sm:text-3xl font-display font-black text-cyan-300 pt-1">
                    68 / 75 = 0.91
                  </div>
                </div>
                <p className="font-sans text-sm text-white/80 leading-relaxed">
                  Al superar ampliamente el criterio de consenso de <strong>0.80</strong>, una sola
                  ronda Delphi bastó para validar el contenido de Aula Prisma-Viva.
                </p>
              </div>

              <div className="bg-indigo-50 border-4 border-black rounded-3xl p-5 shadow-[6px_6px_0_0_#000]">
                <div className="flex items-center gap-2 text-indigo-900 font-mono text-xs font-black uppercase mb-2">
                  <GitCompareArrows size={16} className="text-indigo-600" /> Asimetría clave
                </div>
                <p className="font-sans text-xs sm:text-sm text-black/85 leading-relaxed">
                  Los <strong>expertos</strong> puntuaron más alto y con menor dispersión las{' '}
                  <strong>Estaciones prismáticas</strong> (M = 4.83, DE = 0.41, 100 %), mientras los{' '}
                  <strong>pares</strong> lideraron en <strong>Coherencia</strong> (M = 4.78, DE =
                  0.44, 100 %).
                </p>
              </div>

              <div className="bg-amber-50 border-4 border-black rounded-3xl p-5 shadow-[6px_6px_0_0_#d97706]">
                <div className="flex items-center gap-2 text-amber-900 font-mono text-xs font-black uppercase mb-2">
                  <AlertTriangle size={16} className="text-amber-600" /> Punto de mejora: Claridad
                </div>
                <p className="font-sans text-xs sm:text-sm text-black/85 leading-relaxed">
                  Los <strong>expertos</strong> obtuvieron <strong>66.7 %</strong> (M = 3.83, DE =
                  1.17) frente al <strong>100 %</strong> de los pares (M = 4.44). Requiere añadir{' '}
                  <strong>ejemplos, definiciones y descripciones</strong> al instrumento para
                  facilitar su transferencia a otros escenarios académicos.
                </p>
              </div>
            </div>
          </div>
        </BrutalCard>

        {/* III. PISA COLOMBIA 2018-2025 + TABLA 1 DESPLEGABLE */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* PISA Colombia 2018-2025 */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <BrutalCard
              title="CONTEXTO PISA COLOMBIA (2018–2025)"
              color="bg-white"
              className="!p-6 sm:!p-7 shadow-[10px_10px_0_0_#e11d48]"
            >
              <div className="flex items-center gap-2 text-rose-600 font-mono text-xs font-black uppercase mb-4">
                <TrendingDown size={18} /> Descenso acumulado en lectura (OCDE)
              </div>

              <div className="space-y-4 mb-6">
                {PISA_COLOMBIA_DATA.map((item, idx) => {
                  const pct = ((item.score - 350) / 100) * 100;
                  return (
                    <div key={item.year} className="space-y-1.5">
                      <div className="flex items-center justify-between font-mono text-xs font-black">
                        <span>PISA {item.year}</span>
                        <span className={idx === 2 ? 'text-rose-600' : 'text-black'}>
                          {item.score} pts
                        </span>
                      </div>
                      <div className="h-6 w-full bg-zinc-100 border-2 border-black rounded-xl overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${Math.max(25, Math.min(100, pct))}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.75, delay: idx * 0.1 }}
                          className={`h-full flex items-center justify-end pr-2 text-[10px] font-mono font-black text-white ${
                            idx === 0
                              ? 'bg-indigo-600'
                              : idx === 1
                              ? 'bg-amber-500'
                              : 'bg-rose-600'
                          }`}
                        >
                          {item.score}
                        </motion.div>
                      </div>
                      <div className="flex justify-between gap-2 text-[11px] font-sans text-black/65">
                        <span>{item.note}</span>
                        <span className="font-mono shrink-0">{item.source}</span>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="bg-rose-950 text-white p-4 sm:p-5 rounded-2xl border-2 border-black">
                <span className="font-mono text-[10px] uppercase font-black text-rose-300 block mb-1">
                  MATIZ ESTADÍSTICO Y UMBRAL BÁSICO
                </span>
                <p className="font-sans text-sm text-white/90 leading-relaxed">
                  Aunque la variación 2022–2025 (409 → 399) <strong>no fue estadísticamente significativa</strong>,
                  el resultado de 2025 se situó <strong>por debajo de 2018 (412)</strong>. Además, en
                  PISA 2022 el <strong>51 %</strong> de los estudiantes quedó por debajo del{' '}
                  <strong>nivel 2</strong>, umbral básico de competencia lectora.
                </p>
              </div>
            </BrutalCard>
          </div>

          {/* Tabla 1: Panel de 15 Jueces (Desplegable) */}
          <div className="lg:col-span-7">
            <BrutalCard
              title="TABLA 1 // PERFIL DEL PANEL DELPHI (N = 15)"
              color="bg-white"
              className="!p-5 sm:!p-7 shadow-[10px_10px_0_0_#000]"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
                <div className="p-4 rounded-2xl border-2 border-black bg-indigo-50 flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white border-2 border-black flex items-center justify-center shrink-0">
                    <Award size={20} />
                  </div>
                  <div>
                    <span className="font-mono text-[10px] font-black uppercase text-indigo-700 block">
                      6 EXPERTOS (E1–E6)
                    </span>
                    <p className="font-sans text-xs sm:text-sm font-semibold text-black/85 mt-0.5">
                      Doctorado en Educación o Ciencias Pedagógicas + trayectoria investigativa
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-2xl border-2 border-black bg-cyan-50 flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-cyan-500 text-black border-2 border-black flex items-center justify-center shrink-0">
                    <Users size={20} />
                  </div>
                  <div>
                    <span className="font-mono text-[10px] font-black uppercase text-cyan-800 block">
                      9 PARES ACADÉMICOS (P1–P9)
                    </span>
                    <p className="font-sans text-xs sm:text-sm font-semibold text-black/85 mt-0.5">
                      Maestría, Especialización y Licenciatura en Lengua, Didáctica y Diseño
                    </p>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsTable1Open((prev) => !prev)}
                aria-expanded={isTable1Open}
                className="w-full flex items-center justify-between gap-3 px-4 sm:px-5 py-3.5 border-2 border-black rounded-2xl bg-zinc-950 text-white hover:bg-indigo-600 transition-colors shadow-[4px_4px_0_0_#4f46e5] cursor-pointer"
              >
                <span className="font-mono text-xs sm:text-sm font-black uppercase tracking-wide">
                  {isTable1Open
                    ? 'Ocultar listado completo de jueces'
                    : 'Desplegar tabla completa de 15 jueces (E1–P9)'}
                </span>
                <motion.span
                  animate={{ rotate: isTable1Open ? 180 : 0 }}
                  transition={{ duration: 0.22 }}
                  className="shrink-0"
                >
                  <ChevronDown size={20} />
                </motion.span>
              </button>

              <AnimatePresence initial={false}>
                {isTable1Open && (
                  <motion.div
                    key="table1-collapsible"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.28, ease: 'easeInOut' }}
                    className="overflow-hidden"
                  >
                    <div className="pt-5">
                      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                        <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase text-black/60">
                          <Filter size={14} className="text-indigo-600" /> Filtrar panel:
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {(
                            [
                              { key: 'all', label: 'Todos (15)' },
                              { key: 'Experto', label: 'Expertos (6)' },
                              { key: 'Par académico', label: 'Pares (9)' },
                            ] as const
                          ).map((f) => (
                            <button
                              key={f.key}
                              type="button"
                              onClick={() => setJudgeFilter(f.key)}
                              className={`px-3 py-1.5 border-2 border-black rounded-xl font-mono text-[11px] font-black uppercase transition-all cursor-pointer ${
                                judgeFilter === f.key
                                  ? 'bg-black text-white shadow-[3px_3px_0_0_#4f46e5]'
                                  : 'bg-zinc-100 text-black hover:bg-indigo-50'
                              }`}
                            >
                              {f.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="overflow-x-auto rounded-2xl border-2 border-black">
                        <table className="w-full text-left border-collapse min-w-[460px]">
                          <thead>
                            <tr className="bg-zinc-950 text-white font-mono text-[11px] uppercase">
                              <th className="p-3 sm:p-3.5">Código</th>
                              <th className="p-3 sm:p-3.5">Rol</th>
                              <th className="p-3 sm:p-3.5">Último título académico obtenido</th>
                            </tr>
                          </thead>
                          <tbody className="font-sans text-xs sm:text-sm divide-y divide-black/10">
                            {filteredJudges.map((j) => (
                              <tr key={j.code} className="hover:bg-indigo-50/70 transition-colors">
                                <td className="p-3 sm:p-3.5 font-mono font-black text-black">
                                  <span
                                    className={`inline-block px-2 py-0.5 rounded-lg border border-black ${
                                      j.role === 'Experto'
                                        ? 'bg-indigo-600 text-white'
                                        : 'bg-cyan-100 text-cyan-950'
                                    }`}
                                  >
                                    {j.code}
                                  </span>
                                </td>
                                <td className="p-3 sm:p-3.5 font-mono text-xs font-bold uppercase text-black/80">
                                  {j.role}
                                </td>
                                <td className="p-3 sm:p-3.5 font-medium text-black/85">
                                  {j.degree}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </BrutalCard>
          </div>
        </div>

        {/* IV. DISCUSIÓN, LIMITACIÓN, PROYECCIÓN Y ÉTICA / CIENCIA ABIERTA (PÁGS. 13–16) */}
        <BrutalCard
          title="DISCUSIÓN, LIMITACIONES Y PROYECCIÓN INVESTIGATIVA (PÁGS. 13–16)"
          color="bg-white"
          className="!p-5 sm:!p-8 shadow-[12px_12px_0_0_#000]"
        >
          <div className="flex flex-wrap gap-2 mb-6">
            {[
              { id: 'discussion', label: '1 · Discusión con la Literatura' },
              { id: 'roadmap', label: '2 · Limitación y Hoja de Ruta' },
              { id: 'ethics', label: '3 · Ética, CRediT y Ciencia Abierta' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setClosingTab(tab.id as ClosingTab)}
                className={`px-4 py-2.5 border-2 border-black rounded-2xl font-mono text-xs font-black uppercase transition-all cursor-pointer ${
                  closingTab === tab.id
                    ? 'bg-black text-white shadow-[4px_4px_0_0_#4f46e5]'
                    : 'bg-zinc-100 text-black hover:bg-indigo-50'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {closingTab === 'discussion' && (
              <motion.div
                key="discussion"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-4"
              >
                {DISCUSSION_AND_ROADMAP.discussionDialogues.map((d, idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl border-2 border-black bg-[#f8fafc] flex flex-col gap-2"
                  >
                    <span className="font-mono text-[10px] font-black uppercase text-indigo-700">
                      {d.axis}
                    </span>
                    <p className="font-sans text-sm font-bold text-black">{d.finding}</p>
                    <p className="font-sans text-xs sm:text-sm text-black/75 leading-relaxed border-t border-black/10 pt-2">
                      {d.dialogue}
                    </p>
                  </div>
                ))}
              </motion.div>
            )}

            {closingTab === 'roadmap' && (
              <motion.div
                key="roadmap"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="flex flex-col gap-6"
              >
                <div className="bg-amber-50 border-4 border-black rounded-2xl p-5 flex items-start gap-3">
                  <AlertTriangle size={22} className="text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-display text-lg uppercase font-black text-black">
                      Limitación central: {DISCUSSION_AND_ROADMAP.limitation.title}
                    </h4>
                    <p className="font-sans text-sm sm:text-base text-black/85 mt-1 leading-relaxed">
                      {DISCUSSION_AND_ROADMAP.limitation.text}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {DISCUSSION_AND_ROADMAP.roadmapSteps.map((r) => (
                    <div
                      key={r.step}
                      className="bg-zinc-950 text-white border-2 border-black rounded-2xl p-5 flex flex-col gap-2 shadow-[5px_5px_0_0_#4f46e5]"
                    >
                      <span className="font-mono text-xs font-black uppercase text-cyan-300 flex items-center gap-1.5">
                        <Compass size={14} /> {r.step}
                      </span>
                      <p className="font-sans text-xs sm:text-sm text-white/90 leading-relaxed">
                        {r.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {closingTab === 'ethics' && (
              <motion.div
                key="ethics"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6"
              >
                <div className="lg:col-span-5 flex flex-col gap-3">
                  {[
                    {
                      title: 'Consideraciones éticas',
                      text: DISCUSSION_AND_ROADMAP.ethicsAndCredit.ethics,
                    },
                    {
                      title: 'Financiación y conflictos',
                      text: DISCUSSION_AND_ROADMAP.ethicsAndCredit.funding,
                    },
                    {
                      title: 'Objetos de Ciencia Abierta',
                      text: DISCUSSION_AND_ROADMAP.ethicsAndCredit.openScience,
                    },
                  ].map((item) => (
                    <div
                      key={item.title}
                      className="p-4 rounded-2xl border-2 border-black bg-[#f8fafc]"
                    >
                      <span className="font-mono text-[10px] font-black uppercase text-emerald-700 flex items-center gap-1.5 mb-1">
                        <ShieldCheck size={14} /> {item.title}
                      </span>
                      <p className="font-sans text-xs sm:text-sm text-black/80 leading-relaxed">
                        {item.text}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="lg:col-span-7 bg-[#f8fafc] border-2 border-black rounded-2xl p-5">
                  <span className="font-mono text-xs font-black uppercase text-indigo-700 block mb-3">
                    Contribución de los autores (Taxonomía CRediT · Pág. 15)
                  </span>
                  <div className="space-y-3">
                    {DISCUSSION_AND_ROADMAP.ethicsAndCredit.credits.map((c) => (
                      <div
                        key={c.name}
                        className="bg-white border-2 border-black rounded-xl p-3.5"
                      >
                        <span className="font-display text-sm uppercase font-black text-black block">
                          {c.name}
                        </span>
                        <span className="font-sans text-xs sm:text-sm text-black/75">
                          {c.roles}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </BrutalCard>
      </div>
    </section>
  );
};

export default DataLab4021;
