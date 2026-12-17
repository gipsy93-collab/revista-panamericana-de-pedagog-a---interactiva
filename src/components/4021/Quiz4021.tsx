import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  CheckCircle2,
  XCircle,
  ArrowRight,
  RotateCcw,
  Trophy,
  Lightbulb,
  BookOpenCheck,
  Sparkles,
  Brain,
  Target,
  AlertCircle,
} from 'lucide-react';
import { BrutalCard, BrutalSticker, PremiumTitle, RapidCounter } from '../BrutalistLib';
import { QUIZ_QUESTIONS, ARTICLE_META, type CompetencyDomain } from './constants';

const DOMAINS: CompetencyDomain[] = [
  'Fundamento Teórico',
  'Diseño Didáctico',
  'Evidencia Delphi',
  'Rigor y Proyección',
];

const DOMAIN_COLORS: Record<CompetencyDomain, string> = {
  'Fundamento Teórico': 'bg-cyan-600 text-white',
  'Diseño Didáctico': 'bg-indigo-600 text-white',
  'Evidencia Delphi': 'bg-violet-600 text-white',
  'Rigor y Proyección': 'bg-emerald-600 text-white',
};

const DOMAIN_GUIDANCE: Record<CompetencyDomain, string> = {
  'Fundamento Teórico':
    'Revisa el bloque de los 4 ejes teóricos (PISA 2018–2025, neurocognición y lectura crítica vs. Modelo Simple).',
  'Diseño Didáctico':
    'Explora el simulador de las 5 fases, las 5 estaciones prismáticas y las tres cuadrículas del Prisma Conceptual.',
  'Evidencia Delphi':
    'Inspecciona el Data Lab (Tablas 3, 4 y 5, ecuación IVC = 68/75 y divergencia en Claridad 66.7 %).',
  'Rigor y Proyección':
    'Consulta la pestaña «Limitación y Hoja de Ruta» (validez de contenido vs. práctica y diseño cuasiexperimental en 4 dimensiones).',
};

interface AnswerRecord {
  questionId: number;
  domain: CompetencyDomain;
  selectedIdx: number;
  isCorrect: boolean;
  usedHint: boolean;
}

