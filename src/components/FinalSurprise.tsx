import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { Heart, Sparkles, Award, Star, RefreshCw } from 'lucide-react';
import { romanticAudio } from '../utils/audio';

interface FinalSurpriseProps {
  onTriggerGlobalCelebration: () => void;
}

export const FinalSurprise: React.FC<FinalSurpriseProps> = ({ onTriggerGlobalCelebration }) => {
  const [step, setStep] = useState(0); // 0: initial button, 1: Samira..., 2: Depuis 2 ans..., 3: Je ne sais pas..., 4: Mais je sais..., 5: JE T'AIME, 6: Question + Buttons, 7: Accepted Finale
  const [chosenAnswer, setChosenAnswer] = useState<string | null>(null);

  const startSurpriseSequence = () => {
    romanticAudio.playChime();
    setStep(1);

    // Sequence timing
    setTimeout(() => setStep(2), 2200);
    setTimeout(() => setStep(3), 4800);
    setTimeout(() => setStep(4), 7400);
    setTimeout(() => {
      setStep(5);
      romanticAudio.playCelebrationFanfare();
    }, 9800);
    setTimeout(() => setStep(6), 13000);
  };

  const handleChoiceClick = (answerText: string) => {
    setChosenAnswer(answerText);
    setStep(7);

    // Audio Fanfare
    romanticAudio.playCelebrationFanfare();

    // Trigger local & global particle explosion
    onTriggerGlobalCelebration();

    // Fire custom canvas confetti explosions from both sides
    const count = 200;
    const defaults = {
      origin: { y: 0.7 },
      colors: ['#E11D48', '#FB7185', '#D4AF37', '#FFE89C', '#FFF0F5'],
    };

    function fire(particleRatio: number, opts: confetti.Options) {
      confetti({
        ...defaults,
        ...opts,
        particleCount: Math.floor(count * particleRatio),
      });
    }

    fire(0.25, {
      spread: 26,
      startVelocity: 55,
    });
    fire(0.2, {
      spread: 60,
    });
    fire(0.35, {
      spread: 100,
      decay: 0.91,
      scalar: 0.8,
    });
    fire(0.1, {
      spread: 120,
      startVelocity: 25,
      decay: 0.92,
      scalar: 1.2,
    });
    fire(0.1, {
      spread: 120,
      startVelocity: 45,
    });
  };

  const handleRestartSurprise = () => {
    setStep(0);
    setChosenAnswer(null);
  };

  return (
    <section id="surprise" className="py-24 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto relative z-20">
      {/* Initial Section Header */}
      <div className="text-center mb-12">
        <span className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-semibold uppercase tracking-widest">
          <Award className="w-3.5 h-3.5 text-amber-300" />
          <span>Le Climax De Notre Histoire</span>
        </span>
        <h2 className="mt-3 font-serif text-3xl sm:text-5xl font-bold text-white tracking-wide">
          Surprise Finale <span className="text-rose-500">🎁❤️</span>
        </h2>
        <p className="mt-3 text-rose-200/80 font-garamond text-xl italic max-w-xl mx-auto">
          Prépare ton cœur à ressentir une émotion inoubliable...
        </p>
      </div>

      {/* Interactive Container */}
      <div className="relative min-h-[500px] flex items-center justify-center">
        {step === 0 && (
          <div className="text-center glass-panel p-10 sm:p-14 rounded-3xl border border-rose-500/30 shadow-[0_20px_50px_rgba(225,29,72,0.3)] max-w-xl mx-auto animate-fadeIn">
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-tr from-rose-600 via-pink-500 to-amber-400 p-1 flex items-center justify-center shadow-[0_0_30px_rgba(225,29,72,0.6)] animate-pulse">
              <div className="w-full h-full bg-slate-950 rounded-full flex items-center justify-center">
                <Heart className="w-10 h-10 text-rose-500 fill-rose-500 animate-heartbeat" />
              </div>
            </div>

            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white mb-3">
              Es-tu prête, Samira ?
            </h3>
            <p className="text-rose-200/80 text-sm sm:text-base mb-8 font-sans leading-relaxed">
              Désactive les distractions autour de toi, et clique sur le bouton ci-dessous pour vivre ce moment magique...
            </p>

            <button
              onClick={startSurpriseSequence}
              className="px-8 py-4 rounded-full bg-gradient-to-r from-rose-600 via-pink-600 to-amber-500 text-white font-serif font-bold text-lg shadow-[0_0_35px_rgba(225,29,72,0.6)] hover:scale-105 active:scale-95 transition-all cursor-pointer flex items-center justify-center space-x-3 mx-auto"
            >
              <Sparkles className="w-5 h-5 text-amber-200 animate-spin-slow" />
              <span>Révéler la surprise finale</span>
              <Heart className="w-5 h-5 text-white fill-white" />
            </button>
          </div>
        )}

        {/* Dark Cinematic Spotlight Overlay Mode */}
        {step >= 1 && (
          <div className="fixed inset-0 z-50 bg-black/95 flex flex-col items-center justify-center px-6 text-center transition-all duration-1000 overflow-hidden">
            {/* Spotlight Beam */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[350px] sm:w-[650px] h-[700px] bg-gradient-to-b from-amber-300/20 via-rose-500/15 to-transparent blur-3xl pointer-events-none" />

            {/* Glowing floating hearts in background */}
            <div className="absolute inset-0 pointer-events-none opacity-40">
              <div className="absolute top-1/4 left-1/4 w-32 h-32 rounded-full bg-rose-600/30 blur-2xl animate-pulse" />
              <div className="absolute bottom-1/4 right-1/4 w-40 h-40 rounded-full bg-amber-500/20 blur-2xl animate-pulse" />
            </div>

            {/* Step 1: Samira... */}
            {step === 1 && (
              <div className="font-serif text-4xl sm:text-6xl lg:text-7xl font-bold text-white tracking-wider animate-fadeIn love-glow-text">
                Samira...
              </div>
            )}

            {/* Step 2: Depuis deux ans tu es mon plus beau cadeau. */}
            {step === 2 && (
              <div className="font-garamond italic text-2xl sm:text-4xl text-rose-100 font-light max-w-2xl leading-relaxed animate-fadeIn">
                Depuis deux ans tu es mon plus beau cadeau.
              </div>
            )}

            {/* Step 3: Je ne sais pas ce que demain nous réserve... */}
            {step === 3 && (
              <div className="font-garamond italic text-2xl sm:text-4xl text-rose-200/90 font-light max-w-2xl leading-relaxed animate-fadeIn">
                Je ne sais pas ce que demain nous réserve...
              </div>
            )}

            {/* Step 4: Mais je sais une chose... */}
            {step === 4 && (
              <div className="font-serif text-3xl sm:text-5xl text-amber-200 font-semibold tracking-wide animate-fadeIn">
                Mais je sais une chose...
              </div>
            )}

            {/* Step 5: JE T'AIME PLUS QUE TOUT ❤️ */}
            {step === 5 && (
              <div className="space-y-6 animate-fadeIn">
                <h1 className="font-serif text-4xl sm:text-6xl lg:text-8xl font-extrabold gold-gradient-text drop-shadow-[0_0_50px_rgba(212,175,55,0.8)] tracking-tight">
                  JE T'AIME PLUS QUE TOUT ❤️
                </h1>
              </div>
            )}

            {/* Step 6: Question & Buttons */}
            {step === 6 && (
              <div className="space-y-8 max-w-2xl mx-auto animate-fadeIn">
                <h1 className="font-serif text-4xl sm:text-6xl font-extrabold gold-gradient-text drop-shadow-[0_0_40px_rgba(212,175,55,0.7)]">
                  JE T'AIME PLUS QUE TOUT ❤️
                </h1>

                <div className="glass-panel p-8 rounded-3xl border border-rose-500/40 shadow-[0_0_50px_rgba(225,29,72,0.4)]">
                  <p className="font-serif text-2xl sm:text-3xl font-semibold text-rose-100 mb-8">
                    Veux-tu continuer cette magnifique histoire avec moi ?
                  </p>

                  <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
                    <button
                      onClick={() => handleChoiceClick('Oui')}
                      className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-rose-600 to-pink-600 hover:from-rose-500 hover:to-pink-500 text-white font-serif font-bold text-xl shadow-[0_0_30px_rgba(225,29,72,0.6)] hover:scale-105 active:scale-95 transition-all cursor-pointer flex items-center justify-center space-x-2"
                    >
                      <Heart className="w-6 h-6 text-white fill-white" />
                      <span>Oui ❤️</span>
                    </button>

                    <button
                      onClick={() => handleChoiceClick('Mille fois oui')}
                      className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-amber-500 via-rose-600 to-pink-600 hover:scale-108 text-white font-serif font-bold text-xl shadow-[0_0_40px_rgba(212,175,55,0.8)] active:scale-95 transition-all cursor-pointer flex items-center justify-center space-x-2 border-2 border-amber-300 animate-pulse"
                    >
                      <Sparkles className="w-6 h-6 text-amber-200" />
                      <span>Mille fois oui ❤️</span>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Step 7: Grand Finale Accepted Popup / Message */}
            {step === 7 && (
              <div className="relative max-w-2xl w-full bg-gradient-to-b from-rose-950/90 via-slate-900/95 to-black rounded-3xl p-8 sm:p-12 border-2 border-amber-400 shadow-[0_0_80px_rgba(212,175,55,0.6)] text-center space-y-6 animate-fadeIn">
                <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-tr from-rose-600 to-amber-400 p-1 shadow-[0_0_30px_rgba(212,175,55,0.8)]">
                  <div className="w-full h-full bg-slate-950 rounded-full flex items-center justify-center">
                    <Star className="w-10 h-10 text-amber-300 fill-amber-300 animate-spin-slow" />
                  </div>
                </div>

                <div className="inline-block px-4 py-1.5 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 font-semibold text-xs uppercase tracking-widest">
                  Réponse choisie : {chosenAnswer}
                </div>

                <div className="space-y-4 font-garamond text-xl sm:text-2xl text-rose-100 leading-relaxed font-light">
                  <p className="font-serif text-2xl sm:text-3xl font-bold text-white">
                    "Merci d'être la plus belle chose qui me soit arrivée.
                  </p>
                  <p>Je t'aimerai aujourd'hui,</p>
                  <p className="gold-gradient-text font-semibold">demain,</p>
                  <p className="text-2xl sm:text-3xl font-bold text-amber-300">
                    et pour toujours. ❤️"
                  </p>
                </div>

                <div className="pt-6 border-t border-rose-500/30 flex items-center justify-between">
                  <div className="text-left font-serif">
                    <div className="gold-gradient-text font-bold text-xl">— Samuel</div>
                    <div className="text-xs text-rose-300/80">Ton Bébé Pour La Vie</div>
                  </div>

                  <button
                    onClick={handleRestartSurprise}
                    className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-rose-900/40 hover:bg-rose-800 border border-rose-500/30 text-rose-200 text-xs font-medium cursor-pointer transition-colors"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Revoir l'animation</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};
