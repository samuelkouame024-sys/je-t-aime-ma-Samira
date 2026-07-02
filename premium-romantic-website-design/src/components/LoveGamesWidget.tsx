import React, { useState } from 'react';
import { Heart, Sparkles, Send, Award, MessageCircle } from 'lucide-react';
import { romanticAudio } from '../utils/audio';

export const LoveGamesWidget: React.FC = () => {
  const [kissCount, setKissCount] = useState(1000);
  const [hugCount, setHugCount] = useState(1000);
  const [activeNoteIdx, setActiveNoteIdx] = useState(0);

  const secretNotes = [
    "« Tu es mon premier pensée le matin et mon dernier rêve le soir. »",
    "« Si j'avais une fleur pour chaque fois que je pense à toi, je pourrais marcher dans mon jardin pour toujours. »",
    "« Rien au monde ne peut remplacer le sentiment de sérénité quand je tiens ta main. »",
    "« Avec toi, le mot 'amour' prend tout son sens. »",
    "« Ma princesse, tu es ma plus belle victoire et mon plus doux réconfort. »",
  ];

  const handleSendKiss = () => {
    romanticAudio.playChime();
    setKissCount((prev) => prev + 1);
  };

  const handleSendHug = () => {
    romanticAudio.playHeartbeat();
    setHugCount((prev) => prev + 1);
  };

  const nextNote = () => {
    romanticAudio.playChime();
    setActiveNoteIdx((prev) => (prev + 1) % secretNotes.length);
  };

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto relative z-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Virtual Kisses & Hugs Generator */}
        <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-rose-500/30 flex flex-col justify-between">
          <div>
            <div className="flex items-center space-x-2 text-rose-300 text-xs font-bold uppercase tracking-widest mb-2">
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>Câlins & Baisers Illimités</span>
            </div>
            <h3 className="font-serif text-2xl font-bold text-white mb-2">
              Envoyer Un Câlin À Bébé 💋
            </h3>
            <p className="text-rose-200/80 text-sm font-sans mb-6">
              Clique sur les boutons ci-dessous pour m'envoyer des baisers ou des câlins virtuels instantanés !
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={handleSendKiss}
              className="p-4 rounded-2xl bg-gradient-to-r from-rose-600 to-pink-600 hover:scale-105 active:scale-95 transition-all text-white font-serif font-bold text-center cursor-pointer shadow-[0_0_20px_rgba(225,29,72,0.4)]"
            >
              <div className="text-2xl mb-1">💋</div>
              <div className="text-xs uppercase text-rose-200">Envoyer Un Baiser</div>
              <div className="text-lg font-mono gold-gradient-text mt-1">{kissCount}</div>
            </button>

            <button
              onClick={handleSendHug}
              className="p-4 rounded-2xl bg-gradient-to-r from-amber-500 to-rose-600 hover:scale-105 active:scale-95 transition-all text-white font-serif font-bold text-center cursor-pointer shadow-[0_0_20px_rgba(212,175,55,0.4)]"
            >
              <div className="text-2xl mb-1">🤗</div>
              <div className="text-xs uppercase text-amber-200">Envoyer Un Câlin</div>
              <div className="text-lg font-mono gold-gradient-text mt-1">{hugCount}</div>
            </button>
          </div>
        </div>

        {/* Carousel of Sweet Secret Love Notes */}
        <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-amber-400/30 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-amber-300 text-xs font-bold uppercase tracking-widest flex items-center space-x-1">
                <MessageCircle className="w-4 h-4" />
                <span>Mots Doux Secrets</span>
              </span>
              <span className="text-xs font-mono text-rose-300/80">
                {activeNoteIdx + 1} / {secretNotes.length}
              </span>
            </div>

            <h3 className="font-serif text-2xl font-bold text-white mb-4">
              Pensée Du Jour 💭
            </h3>

            <div className="bg-rose-950/40 rounded-2xl p-6 border border-rose-500/20 font-garamond italic text-xl text-rose-100 min-h-[110px] flex items-center justify-center text-center">
              {secretNotes[activeNoteIdx]}
            </div>
          </div>

          <div className="mt-6 flex justify-end">
            <button
              onClick={nextNote}
              className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-amber-500 to-rose-600 text-white font-semibold text-xs shadow-md hover:scale-105 active:scale-95 transition-all cursor-pointer"
            >
              <span>Autre mot doux</span>
              <Send className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Official Love Certificate Banner */}
      <div className="mt-12 glass-card-gold rounded-3xl p-6 sm:p-8 border-2 border-amber-400/50 text-center relative overflow-hidden">
        <div className="flex justify-center mb-3">
          <Award className="w-10 h-10 text-amber-300 animate-pulse" />
        </div>
        <h3 className="font-serif text-2xl sm:text-3xl font-bold gold-gradient-text">
          Certificat D'Amour Éternel
        </h3>
        <p className="mt-2 font-garamond text-lg text-rose-100 italic max-w-xl mx-auto">
          Attribué à <span className="font-bold text-amber-300">Samira</span> par <span className="font-bold text-rose-400">Samuel</span> pour dévouement, beauté exceptionnelle et amour inconditionnel.
        </p>
        <div className="mt-4 inline-flex items-center space-x-2 text-xs font-bold text-amber-200/90 uppercase tracking-widest">
          <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
          <span>Inscrit dans nos cœurs pour l'éternité</span>
        </div>
      </div>
    </section>
  );
};
