import React, { useState, useEffect } from 'react';
import { Heart, Sparkles, ChevronDown } from 'lucide-react';
import { RoseDrawingSVG } from './RoseDrawingSVG';
import { romanticAudio } from '../utils/audio';

interface HeroSectionProps {
  onEnter: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onEnter }) => {
  const line1Text = "Pour mon ange...";
  const line2Text = "Samira ❤️";
  const line3Text = "Parmi des milliards de personnes, mon cœur n'a choisi qu'une seule... Toi.";

  const [displayedLine1, setDisplayedLine1] = useState('');
  const [displayedLine2, setDisplayedLine2] = useState('');
  const [displayedLine3, setDisplayedLine3] = useState('');
  const [showRose, setShowRose] = useState(false);
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    // Stage 1: Reveal Rose
    const timerRose = setTimeout(() => {
      setShowRose(true);
      romanticAudio.playHeartbeat();
    }, 600);

    // Stage 2: Type Line 1 ("Pour mon ange...")
    let l1Index = 0;
    const timerLine1 = setTimeout(() => {
      const interval1 = setInterval(() => {
        if (l1Index <= line1Text.length) {
          setDisplayedLine1(line1Text.slice(0, l1Index));
          l1Index++;
        } else {
          clearInterval(interval1);
          
          // Stage 3: Type Line 2 ("Samira ❤️")
          let l2Index = 0;
          setTimeout(() => {
            const interval2 = setInterval(() => {
              if (l2Index <= line2Text.length) {
                setDisplayedLine2(line2Text.slice(0, l2Index));
                l2Index++;
              } else {
                clearInterval(interval2);

                // Stage 4: Type Line 3 ("Parmi des milliards...")
                let l3Index = 0;
                setTimeout(() => {
                  const interval3 = setInterval(() => {
                    if (l3Index <= line3Text.length) {
                      setDisplayedLine3(line3Text.slice(0, l3Index));
                      l3Index++;
                    } else {
                      clearInterval(interval3);
                      setShowButton(true);
                      romanticAudio.playChime();
                    }
                  }, 40);
                }, 400);
              }
            }, 90);
          }, 300);
        }
      }, 70);
    }, 1800);

    return () => {
      clearTimeout(timerRose);
      clearTimeout(timerLine1);
    };
  }, []);

  const handleEnterClick = () => {
    romanticAudio.startAmbient();
    romanticAudio.playChime();
    onEnter();
  };

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 overflow-hidden text-center py-20">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] sm:w-[600px] h-[320px] sm:h-[600px] rounded-full bg-gradient-to-tr from-rose-900/30 via-pink-700/20 to-amber-500/10 blur-[100px] pointer-events-none" />

      {/* Pulsing Central Heart Icon */}
      <div className="mb-6 inline-flex items-center justify-center p-3 rounded-full bg-rose-500/10 border border-rose-500/30 backdrop-blur-md shadow-[0_0_30px_rgba(244,63,94,0.3)] animate-pulse">
        <Heart className="w-8 h-8 text-rose-500 fill-rose-500 animate-heartbeat" />
      </div>

      {/* Animated Rose SVG */}
      <div className={`transition-all duration-1000 transform ${showRose ? 'opacity-100 scale-100' : 'opacity-0 scale-75'}`}>
        <RoseDrawingSVG size={180} />
      </div>

      {/* Letter-by-letter reveal container */}
      <div className="mt-8 max-w-3xl mx-auto space-y-4">
        {/* Line 1 */}
        <h2 className="font-cursive text-3xl sm:text-5xl text-rose-200/90 tracking-wide min-h-[48px] flex items-center justify-center">
          {displayedLine1}
          {displayedLine1.length < line1Text.length && (
            <span className="inline-block w-1 h-8 bg-rose-400 ml-1 animate-pulse" />
          )}
        </h2>

        {/* Line 2 (Samira ❤️) */}
        <h1 className="font-serif text-5xl sm:text-7xl lg:text-8xl font-extrabold tracking-tight min-h-[80px] flex items-center justify-center">
          <span className="gold-gradient-text drop-shadow-[0_0_35px_rgba(212,175,55,0.5)]">
            {displayedLine2}
          </span>
        </h1>

        {/* Line 3 (Parmi des milliards...) */}
        <p className="font-garamond italic text-xl sm:text-2xl lg:text-3xl text-rose-100/90 font-light max-w-2xl mx-auto leading-relaxed min-h-[90px] pt-2">
          {displayedLine3}
        </p>
      </div>

      {/* Entrance CTA Button */}
      <div
        className={`mt-10 transition-all duration-1000 transform ${
          showButton ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-8 scale-95 pointer-events-none'
        }`}
      >
        <button
          onClick={handleEnterClick}
          className="group relative inline-flex items-center space-x-3 px-8 py-4 rounded-full bg-gradient-to-r from-rose-600 via-pink-600 to-amber-500 text-white font-semibold text-lg shadow-[0_0_30px_rgba(225,29,72,0.5)] hover:shadow-[0_0_50px_rgba(225,29,72,0.8)] transition-all duration-500 hover:scale-105 active:scale-95 cursor-pointer overflow-hidden"
        >
          {/* Shimmer effect overlay */}
          <span className="absolute inset-0 bg-white/20 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
          
          <Sparkles className="w-5 h-5 text-amber-200 animate-spin-slow" />
          <span>Entrer dans notre histoire</span>
          <Heart className="w-5 h-5 text-white fill-white group-hover:scale-125 transition-transform" />
        </button>

        <div className="mt-6 flex justify-center animate-bounce">
          <ChevronDown className="w-6 h-6 text-rose-300/60" />
        </div>
      </div>
    </section>
  );
};
