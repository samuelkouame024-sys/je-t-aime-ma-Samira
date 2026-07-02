import React, { useState, useEffect } from 'react';
import { Sparkles, Pause, Play, RotateCcw, Feather, BookOpen } from 'lucide-react';
import { romanticAudio } from '../utils/audio';

export const LongLoveLetter: React.FC = () => {
  const longLetterText = `Ma très chère Samira, mon ange, ma princesse,

Aujourd'hui, je prends la plume pour te dire avec des mots ce que mon cœur ressent à chaque seconde depuis que tu as croisé mon chemin.

Quand je regarde en arrière, je réalise à quel point la vie est faite de miracles. Parmi les milliards d'âmes qui arpentent cette Terre, nos cheminements se sont croisés. Ce n'était ni un hasard, ni une simple coïncidence : c'était le destin. Tu es la plus belle personne qu'il m'ait été donné de rencontrer.

Depuis deux ans, ma vie a pris une couleur toute particulière. Une nuance faite de chaleur, de tendresse, de rires partagés et d'une complicité si profonde qu'elle me dépasse parfois. Tu as cette façon magique de transformer mes journées ordinaires en souvenirs précieux. Ton rire est ma musique préférée, ton regard est mon refuge, et tes bras sont le seul endroit au monde où je me sens réellement chez moi.

Tu es mon ange gardien, celle qui apporte la paix quand tout s'agite, celle qui croit en moi quand je doute, et celle dont le doux sourire illumine mes nuits. Je remercie chaque jour le ciel d'avoir placé une personne aussi magnifique, pure et bienveillante sur ma route.

Chaque instant passé à tes côtés est un véritable privilège. Je t'aime pour ce que tu es : une femme d'exception, d'une bonté infinie, d'une grâce naturelle et d'une beauté à couper le souffle. Je t'aime pour la manière dont tu me regardes, pour la douceur de ta voix, pour ta façon d'aimer si sincère et entière.

Sache que mon amour pour toi n'a pas de limites. Il grandit jour après jour, plus fort, plus haut, plus vrai. Tu es mon présent, mes rêves et tout mon avenir.

Merci d'être là. Merci de me rendre si heureux. Merci d'être simplement toi, ma princesse Samira.

Je t'aime, plus que les mots ne pourront jamais l'exprimer.

Pour toujours et à jamais,

Samuel ❤️`;

  const [displayedText, setDisplayedText] = useState('');
  const [isPlaying, setIsPlaying] = useState(true);
  const [speed, setSpeed] = useState(30); // ms per char
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    let interval: any = null;
    if (isPlaying && displayedText.length < longLetterText.length) {
      interval = setInterval(() => {
        setDisplayedText((prev) => {
          const next = longLetterText.slice(0, prev.length + 1);
          if (next.length === longLetterText.length) {
            setIsDone(true);
            setIsPlaying(false);
            romanticAudio.playChime();
          }
          return next;
        });
      }, speed);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isPlaying, displayedText, speed, longLetterText]);

  const handleRestart = () => {
    romanticAudio.playEnvelopeOpen();
    setDisplayedText('');
    setIsDone(false);
    setIsPlaying(true);
  };

  const handleTogglePlay = () => {
    if (isDone) {
      handleRestart();
    } else {
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <section id="lettre-longue" className="py-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto relative z-10">
      <div className="text-center mb-12">
        <span className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold uppercase tracking-widest">
          <BookOpen className="w-3.5 h-3.5 text-amber-400" />
          <span>Déclaration Passionnée</span>
        </span>
        <h2 className="mt-3 font-serif text-3xl sm:text-5xl font-bold text-white tracking-wide">
          Lettre D'Amour Pour Mon Ange <span className="text-amber-300">📜❤️</span>
        </h2>
        <p className="mt-3 text-rose-200/80 font-garamond text-xl italic max-w-xl mx-auto">
          Regarde mes mots s'écrire sous tes yeux, portés par le souffle de mes sentiments.
        </p>
      </div>

      {/* Parchment Container */}
      <div className="relative glass-card-gold rounded-3xl p-6 sm:p-12 border-2 border-amber-400/40 shadow-[0_20px_60px_rgba(212,175,55,0.2)] backdrop-blur-xl">
        {/* Floating Quill Accent */}
        <div className="absolute top-6 right-6 text-amber-300/40">
          <Feather className="w-8 h-8 rotate-12 animate-pulse" />
        </div>

        {/* Controls Header */}
        <div className="flex flex-wrap items-center justify-between pb-6 mb-6 border-b border-amber-400/20 text-xs text-amber-200 gap-3">
          <div className="flex items-center space-x-2">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span className="font-mono uppercase tracking-wider">Machine à écrire le bonheur</span>
          </div>

          <div className="flex items-center space-x-3">
            {/* Speed selector */}
            <select
              value={speed}
              onChange={(e) => setSpeed(Number(e.target.value))}
              className="bg-black/40 border border-amber-400/30 text-amber-200 rounded-lg px-2.5 py-1 text-xs focus:outline-none cursor-pointer"
            >
              <option value={50} className="bg-slate-900">Vitesse : Douce</option>
              <option value={30} className="bg-slate-900">Vitesse : Normale</option>
              <option value={15} className="bg-slate-900">Vitesse : Rapide</option>
            </select>

            {/* Play/Pause */}
            <button
              onClick={handleTogglePlay}
              className="p-2 rounded-full bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/40 text-amber-200 cursor-pointer transition-colors"
              title={isPlaying ? "Pause" : "Lecture"}
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            </button>

            {/* Restart */}
            <button
              onClick={handleRestart}
              className="p-2 rounded-full bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/40 text-amber-200 cursor-pointer transition-colors"
              title="Recommencer"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Letter Text Content */}
        <div className="font-garamond text-xl sm:text-2xl text-rose-50 leading-relaxed sm:leading-loose whitespace-pre-line min-h-[350px]">
          {displayedText}
          {!isDone && (
            <span className="inline-block w-2.5 h-6 bg-amber-300 ml-1 animate-pulse" />
          )}
        </div>

        {/* Signature */}
        {displayedText.length > 200 && (
          <div className="mt-12 pt-8 border-t border-amber-400/20 text-right animate-fadeIn">
            <p className="font-cursive text-4xl sm:text-5xl gold-gradient-text drop-shadow-[0_0_15px_rgba(212,175,55,0.5)]">
              Samuel ❤️
            </p>
            <p className="text-xs uppercase tracking-widest text-amber-300/80 mt-1 font-sans">
              Ton Bébé
            </p>
          </div>
        )}
      </div>
    </section>
  );
};
