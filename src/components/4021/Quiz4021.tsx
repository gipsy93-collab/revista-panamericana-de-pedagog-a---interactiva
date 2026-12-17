import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, XCircle, ArrowRight, RotateCcw, Trophy } from 'lucide-react';
import { BrutalCard, BrutalSticker, PremiumTitle } from '../BrutalistLib';
import { QUIZ_QUESTIONS, ARTICLE_META } from './constants';

export const Quiz4021: React.FC = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const handleOptionSelect = (idx: number) => {
    if (showFeedback) return;
    setSelectedOption(idx);
    setShowFeedback(true);
    if (idx === QUIZ_QUESTIONS[currentQuestion].correctAnswer) {
      setScore((prev) => prev + 1);
    }
  };

  const nextQuestion = () => {
    if (currentQuestion < QUIZ_QUESTIONS.length - 1) {
      setCurrentQuestion((prev) => prev + 1);
      setSelectedOption(null);
      setShowFeedback(false);
    } else {
      setIsFinished(true);
    }
  };

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setSelectedOption(null);
    setShowFeedback(false);
    setScore(0);
    setIsFinished(false);
  };

  if (isFinished) {
    const pct = Math.round((score / QUIZ_QUESTIONS.length) * 100);
    return (
      <section className="py-16 sm:py-24 px-4 sm:px-6 bg-zinc-950 text-white flex items-center justify-center">
        <BrutalCard
          color="bg-white"
          className="max-w-2xl w-full text-center !p-8 sm:!p-12 rounded-3xl"
          shadowColor={ARTICLE_META.themeColor}
        >
          <div className="flex flex-col gap-6 items-center">
            <BrutalSticker
              text="EVALUACIÓN COMPLETADA"
              color="bg-indigo-600"
              className="text-white rounded-2xl"
            />
            <div className="w-16 h-16 rounded-2xl bg-indigo-100 border-4 border-black flex items-center justify-center text-indigo-700">
              <Trophy size={32} />
            </div>
            <h3 className="text-5xl sm:text-6xl font-display font-black text-black">
              {score} / {QUIZ_QUESTIONS.length}
            </h3>
            <p className="text-base sm:text-lg font-sans text-black/75 max-w-md">
              Obtuviste <strong>{pct} %</strong> de aciertos sobre la metodología activa Aula
              Prisma-Viva y su validación Delphi.
            </p>
            <button
              type="button"
              onClick={restartQuiz}
              className="inline-flex items-center gap-2 bg-black text-white px-7 py-3.5 font-display uppercase text-sm font-black rounded-2xl hover:bg-indigo-600 transition-colors shadow-[5px_5px_0_0_#4f46e5] cursor-pointer"
            >
              <RotateCcw size={18} /> Reintentar evaluación
            </button>
          </div>
        </BrutalCard>
      </section>
    );
  }

  const question = QUIZ_QUESTIONS[currentQuestion];

  return (
    <section className="py-14 sm:py-20 px-4 sm:px-6 bg-[#f8fafc]">
      <div className="max-w-4xl mx-auto flex flex-col gap-8 sm:gap-10">
        <div className="flex flex-col gap-4 text-center items-center">
          <BrutalSticker
            text="COMPROBACIÓN DE LECTURA CRÍTICA"
            color="bg-black"
            className="text-white rounded-2xl"
          />
          <PremiumTitle
            subtitle={`PREGUNTA ${currentQuestion + 1} DE ${QUIZ_QUESTIONS.length}`}
            accentColor="#4f46e5"
            className="items-center"
          >
            Quiz Aula Prisma-Viva
          </PremiumTitle>
        </div>

        <BrutalCard className="flex flex-col gap-6 !p-5 sm:!p-8 md:!p-10 rounded-3xl shadow-[8px_8px_0_0_#000] sm:shadow-[14px_14px_0_0_#000]">
          {/* Barra de progreso */}
          <div className="w-full h-3 bg-zinc-100 border-2 border-black rounded-full overflow-hidden">
            <div
              className="h-full bg-indigo-600 transition-all duration-300"
              style={{ width: `${((currentQuestion + 1) / QUIZ_QUESTIONS.length) * 100}%` }}
            />
          </div>

          <h4 className="text-lg sm:text-2xl md:text-3xl font-display uppercase font-black leading-tight text-black">
            {question.question}
          </h4>

          <div className="grid grid-cols-1 gap-3 sm:gap-4">
            {question.options.map((opt, idx) => {
              const isSelected = selectedOption === idx;
              const isCorrect = idx === question.correctAnswer;

              let variantStyle = 'bg-white border-black text-black hover:bg-indigo-50';
              if (showFeedback) {
                if (isCorrect) variantStyle = 'bg-emerald-50 border-emerald-600 text-emerald-950';
                else if (isSelected) variantStyle = 'bg-rose-50 border-rose-600 text-rose-950';
                else variantStyle = 'bg-zinc-50 border-black/25 text-black/50';
              }

              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleOptionSelect(idx)}
                  disabled={showFeedback}
                  className={`w-full text-left p-4 sm:p-5 border-4 rounded-2xl font-sans font-bold text-sm sm:text-base transition-all flex items-center justify-between gap-3 ${variantStyle} ${
                    !showFeedback ? 'cursor-pointer hover:translate-x-1' : 'cursor-default'
                  }`}
                >
                  <span>{opt}</span>
                  {showFeedback && isCorrect && (
                    <CheckCircle2 className="text-emerald-600 shrink-0" size={22} />
                  )}
                  {showFeedback && isSelected && !isCorrect && (
                    <XCircle className="text-rose-600 shrink-0" size={22} />
                  )}
                </button>
              );
            })}
          </div>

          <AnimatePresence>
            {showFeedback && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className={`p-5 sm:p-6 border-l-8 rounded-2xl flex flex-col gap-4 ${
                  selectedOption === question.correctAnswer
                    ? 'bg-emerald-50 border-emerald-600'
                    : 'bg-rose-50 border-rose-600'
                }`}
              >
                <p className="font-sans text-sm sm:text-base text-black/85 leading-relaxed font-medium">
                  {question.feedback}
                </p>
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={nextQuestion}
                    className="inline-flex items-center gap-2 bg-black text-white px-5 py-2.5 rounded-xl font-mono text-xs font-black uppercase hover:bg-indigo-600 transition-colors cursor-pointer"
                  >
                    {currentQuestion < QUIZ_QUESTIONS.length - 1
                      ? 'Siguiente pregunta'
                      : 'Ver resultados'}
                    <ArrowRight size={15} />
                  </button>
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
