import React, { useState, useEffect } from 'react';
import { Heart, Mail, Sparkles, RefreshCw, Feather } from 'lucide-react';
import { romanticAudio } from '../utils/audio';

export const EnvelopeSection: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [typedText, setTypedText] = useState('');
  const [isTypingComplete, setIsTypingComplete] = useState(false);

  const letterLines = [
    "Samira,",
    "",
    "Depuis que tu es entrée dans ma vie, tout est devenu plus beau.",
    "",
    "Tu es mon ange.",
    "Ma princesse.",
    "Mon bonheur.",
    "",
    "Chaque instant passé avec toi est un cadeau.",
    "",
    "Je t'aime plus que tout.",
    "",
    "Merci d'exister.",
    "",
    "— Samuel ❤️"
  ];

  const fullLetterText = letterLines.join('\n');

  useEffect(() => {
    if (!isOpen) return;

    let charIndex = 0;
    setTypedText('');
    setIsTypingComplete(false);

    const interval = setInterval(() => {
      if (charIndex <= fullLetterText.length) {
        setTypedText(fullLetterText.slice(0, charIndex));
        charIndex++;
      } else {
        clearInterval(interval);
        setIsTypingComplete(true);
        romanticAudio.playChime();
      }
    }, 38);

    return () => clearInterval(interval);
  }, [isOpen]);

  const handleOpenEnvelope = () => {
    if (isOpen) return;
    romanticAudio.playEnvelopeOpen();
    setIsOpen(true);
  };

  const handleReplay = (e: React.MouseEvent) => {
    e.stopPropagation();
    setTypedText('');
    setIsTypingComplete(false);
    setTimeout(() => {
      let charIndex = 0;
      const interval = setInterval(() => {
        if (charIndex <= fullLetterText.length) {
          setTypedText(fullLetterText.slice(0, charIndex));
          charIndex++;
        } else {
          clearInterval(interval);
          setIsTypingComplete(true);
        }
      }, 38);
    }, 100);
  };

  return (
    <section id="lettre-intro" className="py-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto relative z-10">
      <div className="text-center mb-10">
        <span className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-semibold uppercase tracking-widest">
          <Mail className="w-3.5 h-3.5" />
          <span>Un Mettage Spécial Pour Toi</span>
        </span>
        <h2 className="mt-3 font-serif text-3xl sm:text-5xl font-bold text-white tracking-wide">
          Une Lettre Du Cœur <span className="text-rose-500">❤️</span>
        </h2>
        <p className="mt-2 text-rose-200/70 font-garamond text-lg italic">
          Clique sur l'enveloppe ci-dessous pour ouvrir mon message secret...
        </p>
      </div>

      {/* Envelope Container */}
      <div className="flex justify-center items-center my-6">
        {!isOpen ? (
          /* Sealed Envelope Interactive Card */
          <button
            onClick={handleOpenEnvelope}
            className="group relative w-full max-w-md bg-gradient-to-br from-rose-950/80 via-rose-900/60 to-slate-900 rounded-2xl p-8 border-2 border-rose-500/40 shadow-[0_20px_50px_rgba(225,29,72,0.3)] hover:shadow-[0_25px_60px_rgba(225,29,72,0.6)] transition-all duration-500 transform hover:-translate-y-2 hover:scale-[1.02] cursor-pointer text-center overflow-hidden"
          >
            {/* Shimmer overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />

            {/* Envelope Flap visual */}
            <div className="w-full h-24 bg-rose-900/40 border-b-2 border-rose-500/30 rounded-b-3xl mb-6 flex items-center justify-center relative">
              {/* Wax Seal Stamp */}
              <div className="absolute -bottom-6 flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-tr from-rose-700 via-rose-600 to-amber-500 shadow-[0_0_20px_rgba(225,29,72,0.8)] border-2 border-amber-300 transform group-hover:rotate-12 group-hover:scale-110 transition-transform">
                <span className="font-serif font-bold text-amber-100 text-sm">S ❤️ S</span>
              </div>
            </div>

            <div className="pt-6 space-y-3">
              <p className="font-serif text-xl font-semibold text-rose-100">
                Pour : <span className="gold-gradient-text">Samira</span>
              </p>
              <p className="text-xs text-rose-300/80 uppercase tracking-widest">
                De : Samuel (Bébé)
              </p>
              <div className="pt-3 inline-flex items-center space-x-2 text-xs font-semibold text-amber-300 group-hover:text-amber-200">
                <Sparkles className="w-4 h-4 animate-spin-slow" />
                <span>Clique pour briser le sceau</span>
              </div>
            </div>
          </button>
        ) : (
          /* Opened Envelope Letter Card */
          <div className="w-full max-w-2xl bg-gradient-to-b from-rose-950/90 via-slate-900/95 to-slate-950 rounded-3xl p-6 sm:p-10 border border-rose-500/40 shadow-[0_20px_60px_rgba(225,29,72,0.4)] backdrop-blur-2xl relative transition-all duration-700 animate-fadeIn">
            {/* Corner Decorative Rose Accents */}
            <div className="absolute top-4 left-4 text-rose-500/40">
              <Feather className="w-6 h-6 rotate-45" />
            </div>
            <div className="absolute top-4 right-4 text-amber-400/50">
              <Sparkles className="w-6 h-6" />
            </div>

            <div className="text-right mb-4">
              <span className="font-cursive text-2xl text-amber-300">Mon Ange</span>
            </div>

            {/* Letter Body Container */}
            <div className="bg-rose-950/30 rounded-2xl p-6 sm:p-8 border border-rose-500/20 font-serif text-lg sm:text-xl text-rose-100 leading-relaxed whitespace-pre-line shadow-inner min-h-[300px]">
              {typedText}
              {!isTypingComplete && (
                <span className="inline-block w-2 h-5 bg-rose-400 ml-1 animate-pulse" />
              )}
            </div>

            {/* Replay action bar */}
            <div className="mt-6 flex items-center justify-between">
              <div className="flex items-center space-x-2 text-xs text-rose-300/70">
                <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
                <span>Écrit avec tout mon amour</span>
              </div>

              {isTypingComplete && (
                <button
                  onClick={handleReplay}
                  className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-rose-900/50 hover:bg-rose-800/60 border border-rose-500/30 text-rose-200 text-xs font-medium transition-colors cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5 text-amber-300" />
                  <span>Relire la lettre</span>
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
