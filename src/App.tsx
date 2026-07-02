import { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { ParticleCanvas } from './components/ParticleCanvas';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { EnvelopeSection } from './components/EnvelopeSection';
import { TimelineSection } from './components/TimelineSection';
import { VideoGallery } from './components/VideoGallery';
import { LoveCounter } from './components/LoveCounter';
import { WhyILoveYou } from './components/WhyILoveYou';
import { LongLoveLetter } from './components/LongLoveLetter';
import { LoveGamesWidget } from './components/LoveGamesWidget';
import { FinalSurprise } from './components/FinalSurprise';
import { romanticAudio } from './utils/audio';
import { Heart, ChevronUp } from 'lucide-react';

export function App() {
  const [particleIntensity, setParticleIntensity] = useState<'low' | 'medium' | 'high' | 'celebration'>('medium');
  const [activeSection, setActiveSection] = useState('hero');

  // Track active section on scroll
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['lettre-intro', 'histoire', 'souvenirs', 'compteur', 'pourquoi', 'lettre-longue', 'surprise'];
      const scrollPosition = window.scrollY + 200;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Trigger celebratory confetti burst
  const triggerConfettiBurst = () => {
    setParticleIntensity('celebration');

    confetti({
      particleCount: 100,
      spread: 80,
      origin: { y: 0.6 },
      colors: ['#E11D48', '#FB7185', '#D4AF37', '#FFE89C', '#FFF0F5'],
    });

    setTimeout(() => {
      setParticleIntensity('medium');
    }, 4000);
  };

  const handleEnterFromHero = () => {
    const introEl = document.getElementById('lettre-intro');
    if (introEl) {
      introEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen text-slate-100 selection:bg-rose-500 selection:text-white relative bg-[#0d060a] overflow-x-hidden">
      {/* Background Particle Effects (Rose petals, sparkling stars, floating hearts) */}
      <ParticleCanvas intensity={particleIntensity} enableTrail={true} />

      {/* Navigation Header */}
      <Navbar onTriggerConfetti={triggerConfettiBurst} activeSection={activeSection} />

      {/* Main Interactive Flow */}
      <main className="relative z-10 space-y-12">
        {/* Section 1: Opening Screen (Hero with rose drawing & typing) */}
        <HeroSection onEnter={handleEnterFromHero} />

        {/* Section 2: Introduction (Sealed Envelope & Typewriter Letter) */}
        <EnvelopeSection />

        {/* Section 3: Notre Histoire Timeline */}
        <TimelineSection />

        {/* Section 4: Nos Souvenirs Video Gallery (YouTube Shorts) */}
        <VideoGallery />

        {/* Section 5: Compteur d'Amour */}
        <LoveCounter />

        {/* Section 6: Pourquoi Je T'aime */}
        <WhyILoveYou />

        {/* Section 7: Long Love Letter */}
        <LongLoveLetter />

        {/* Extra Interactive Games & Widgets */}
        <LoveGamesWidget />

        {/* Section 8: Surprise Finale (The Proposal Climax) */}
        <FinalSurprise onTriggerGlobalCelebration={triggerConfettiBurst} />
      </main>

      {/* Luxury Footer */}
      <footer className="relative z-20 border-t border-rose-500/20 py-12 px-4 text-center bg-black/60 backdrop-blur-xl mt-20">
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="flex items-center justify-center space-x-2">
            <div className="w-10 h-0.5 bg-gradient-to-r from-transparent to-rose-500" />
            <Heart className="w-6 h-6 text-rose-500 fill-rose-500 animate-heartbeat" />
            <div className="w-10 h-0.5 bg-gradient-to-l from-transparent to-rose-500" />
          </div>

          <h3 className="font-serif text-2xl font-bold text-white">
            Pour mon ange <span className="gold-gradient-text">Samira</span> ❤️
          </h3>

          <p className="text-sm text-rose-200/80 font-sans max-w-md mx-auto">
            Créé avec tout l'amour du monde par <span className="text-amber-300 font-semibold">Samuel (Bébé)</span> pour la personne qui ensoleille son quotidien.
          </p>

          <div className="text-xs text-rose-300/60 font-mono">
            © 2024 - {new Date().getFullYear()} — Notre Histoire Continues...
          </div>

          {/* Back To Top Button */}
          <div className="pt-4">
            <button
              onClick={() => {
                romanticAudio.playChime();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-full bg-rose-950/60 hover:bg-rose-900/80 border border-rose-500/30 text-rose-200 text-xs font-semibold transition-all hover:scale-105 cursor-pointer"
            >
              <span>Remonter tout en haut</span>
              <ChevronUp className="w-4 h-4 text-amber-300" />
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