export const Quiz4021: React.FC = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [records, setRecords] = useState<AnswerRecord[]>([]);
  const [isFinished, setIsFinished] = useState(false);

  const question = QUIZ_QUESTIONS[currentQuestion];
  const score = records.filter((r) => r.isCorrect).length;
  const hintsUsedCount = records.filter((r) => r.usedHint).length;

  const handleOptionSelect = (idx: number) => {
    if (showFeedback) return;
    setSelectedOption(idx);
    setShowFeedback(true);
    setRecords((prev) => [
      ...prev,
      {
        questionId: question.id,
        domain: question.domain,
        selectedIdx: idx,
        isCorrect: idx === question.correctAnswer,
        usedHint: showHint,
      },
    ]);
  };

  const nextQuestion = () => {
    if (currentQuestion < QUIZ_QUESTIONS.length - 1) {
      setCurrentQuestion((prev) => prev + 1);
      setSelectedOption(null);
      setShowFeedback(false);
      setShowHint(false);
    } else {
      setIsFinished(true);
    }
  };

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setSelectedOption(null);
    setShowFeedback(false);
    setShowHint(false);
    setRecords([]);
    setIsFinished(false);
  };

  if (isFinished) {
    const pct = Math.round((score / QUIZ_QUESTIONS.length) * 100);
    const masteryTitle =
      pct >= 85
        ? 'Analista Crítico Prisma-Viva'
        : pct >= 60
        ? 'Mediador Pedagógico en Consolidación'
        : 'Explorador Inicial de la Metodología';

    const domainsToReinforce = DOMAINS.filter((d) => {
      const domRecs = records.filter((r) => r.domain === d);
      const domCorrect = domRecs.filter((r) => r.isCorrect).length;
      return domCorrect < domRecs.length;
    });

    return (
      <section className="py-16 sm:py-24 px-4 sm:px-6 bg-zinc-950 text-white">
        <div className="max-w-4xl mx-auto">
          <BrutalCard
            color="bg-white"
            className="w-full !p-6 sm:!p-10 md:!p-12 rounded-3xl text-black"
            shadowColor={ARTICLE_META.themeColor}
          >
            <div className="flex flex-col gap-8">
              {/* Cabecera del diagnóstico */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b-4 border-black pb-6">
                <div className="flex flex-col gap-2">
                  <BrutalSticker
                    text="INFORME DIAGNÓSTICO FORMATIVO"
                    color="bg-indigo-600"
                    className="text-white rounded-2xl self-start"
                  />
                  <h3 className="text-2xl sm:text-4xl font-display uppercase font-black text-black leading-tight">
                    {masteryTitle}
                  </h3>
                  <p className="font-sans text-sm sm:text-base text-black/75">
                    Completaste los {QUIZ_QUESTIONS.length} retos de comprensión, aplicación en aula,
                    análisis Delphi y rigor metodológico.
                  </p>
                </div>

                <div className="bg-zinc-950 text-white border-4 border-black rounded-3xl p-5 text-center shrink-0 min-w-[150px] shadow-[6px_6px_0_0_#4f46e5]">
                  <Trophy size={24} className="text-amber-400 mx-auto mb-1" />
                  <div className="text-4xl font-display font-black">
                    <RapidCounter target={score} /> / {QUIZ_QUESTIONS.length}
                  </div>
                  <span className="font-mono text-xs uppercase text-cyan-300 font-bold">
                    {pct} % dominio · {hintsUsedCount} pista{hintsUsedCount === 1 ? '' : 's'}
                  </span>
                </div>
              </div>

              {/* Desglose por las 4 competencias */}
              <div className="flex flex-col gap-4">
                <span className="font-mono text-xs font-black uppercase text-black/60 flex items-center gap-2">
                  <Brain size={15} className="text-indigo-600" /> Perfil de logro por competencia
                  científica y didáctica
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {DOMAINS.map((domain) => {
                    const domRecs = records.filter((r) => r.domain === domain);
                    const domCorrect = domRecs.filter((r) => r.isCorrect).length;
                    const domPct = domRecs.length
                      ? Math.round((domCorrect / domRecs.length) * 100)
                      : 0;
                    const statusLabel =
                      domPct === 100
                        ? 'Consolidado'
                        : domPct >= 50
                        ? 'En progreso'
                        : 'Reforzar';
                    const statusCls =
                      domPct === 100
                        ? 'bg-emerald-100 text-emerald-900 border-emerald-600'
                        : domPct >= 50
                        ? 'bg-amber-100 text-amber-950 border-amber-600'
                        : 'bg-rose-100 text-rose-950 border-rose-600';

                    return (
                      <div
                        key={domain}
                        className="p-4 rounded-2xl border-2 border-black bg-[#f8fafc] flex flex-col gap-2.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-display text-sm uppercase font-black text-black">
                            {domain}
                          </span>
                          <span
                            className={`font-mono text-[10px] font-black uppercase px-2 py-0.5 rounded-lg border ${statusCls}`}
                          >
                            {domCorrect}/{domRecs.length} · {statusLabel}
                          </span>
                        </div>
                        <div className="h-3 w-full bg-white border-2 border-black rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${domPct}%` }}
                            transition={{ duration: 0.6 }}
                            className={`h-full ${
                              domPct === 100
                                ? 'bg-emerald-600'
                                : domPct >= 50
                                ? 'bg-amber-500'
                                : 'bg-rose-500'
                            }`}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Cierre metacognitivo (inspirado en Fase 5 de Aula Prisma-Viva) */}
              <div className="bg-indigo-50 border-4 border-black rounded-2xl p-5 sm:p-6 flex flex-col gap-3">
                <span className="font-mono text-xs font-black uppercase text-indigo-800 flex items-center gap-2">
                  <Sparkles size={16} /> Cierre Metacognitivo (Fase 5 · Aula Prisma-Viva)
                </span>
                {domainsToReinforce.length === 0 ? (
                  <p className="font-sans text-sm sm:text-base text-black/85 leading-relaxed">
                    Excelente desempeño integral: articulaste con precisión el diagnóstico PISA y la
                    base neurocognitiva, la mecánica del Prisma Conceptual y las estaciones
                    prismáticas, la lectura crítica de los datos Delphi (IVC = 0.91 y consenso
                    parcial en Claridad) y la frontera entre validez de contenido y validez
                    práctica.
                  </p>
                ) : (
                  <div className="space-y-2">
                    <p className="font-sans text-sm sm:text-base text-black/85">
                      Para consolidar tu comprensión crítica del artículo, te sugerimos revisitar:
                    </p>
                    <ul className="space-y-1.5">
                      {domainsToReinforce.map((d) => (
                        <li
                          key={d}
                          className="font-sans text-xs sm:text-sm text-black/80 flex items-start gap-2"
                        >
                          <Target size={15} className="text-indigo-600 shrink-0 mt-0.5" />
                          <span>
                            <strong>{d}:</strong> {DOMAIN_GUIDANCE[d]}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="flex justify-center pt-2">
                <button
                  type="button"
                  onClick={restartQuiz}
                  className="inline-flex items-center gap-2 bg-black text-white px-7 py-3.5 font-display uppercase text-sm font-black rounded-2xl hover:bg-indigo-600 transition-colors shadow-[5px_5px_0_0_#4f46e5] cursor-pointer"
                >
                  <RotateCcw size={18} /> Reintentar evaluación formativa
                </button>
              </div>
            </div>
          </BrutalCard>
        </div>
      </section>
    );
  }

  const chosenOptionObj = selectedOption !== null ? question.options[selectedOption] : null;
  const isAnswerCorrect = selectedOption === question.correctAnswer;

  return (
    <section className="py-14 sm:py-20 px-4 sm:px-6 bg-[#f8fafc]">
      <div className="max-w-4xl mx-auto flex flex-col gap-8 sm:gap-10">
        <div className="flex flex-col gap-4 text-center items-center">
          <BrutalSticker
            text="EVALUACIÓN FORMATIVA · TAXONOMÍA DE BLOOM Y TRANSFERENCIA"
            color="bg-black"
            className="text-white rounded-2xl"
          />
          <PremiumTitle
            subtitle={`RETO ${currentQuestion + 1} DE ${QUIZ_QUESTIONS.length} · ${question.bloomLevel.toUpperCase()}`}
            accentColor="#4f46e5"
            className="items-center"
          >
            Laboratorio de Lectura Crítica
          </PremiumTitle>
          <p className="font-sans text-sm sm:text-base text-black/70 max-w-2xl">
            Cada reto evalúa comprensión conceptual, aplicación en casos reales de aula, análisis de
            evidencia Delphi y rigor metodológico con retroalimentación diagnóstica inmediata.
          </p>
        </div>

        <BrutalCard className="flex flex-col gap-6 !p-5 sm:!p-8 md:!p-10 rounded-3xl shadow-[8px_8px_0_0_#000] sm:shadow-[14px_14px_0_0_#000]">
          {/* Barra de progreso y metadatos pedagógicos del ítem */}
          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`font-mono text-[10px] sm:text-[11px] font-black uppercase px-3 py-1 rounded-xl border-2 border-black ${DOMAIN_COLORS[question.domain]}`}
                >
                  {question.domain}
                </span>
                <span className="font-mono text-[10px] sm:text-[11px] font-bold uppercase bg-zinc-100 text-black px-3 py-1 rounded-xl border-2 border-black">
                  {question.bloomLevel}
                </span>
              </div>
              <span className="font-mono text-[10px] sm:text-[11px] font-bold text-black/55">
                {question.sectionRef}
              </span>
            </div>

            <div className="w-full h-3 bg-zinc-100 border-2 border-black rounded-full overflow-hidden">
              <div
                className="h-full bg-indigo-600 transition-all duration-300"
                style={{ width: `${((currentQuestion + 1) / QUIZ_QUESTIONS.length) * 100}%` }}
              />
            </div>
          </div>

          {/* Escenario / Caso aplicado si existe */}
          {question.scenario && (
            <div className="bg-indigo-50 border-2 border-black border-l-[8px] border-l-indigo-600 rounded-2xl p-4 sm:p-5">
              <span className="font-mono text-[10px] font-black uppercase text-indigo-700 block mb-1">
                Escenario de análisis
              </span>
              <p className="font-serif italic text-sm sm:text-base text-black/90 leading-relaxed">
                {question.scenario}
              </p>
            </div>
          )}

          <h4 className="text-lg sm:text-2xl font-display uppercase font-black leading-snug text-black">
            {question.question}
          </h4>

          {/* Andamiaje pedagógico opcional (antes de responder) */}
          {!showFeedback && (
            <div className="flex flex-col gap-2">
              <button
                type="button"
                onClick={() => setShowHint((prev) => !prev)}
                className="self-start inline-flex items-center gap-2 font-mono text-xs font-black uppercase px-3.5 py-2 rounded-xl border-2 border-black bg-amber-50 text-amber-950 hover:bg-amber-100 transition-colors cursor-pointer"
              >
                <Lightbulb size={15} className="text-amber-600" />
                {showHint ? 'Ocultar pista de andamiaje' : 'Ver pista conceptual (sin penalización)'}
              </button>

              <AnimatePresence>
                {showHint && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="p-4 rounded-2xl border-2 border-amber-600 bg-amber-50/70 font-sans text-xs sm:text-sm text-amber-950 leading-relaxed">
                      <strong>Pista:</strong> {question.hint}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}

          {/* Opciones */}
          <div className="grid grid-cols-1 gap-3 sm:gap-4">
            {question.options.map((opt, idx) => {
              const isSelected = selectedOption === idx;
              const isCorrect = idx === question.correctAnswer;
              const letter = String.fromCharCode(65 + idx);

              let variantStyle = 'bg-white border-black text-black hover:bg-indigo-50';
              if (showFeedback) {
                if (isCorrect) variantStyle = 'bg-emerald-50 border-emerald-600 text-emerald-950';
                else if (isSelected) variantStyle = 'bg-rose-50 border-rose-600 text-rose-950';
                else variantStyle = 'bg-zinc-50 border-black/20 text-black/45';
              }

              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleOptionSelect(idx)}
                  disabled={showFeedback}
                  className={`w-full text-left p-4 sm:p-5 border-4 rounded-2xl font-sans font-semibold text-sm sm:text-base transition-all flex items-start justify-between gap-3 ${variantStyle} ${
                    !showFeedback ? 'cursor-pointer hover:translate-x-1' : 'cursor-default'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <span
                      className={`font-mono text-xs font-black w-7 h-7 rounded-lg border-2 border-black flex items-center justify-center shrink-0 mt-0.5 ${
                        showFeedback && isCorrect
                          ? 'bg-emerald-600 text-white'
                          : showFeedback && isSelected && !isCorrect
                          ? 'bg-rose-600 text-white'
                          : 'bg-zinc-950 text-white'
                      }`}
                    >
                      {letter}
                    </span>
                    <span className="leading-snug">{opt.text}</span>
                  </div>
                  {showFeedback && isCorrect && (
                    <CheckCircle2 className="text-emerald-600 shrink-0 mt-0.5" size={22} />
                  )}
                  {showFeedback && isSelected && !isCorrect && (
                    <XCircle className="text-rose-600 shrink-0 mt-0.5" size={22} />
                  )}
                </button>
              );
            })}
          </div>

          {/* Retroalimentación diagnóstica diferenciada */}
          <AnimatePresence>
            {showFeedback && chosenOptionObj && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="flex flex-col gap-4"
              >
                <div
                  className={`p-5 sm:p-6 border-2 border-black border-l-[10px] rounded-2xl flex flex-col gap-3 ${
                    isAnswerCorrect
                      ? 'bg-emerald-50 border-l-emerald-600'
                      : 'bg-rose-50 border-l-rose-600'
                  }`}
                >
                  <div className="flex items-center gap-2 font-mono text-xs font-black uppercase">
                    {isAnswerCorrect ? (
                      <>
                        <CheckCircle2 size={18} className="text-emerald-600" />
                        <span className="text-emerald-900">Razonamiento sólido · Respuesta correcta</span>
                      </>
                    ) : (
                      <>
                        <AlertCircle size={18} className="text-rose-600" />
                        <span className="text-rose-900">Diagnóstico de tu elección</span>
                      </>
                    )}
                  </div>

                  {!isAnswerCorrect && (
                    <p className="font-sans text-sm sm:text-base text-rose-950 leading-relaxed font-medium bg-white/80 p-3.5 rounded-xl border border-rose-300">
                      {chosenOptionObj.diagnostic}
                    </p>
                  )}

                  <div className="space-y-1">
                    <span className="font-mono text-[10px] font-black uppercase text-black/60 block">
                      Sustento en Franco-Gallego et al. (2027)
                    </span>
                    <p className="font-sans text-sm sm:text-base text-black/85 leading-relaxed">
                      {question.deepExplanation}
                    </p>
                  </div>

                  {/* Idea clave para transferencia */}
                  <div className="bg-zinc-950 text-white p-4 rounded-xl border-2 border-black flex items-start gap-2.5 mt-1">
                    <BookOpenCheck size={18} className="text-cyan-400 shrink-0 mt-0.5" />
                    <p className="font-sans text-xs sm:text-sm text-white/90 leading-relaxed">
                      <strong className="text-cyan-300 uppercase font-mono text-[10px] mr-1.5">
                        Transferencia pedagógica:
                      </strong>
                      {question.takeaway}
                    </p>
                  </div>

                  <div className="flex justify-end pt-1">
                    <button
                      type="button"
                      onClick={nextQuestion}
                      className="inline-flex items-center gap-2 bg-black text-white px-5 py-2.5 rounded-xl font-mono text-xs font-black uppercase hover:bg-indigo-600 transition-colors cursor-pointer"
                    >
                      {currentQuestion < QUIZ_QUESTIONS.length - 1
                        ? 'Siguiente reto'
                        : 'Ver perfil diagnóstico final'}
                      <ArrowRight size={15} />
                    </button>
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

export default Quiz4021;
