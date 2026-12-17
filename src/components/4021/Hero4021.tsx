import React from 'react';
import { motion } from 'motion/react';
import {
  Sparkles,
  Users,
  Layers,
  CheckCircle2,
  Compass,
  BookOpenCheck,
  AlertTriangle,
} from 'lucide-react';
import {
  BrutalSticker,
  CinematicCard,
  FallingWords,
  Tilt3DCard,
  RapidCounter,
} from '../BrutalistLib';
import { ARTICLE_META } from './constants';

export const Hero4021: React.FC = () => {
  return (
    <section className="relative bg-white px-4 sm:px-6 md:px-12 lg:px-20 pt-8 pb-16 md:pt-12 md:pb-24 overflow-hidden border-b-[12px] sm:border-b-[16px] border-black">
      {/* Resplandor prismático sutil (sin marcas de agua) */}
      <div className="absolute inset-0 opacity-15 pointer-events-none">
        <div className="absolute -top-10 right-10 w-[380px] h-[380px] rounded-full bg-indigo-500 blur-[130px]" />
        <div className="absolute bottom-0 left-10 w-[320px] h-[320px] rounded-full bg-cyan-400 blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-start">
        {/* Columna Izquierda: Etiquetas, Título con FallingWords y Abstract */}
        <div className="lg:col-span-7 flex flex-col gap-5 sm:gap-6 text-left">
          <div className="flex flex-wrap items-center gap-3">
            <BrutalSticker
              text="MÉTODO DELPHI // METODOLOGÍA ACTIVA"
              color="bg-indigo-600"
              className="text-white !rotate-0 shadow-[4px_4px_0_0_#000] rounded-2xl"
            />
            <span className="font-mono text-[11px] sm:text-xs font-bold uppercase bg-indigo-50 text-indigo-950 border-2 border-black px-3 py-1.5 rounded-xl flex items-center gap-2">
              <Layers size={14} className="text-indigo-600 shrink-0" />
              Educación Secundaria · UIB
            </span>
          </div>

          <div className="flex flex-col gap-3">
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="font-mono text-xs md:text-sm uppercase tracking-[0.22em] text-indigo-700 font-bold flex items-center gap-2"
            >
              <Sparkles size={16} className="text-indigo-600 shrink-0" />
              // COMPRENSIÓN LECTORA CRÍTICA · N° 43 (2027)
            </motion.span>

            <h1 className="text-3xl sm:text-5xl md:text-6xl font-display uppercase font-black leading-[0.96] tracking-normal text-black">
              <FallingWords
                text={ARTICLE_META.title}
                accentColor="#4f46e5"
                highlightWords={['delphi', 'aula', 'prisma-viva', 'crítica', 'secundaria']}
              />
            </h1>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20, filter: 'blur(4px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ delay: 0.35, duration: 0.55 }}
            className="text-base sm:text-lg md:text-xl font-sans font-medium text-black/80 leading-relaxed max-w-2xl border-l-4 border-indigo-600 pl-4 sm:pl-5"
          >
            {ARTICLE_META.abstract}
          </motion.p>

          {/* Pastillas rápidas de métricas clave */}
          <div className="flex flex-wrap gap-3 pt-1">
            {[
              { icon: Users, label: '15 Jueces (6 Expertos + 9 Pares)', dark: true },
              { icon: Layers, label: '5 Fases · 5 Estaciones', dark: false },
              { icon: CheckCircle2, label: '1 Ronda Suficiente', dark: false },
            ].map((pill, idx) => {
              const Icon = pill.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.45 + idx * 0.08 }}
                  whileHover={{ y: -3, scale: 1.03 }}
                  className={`flex items-center gap-2 px-4 py-2.5 border-2 border-black rounded-2xl font-mono text-xs font-bold uppercase ${
                    pill.dark
                      ? 'bg-black text-white shadow-[5px_5px_0_0_#4f46e5]'
                      : 'bg-white text-black shadow-[5px_5px_0_0_#000]'
                  }`}
                >
                  <Icon
                    size={16}
                    className={pill.dark ? 'text-cyan-400 shrink-0' : 'text-indigo-600 shrink-0'}
                  />
                  <span>{pill.label}</span>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Columna Derecha: Tarjeta 3D Interactiva del Consenso Prismático (sin duplicar ArticleFicha) */}
        <div className="lg:col-span-5 flex flex-col items-center lg:items-end justify-start w-full lg:pt-2">
          <Tilt3DCard className="w-full max-w-md lg:max-w-[460px]">
            <div className="bg-zinc-950 text-white border-4 border-black p-6 sm:p-7 md:p-8 shadow-[12px_12px_0_0_#4f46e5] sm:shadow-[16px_16px_0_0_#4f46e5] rounded-3xl flex flex-col gap-5">
              <div className="flex items-center justify-between border-b border-white/15 pb-3 gap-2">
                <span className="font-mono text-[11px] uppercase font-black text-cyan-400">
                  CONSENSO DELPHI // IVC GENERAL
                </span>
                <span className="font-mono text-[10px] uppercase font-bold bg-indigo-600 px-2.5 py-1 rounded-xl shrink-0">
                  UMBRAL ≥ 0.80
                </span>
              </div>

              {/* Indicadores numéricos con RapidCounter */}
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                <div className="bg-indigo-600 p-4 sm:p-5 border-2 border-black rounded-2xl text-white">
                  <span className="block text-[10px] font-mono uppercase mb-1 opacity-85">
                    IVC Global (68/75)
                  </span>
                  <div className="text-3xl sm:text-4xl font-display font-black">
                    <RapidCounter target={0.91} decimals={2} />
                  </div>
                  <p className="text-[10px] font-mono uppercase opacity-90 mt-1">
                    Alta Validez
                  </p>
                </div>

                <div className="bg-white text-black p-4 sm:p-5 border-2 border-black rounded-2xl">
                  <span className="block text-[10px] font-mono uppercase mb-1 opacity-60 font-bold">
                    PISA 2022 (&lt; N2)
                  </span>
                  <div className="text-3xl sm:text-4xl font-display font-black text-rose-600">
                    <RapidCounter target={51} suffix="%" />
                  </div>
                  <p className="text-[10px] font-mono uppercase opacity-80 mt-1 font-bold">
                    Brecha Lectora COL
                  </p>
                </div>
              </div>

              {/* Barra prismática de las 5 estaciones */}
              <div className="bg-white/5 border border-white/15 p-4 rounded-2xl flex flex-col gap-2.5">
                <span className="font-mono text-[10px] uppercase tracking-wider text-white/60 font-bold">
                  5 ESTACIONES PRISMÁTICAS · ROTACIÓN 5 MIN
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    { name: 'Ética', cls: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' },
                    { name: 'Ideológica', cls: 'bg-rose-500/20 text-rose-300 border-rose-500/40' },
                    { name: 'Estética', cls: 'bg-amber-500/20 text-amber-300 border-amber-500/40' },
                    { name: 'Epistemológica', cls: 'bg-indigo-500/20 text-indigo-300 border-indigo-500/40' },
                    { name: 'Experiencial', cls: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40' },
                  ].map((st) => (
                    <span
                      key={st.name}
                      className={`text-[10px] font-mono uppercase font-bold px-2.5 py-1 rounded-xl border ${st.cls}`}
                    >
                      {st.name}
                    </span>
                  ))}
                </div>
              </div>

              <div className="bg-white/5 border-l-4 border-cyan-400 p-4 rounded-2xl">
                <p className="font-serif italic text-sm text-indigo-100 leading-relaxed">
                  "Transforma el aula en un laboratorio de reflexión y creación, donde convergen la lectura, el diálogo y la producción colectiva con sentido."
                </p>
              </div>
            </div>
          </Tilt3DCard>
        </div>
      </div>

      {/* Tres hallazgos centrales en CinematicCards */}
      <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 text-left mt-12 sm:mt-14">
        <CinematicCard
          color="bg-white"
          title="ORGANIZADOR GRÁFICO"
          icon={BookOpenCheck}
          className="shadow-[10px_10px_0_0_#4f46e5] !p-6 sm:!p-7"
        >
          <div className="text-2xl sm:text-3xl font-display font-black text-indigo-600 mb-2 uppercase leading-none">
            Prisma Conceptual
          </div>
          <p className="text-xs sm:text-sm font-sans text-black/75 border-t-2 border-black pt-2">
            Integra en una sola estructura visual los niveles literal, inferencial y crítico.
          </p>
        </CinematicCard>

        <CinematicCard
          color="bg-zinc-950"
          className="text-white shadow-[10px_10px_0_0_#000] !p-6 sm:!p-7"
          title="PUNTO DE MEJORA"
          icon={AlertTriangle}
        >
          <div className="text-2xl sm:text-3xl font-display font-black text-amber-400 mb-2 uppercase leading-none">
            Claridad 66.7%
          </div>
          <p className="text-xs sm:text-sm font-sans text-white/80 border-t-2 border-white/20 pt-2">
            Único consenso parcial en expertos: exige reforzar ejemplos y descripciones didácticas.
          </p>
        </CinematicCard>

        <CinematicCard
          color="bg-white"
          title="RUTA FUTURA"
          icon={Compass}
          className="shadow-[10px_10px_0_0_#06b6d4] !p-6 sm:!p-7"
        >
          <div className="text-2xl sm:text-3xl font-display font-black text-black mb-2 uppercase leading-none">
            Validez Práctica
          </div>
          <p className="text-xs sm:text-sm font-sans text-black/75 border-t-2 border-black pt-2">
            Transitar de la validación teórica por jueces a estudios empíricos en aulas de secundaria.
          </p>
        </CinematicCard>
      </div>
    </section>
  );
};

export default Hero4021;
