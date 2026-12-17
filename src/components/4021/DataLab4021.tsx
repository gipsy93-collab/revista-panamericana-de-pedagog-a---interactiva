import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  BarChart3,
  Users,
  AlertTriangle,
  CheckCircle2,
  TrendingDown,
  Award,
  Filter,
  Calculator,
} from 'lucide-react';
import {
  BrutalCard,
  BrutalSticker,
  PremiumTitle,
  RapidCounter,
  Tilt3DCard,
} from '../BrutalistLib';
import { DELPHI_CRITERIA, JUDGES_TABLE_1, PISA_COLOMBIA_DATA } from './constants';

type DelphiView = 'consensus' | 'means';
type JudgeFilter = 'all' | 'Experto' | 'Par académico';

export const DataLab4021: React.FC = () => {
  const [delphiView, setDelphiView] = useState<DelphiView>('consensus');
  const [judgeFilter, setJudgeFilter] = useState<JudgeFilter>('all');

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
              text="DATA LAB // VALIDACIÓN DELPHI & PISA"
              color="bg-black"
              className="text-white mb-4 !rotate-0 shadow-[5px_5px_0_0_#4f46e5] rounded-2xl"
            />
            <PremiumTitle subtitle="TABLAS 1, 3, 4 Y 5 + CONTEXTO OCDE" accentColor="#4f46e5">
              Evidencia Cuantitativa 4021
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

        {/* II. TABLAS 3, 4 Y 5: EXPERTOS (n=6) VS PARES ACADÉMICOS (n=9) */}
        <BrutalCard
          title="TABLAS 3, 4 Y 5 // EXPERTOS (n=6) VS. PARES ACADÉMICOS (n=9)"
          color="bg-white"
          className="!p-5 sm:!p-8 md:!p-10 shadow-[12px_12px_0_0_#000]"
        >
          {/* Controles de vista */}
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
                Tabla 5: % Consenso Delphi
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
            </div>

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
          </div>

          {/* Gráfico comparativo animado + Alerta de consenso parcial */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 space-y-5">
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

                    {/* Barra Expertos */}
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

                      {/* Barra Pares */}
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

            {/* Panel lateral: Fórmula IVC + Lectura cualitativa de Claridad */}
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

              <div className="bg-amber-50 border-4 border-black rounded-3xl p-6 shadow-[8px_8px_0_0_#d97706]">
                <div className="flex items-center gap-2 text-amber-900 font-mono text-xs font-black uppercase mb-2">
                  <AlertTriangle size={18} className="text-amber-600" /> Hallazgo en Claridad
                </div>
                <p className="font-sans text-sm text-black/85 leading-relaxed mb-3">
                  Los <strong>expertos</strong> adoptaron una postura más exigente en{' '}
                  <strong>Claridad</strong> (66.7 % de acuerdo; M = 3.83, DE = 1.17) frente al{' '}
                  <strong>100 %</strong> de los pares (M = 4.44, DE = 0.53).
                </p>
                <div className="bg-white border-2 border-black rounded-2xl p-3.5 text-xs font-sans text-black/80">
                  <strong>Ajuste recomendado:</strong> incorporar ejemplos, definiciones y
                  descripciones operativas en el instrumento sistematizado para facilitar su
                  transferencia a otros contextos escolares.
                </div>
              </div>
            </div>
          </div>
        </BrutalCard>

        {/* III. PISA COLOMBIA 2018-2025 + TABLA 1 PERFIL DE JUECES */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* PISA Colombia 2018-2025 */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <BrutalCard
              title="CONTEXTO PISA COLOMBIA (2018–2025)"
              color="bg-white"
              className="!p-6 sm:!p-7 shadow-[10px_10px_0_0_#e11d48]"
            >
              <div className="flex items-center gap-2 text-rose-600 font-mono text-xs font-black uppercase mb-4">
                <TrendingDown size={18} /> Descenso sostenido en lectura (OCDE)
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
                      <div className="flex justify-between text-[11px] font-sans text-black/65">
                        <span>{item.note}</span>
                        <span className="font-mono">{item.source}</span>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="bg-rose-950 text-white p-4 sm:p-5 rounded-2xl border-2 border-black">
                <span className="font-mono text-[10px] uppercase font-black text-rose-300 block mb-1">
                  UMBRAL BÁSICO DE COMPETENCIA
                </span>
                <p className="font-sans text-sm text-white/90 leading-relaxed">
                  En PISA 2022, el <strong>51 %</strong> de los estudiantes colombianos se ubicó por
                  debajo del <strong>nivel 2</strong> en lectura. Entre 2018 (412) y 2025 (399) la
                  caída fue de <strong>13 puntos</strong>, justificando metodologías activas
                  validadas como Aula Prisma-Viva.
                </p>
              </div>
            </BrutalCard>
          </div>

          {/* Tabla 1: Panel de 15 Jueces */}
          <div className="lg:col-span-7">
            <BrutalCard
              title="TABLA 1 // PERFIL DEL PANEL DELPHI (N = 15)"
              color="bg-white"
              className="!p-5 sm:!p-7 shadow-[10px_10px_0_0_#000]"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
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
                        <td className="p-3 sm:p-3.5 font-medium text-black/85">{j.degree}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-black/60">
                <span className="flex items-center gap-1.5">
                  <Award size={14} className="text-indigo-600" /> Expertos: Doctorado en Educación o
                  Ciencias Pedagógicas
                </span>
                <span className="flex items-center gap-1.5">
                  <Users size={14} className="text-cyan-600" /> Pares: Licenciatura, Especialización
                  y Maestría
                </span>
              </div>
            </BrutalCard>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DataLab4021;
