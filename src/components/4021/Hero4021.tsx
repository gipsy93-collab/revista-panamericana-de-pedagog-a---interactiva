import React, { useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  Sparkles,
  Users,
  Layers,
  CheckCircle2,
  Compass,
  BookOpenCheck,
  AlertTriangle,
  Play,
  Volume2,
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
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlayClick = () => {
    if (videoRef.current) {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  return (
    <section className="relative bg-white px-4 sm:px-6 md:px-12 lg:px-20 pt-8 pb-16 md:pt-12 md:pb-24 overflow-hidden border-b-[12px] sm:border-b-[16px] border-black">
      {/* Resplandor prismático sutil (sin marcas de agua) */}
      <div className="absolute inset-0 opacity-15 pointer-events-none">
        <div className="absolute -top-10 right-10 w-[380px] h-[380px] rounded-full bg-indigo-500 blur-[130px]" />
        <div className="absolute bottom-0 left-10 w-[320px] h-[320px] rounded-full bg-cyan-400 blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-start">
        {/* Columna Izquierda: Etiquetas, Título con FallingWords y Abstract */}
        <div className="lg:col-span-6 xl:col-span-7 flex flex-col gap-5 sm:gap-6 text-left">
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

        {/* Columna Derecha: Cápsula Video Reseña (16:9 HD) + Indicadores Delphi en Tilt3DCard */}
        <div className="lg:col-span-6 xl:col-span-5 flex flex-col items-center lg:items-end justify-start w-full lg:pt-2">
          <Tilt3DCard intensity={6} className="w-full max-w-xl lg:max-w-[520px]">
            <div className="bg-zinc-950 text-white border-4 border-black p-4 sm:p-6 shadow-[10px_10px_0_0_#4f46e5] sm:shadow-[14px_14px_0_0_#4f46e5] rounded-3xl flex flex-col gap-4 relative">
              {/* Etiqueta flotante */}
              <div className="absolute -top-3.5 right-4 bg-indigo-600 text-white px-3 py-1 font-mono text-[10px] sm:text-xs uppercase font-black border-2 border-black shadow-[3px_3px_0_0_#000] rounded-xl z-10">
                VIDEO RESEÑA // TRANSMEDIA
              </div>

              {/* Cabecera del reproductor */}
              <div className="flex items-center justify-between border-b border-white/15 pb-2.5 pt-1 gap-2">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-pulse shrink-0" />
                  <span className="font-mono text-[10px] sm:text-[11px] uppercase font-black tracking-wider text-cyan-300">
                    CÁPSULA AUDIOVISUAL 4021
                  </span>
                </div>
                <span className="font-mono text-[10px] uppercase font-bold text-white bg-indigo-600/80 border border-white/25 px-2.5 py-0.5 rounded-lg shrink-0">
                  2:59 MIN · HD 1080p
                </span>
              </div>

              {/* Reproductor 16:9 responsivo sin recorte ni zoom */}
              <div className="relative aspect-video w-full bg-black border-2 border-white/20 rounded-2xl overflow-hidden shadow-inner group">
                <video
                  ref={videoRef}
                  src="/archivos/videos/aula_prisma_viva.mp4"
                  controls
                  playsInline
                  preload="metadata"
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                  onEnded={() => setIsPlaying(false)}
                  className="w-full h-full object-contain bg-black"
                />

                {!isPlaying && (
                  <button
                    type="button"
                    onClick={handlePlayClick}
                    className="absolute inset-0 bg-black/50 backdrop-blur-[1.5px] flex flex-col items-center justify-center gap-3 text-white transition-all group-hover:bg-black/35 cursor-pointer"
                    aria-label="Reproducir video reseña de Aula Prisma-Viva"
                  >
                    <motion.div
                      whileHover={{ scale: 1.14, rotate: 4 }}
                      whileTap={{ scale: 0.92 }}
                      className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-indigo-600 border-4 border-white text-white flex items-center justify-center shadow-[6px_6px_0_0_#000]"
                    >
                      <Play className="w-7 h-7 sm:w-8 sm:h-8 fill-white translate-x-0.5" />
                    </motion.div>
                    <span className="bg-black/90 text-white border-2 border-cyan-400 px-3.5 py-1.5 font-display text-[11px] sm:text-xs uppercase tracking-widest font-black rounded-xl shadow-[4px_4px_0_0_#4f46e5]">
                      ▶ VER VIDEO RESEÑA · AULA PRISMA-VIVA
                    </span>
                  </button>
                )}
              </div>

              {/* Pie breve del video */}
              <div className="flex items-start gap-2 text-left">
                <Volume2 size={16} className="text-cyan-400 shrink-0 mt-0.5" />
                <p className="font-sans text-xs text-white/80 leading-relaxed">
                  Síntesis audiovisual de la metodología <strong className="text-white">Aula Prisma-Viva</strong>, las 5 estaciones prismáticas y los resultados de validación Delphi (IVC = 0.91).
                </p>
              </div>

              {/* Indicadores numéricos compactos con RapidCounter */}
              <div className="grid grid-cols-2 gap-3 pt-1">
                <div className="bg-indigo-600 p-3.5 border-2 border-black rounded-2xl text-white">
                  <span className="block text-[10px] font-mono uppercase opacity-85">
                    IVC Global (68/75)
                  </span>
                  <div className="text-2xl sm:text-3xl font-display font-black leading-tight mt-0.5">
                    <RapidCounter target={0.91} decimals={2} />
                  </div>
                  <p className="text-[10px] font-mono uppercase opacity-90">
                    Umbral ≥ 0.80
                  </p>
                </div>

                <div className="bg-white text-black p-3.5 border-2 border-black rounded-2xl">
                  <span className="block text-[10px] font-mono uppercase opacity-60 font-bold">
                    PISA 2022 (&lt; N2)
                  </span>
                  <div className="text-2xl sm:text-3xl font-display font-black text-rose-600 leading-tight mt-0.5">
                    <RapidCounter target={51} suffix="%" />
                  </div>
                  <p className="text-[10px] font-mono uppercase opacity-80 font-bold">
                    Brecha Lectora COL
                  </p>
                </div>
              </div>

              {/* 5 estaciones prismáticas */}
              <div className="flex flex-wrap gap-1.5 pt-0.5">
                {[
                  { name: 'Ética', cls: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' },
                  { name: 'Ideológica', cls: 'bg-rose-500/20 text-rose-300 border-rose-500/40' },
                  { name: 'Estética', cls: 'bg-amber-500/20 text-amber-300 border-amber-500/40' },
                  { name: 'Epistemológica', cls: 'bg-indigo-500/20 text-indigo-300 border-indigo-500/40' },
                  { name: 'Experiencial', cls: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40' },
                ].map((st) => (
                  <span
                    key={st.name}
                    className={`text-[10px] font-mono uppercase font-bold px-2.5 py-0.5 rounded-xl border ${st.cls}`}
                  >
                    {st.name}
                  </span>
                ))}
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
