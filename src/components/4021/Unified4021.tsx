import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { ArticleHeader } from '../Common/ArticleHeader';
import { OrganicWaveDivider } from '../BrutalistLib';
import { Hero4021 } from './Hero4021';
import { Content4021 } from './Content4021';
import { DataLab4021 } from './DataLab4021';
import { Quiz4021 } from './Quiz4021';
import { ARTICLE_META } from './constants';

interface Props {
  onBack: () => void;
}

export default function Unified4021({ onBack }: Props) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col w-full bg-white text-zinc-900 pt-[68px] sm:pt-20 overflow-x-hidden"
    >
      {/* Cabecera superior con insignia N° 43 y ficha técnica desaturada */}
      <ArticleHeader
        onBack={onBack}
        doi={ARTICLE_META.doi}
        volume={ARTICLE_META.volume}
        year={ARTICLE_META.year}
        authors={ARTICLE_META.authors}
        institution={ARTICLE_META.institution}
        themeColor={ARTICLE_META.themeColor}
      />

      <main className="relative z-0">
        <Hero4021 />

        <OrganicWaveDivider topColor="#ffffff" bottomColor="#f8fafc" variant="wavy" height={80} />
        <Content4021 />

        <OrganicWaveDivider topColor="#f8fafc" bottomColor="#eef2ff" variant="gentle" height={80} />
        <DataLab4021 />

        <OrganicWaveDivider topColor="#eef2ff" bottomColor="#f8fafc" variant="steps" height={80} />
        <Quiz4021 />
      </main>

      {/* Pie académico en formato APA 7 */}
      <footer className="bg-black text-white py-14 sm:py-20 px-4 sm:px-6 border-t-[12px] border-indigo-600">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-start gap-8 sm:gap-12 bg-zinc-900/60 p-6 sm:p-8 md:p-12 border-4 border-white/10 rounded-3xl">
          <div className="flex flex-col gap-4 max-w-2xl min-w-0 w-full">
            <span className="font-mono text-xs uppercase text-indigo-400 font-bold tracking-wider">
              CITA BIBLIOGRÁFICA (APA 7) · N° 43 (2027)
            </span>
            <p className="text-sm sm:text-lg font-serif italic text-white/90 leading-relaxed break-words">
              Franco-Gallego, D. V., Agudelo-Velásquez, O. L., Sánchez-Masiá, M., &amp;
              Mañas-Navarrete, I. ({ARTICLE_META.year}). {ARTICLE_META.title}.{' '}
              <span className="not-italic font-bold text-indigo-300">{ARTICLE_META.journal}</span>,{' '}
              {ARTICLE_META.vol}, e4021.{' '}
              <a
                href={`https://doi.org/${ARTICLE_META.doi}`}
                target="_blank"
                rel="noreferrer"
                className="text-cyan-300 hover:underline break-all"
              >
                https://doi.org/{ARTICLE_META.doi}
              </a>
            </p>
          </div>

          <div className="flex flex-col gap-2 md:items-end shrink-0">
            <span className="font-display text-2xl uppercase tracking-normal text-white">
              Ciencia Transmedia
            </span>
            <span className="font-mono text-[10px] uppercase text-white/45">
              RPP N° 43 (2027) // UIB, España
            </span>
          </div>
        </div>
      </footer>
    </motion.div>
  );
}
