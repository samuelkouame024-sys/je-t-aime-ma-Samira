import React, { useState, useEffect } from 'react';
import { Heart, VolumeX, Sparkles, Music, BookOpen, Clock, Video, Award, Mail } from 'lucide-react';
import { romanticAudio } from '../utils/audio';

interface NavbarProps {
  onTriggerConfetti: () => void;
  activeSection: string;
}

export const Navbar: React.FC<NavbarProps> = ({ onTriggerConfetti, activeSection }) => {
  const [isMuted, setIsMuted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleSound = () => {
    const muted = romanticAudio.toggleMute();
    setIsMuted(muted);
    if (!muted) {
      romanticAudio.startAmbient();
      romanticAudio.playChime();
    }
  };

  const navLinks = [
    { id: 'lettre-intro', label: 'Lettre', icon: Mail },
    { id: 'histoire', label: 'Notre Histoire', icon: BookOpen },
    { id: 'souvenirs', label: 'Nos Souvenirs', icon: Video },
    { id: 'compteur', label: 'Compteur', icon: Clock },
    { id: 'pourquoi', label: 'Pourquoi toi', icon: Heart },
    { id: 'lettre-longue', label: 'Mots d\'Amour', icon: Sparkles },
    { id: 'surprise', label: 'Surprise', icon: Award },
  ];

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-black/60 backdrop-blur-xl border-b border-rose-500/20 py-3 shadow-[0_10px_30px_rgba(0,0,0,0.5)]'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand logo */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="group flex items-center space-x-2 text-left cursor-pointer focus:outline-none"
        >
          <div className="relative flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-tr from-rose-600 via-pink-500 to-amber-300 p-0.5 shadow-lg group-hover:scale-105 transition-transform">
            <div className="w-full h-full bg-slate-950 rounded-full flex items-center justify-center">
              <Heart className="w-5 h-5 text-rose-500 fill-rose-500 animate-heartbeat" />
            </div>
          </div>
          <div className="flex flex-col">
            <span className="font-serif text-lg font-bold tracking-wide text-white group-hover:text-rose-300 transition-colors">
              Pour mon ange <span className="text-rose-500">❤️</span>
            </span>
            <span className="text-[10px] uppercase tracking-widest text-amber-300/80 font-medium">
              Samira & Samuel
            </span>
          </div>
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-1 glass-panel px-4 py-1.5 rounded-full border border-rose-500/20">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = activeSection === link.id;
            return (
              <button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-300 cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-r from-rose-600 to-pink-600 text-white shadow-md shadow-rose-900/40 scale-105'
                    : 'text-rose-100/80 hover:text-white hover:bg-rose-500/10'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-rose-400'}`} />
                <span>{link.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right Action Controls */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          {/* Confetti button */}
          <button
            onClick={() => {
              romanticAudio.playChime();
              onTriggerConfetti();
            }}
            title="Envoyer de l'amour"
            className="flex items-center space-x-1.5 px-3 py-2 rounded-full bg-gradient-to-r from-amber-500/20 to-rose-500/20 hover:from-amber-500/30 hover:to-rose-500/30 border border-amber-400/30 text-amber-200 text-xs font-medium transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-amber-300 animate-spin-slow" />
            <span className="hidden sm:inline">Pluie de cœurs</span>
          </button>

          {/* Audio toggle button */}
          <button
            onClick={toggleSound}
            title={isMuted ? 'Activer la musique romantique' : 'Couper le son'}
            className={`p-2.5 rounded-full transition-all duration-300 border cursor-pointer ${
              !isMuted
                ? 'bg-rose-600/30 border-rose-400 text-rose-300 shadow-[0_0_15px_rgba(244,63,94,0.4)] animate-pulse'
                : 'bg-black/40 border-white/10 text-slate-400 hover:text-white'
            }`}
          >
            {!isMuted ? (
              <div className="relative flex items-center justify-center">
                <Music className="w-4 h-4 text-pink-300" />
              </div>
            ) : (
              <VolumeX className="w-4 h-4" />
            )}
          </button>

          {/* Mobile hamburger button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2.5 rounded-full bg-rose-950/40 border border-rose-500/30 text-rose-200 focus:outline-none"
            aria-label="Toggle Navigation"
          >
            <div className="w-5 h-4 flex flex-col justify-between">
              <span className={`h-0.5 bg-rose-300 transition-all ${mobileMenuOpen ? 'rotate-45 translate-y-1.5' : ''}`} />
              <span className={`h-0.5 bg-rose-300 transition-all ${mobileMenuOpen ? 'opacity-0' : ''}`} />
              <span className={`h-0.5 bg-rose-300 transition-all ${mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden mt-2 px-4 py-4 mx-4 rounded-2xl glass-panel border border-rose-500/30 flex flex-col space-y-2 animate-fadeIn">
          {navLinks.map((link) => {
            const Icon = link.icon;
            return (
              <button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className="flex items-center space-x-3 px-4 py-2.5 rounded-xl text-sm font-medium text-rose-100 hover:bg-rose-500/20 transition-colors text-left"
              >
                <Icon className="w-4 h-4 text-rose-400" />
                <span>{link.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
};
