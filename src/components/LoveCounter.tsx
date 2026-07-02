import React, { useState, useEffect } from 'react';
import { Clock, Heart, Calendar, Zap, Smile } from 'lucide-react';
import { romanticAudio } from '../utils/audio';

export const LoveCounter: React.FC = () => {
  // Default start date: Sept 1, 2024
  const [startDateStr, setStartDateStr] = useState('2024-09-01T00:00');
  const [timeDiff, setTimeDiff] = useState({
    years: 0,
    months: 0,
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    totalSeconds: 0,
  });

  useEffect(() => {
    const calculateTime = () => {
      const start = new Date(startDateStr).getTime();
      const now = new Date().getTime();
      const diffMs = Math.max(0, now - start);

      const totalSeconds = Math.floor(diffMs / 1000);
      const totalMinutes = Math.floor(totalSeconds / 60);
      const totalHours = Math.floor(totalMinutes / 60);
      const totalDays = Math.floor(totalHours / 24);

      // Approximate years and months
      const years = Math.floor(totalDays / 365);
      const remainingDaysAfterYears = totalDays % 365;
      const months = Math.floor(remainingDaysAfterYears / 30);
      const days = remainingDaysAfterYears % 30;

      const hours = totalHours % 24;
      const minutes = totalMinutes % 60;
      const seconds = totalSeconds % 60;

      setTimeDiff({
        years,
        months,
        days,
        hours,
        minutes,
        seconds,
        totalSeconds,
      });
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);
    return () => clearInterval(interval);
  }, [startDateStr]);

  // Derived fun stats
  const estimatedHeartbeats = Math.floor(timeDiff.totalSeconds * 1.25); // ~75 bpm average
  const totalHoursHappy = Math.floor(timeDiff.totalSeconds / 3600);

  return (
    <section id="compteur" className="py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto relative z-10">
      <div className="text-center mb-14">
        <span className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-semibold uppercase tracking-widest">
          <Clock className="w-3.5 h-3.5 text-rose-400" />
          <span>Chaque Seconde Compte</span>
        </span>
        <h2 className="mt-3 font-serif text-3xl sm:text-5xl font-bold text-white tracking-wide">
          Compteur D'Amour <span className="text-rose-500">⏳❤️</span>
        </h2>
        <p className="mt-3 text-rose-200/80 font-garamond text-xl italic max-w-xl mx-auto">
          Voici exactement depuis combien de temps mon cœur bat uniquement pour toi.
        </p>
      </div>

      {/* Main Counter Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6 mb-12">
        {[
          { label: 'Années', value: timeDiff.years, color: 'from-amber-400 to-amber-600' },
          { label: 'Mois', value: timeDiff.months, color: 'from-rose-400 to-rose-600' },
          { label: 'Jours', value: timeDiff.days, color: 'from-pink-400 to-pink-600' },
          { label: 'Heures', value: timeDiff.hours, color: 'from-purple-400 to-purple-600' },
          { label: 'Minutes', value: timeDiff.minutes, color: 'from-amber-300 to-rose-500' },
          { label: 'Secondes', value: timeDiff.seconds, color: 'from-rose-500 to-red-600', pulse: true },
        ].map((item, idx) => (
          <div
            key={idx}
            className="glass-panel rounded-3xl p-5 border border-rose-500/30 text-center relative overflow-hidden group shadow-lg hover:border-amber-400/50 transition-all duration-300"
          >
            <div className="text-3xl sm:text-4xl font-extrabold font-serif gold-gradient-text tracking-tight my-2">
              <span className={item.pulse ? 'animate-pulse text-rose-400' : ''}>
                {String(item.value).padStart(2, '0')}
              </span>
            </div>
            <div className="text-xs font-semibold uppercase tracking-widest text-rose-200/80">
              {item.label}
            </div>
          </div>
        ))}
      </div>

      {/* Live Romantic Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
        <div className="glass-card-rose rounded-3xl p-6 border border-rose-500/30 flex items-center space-x-4">
          <div className="p-3.5 rounded-2xl bg-rose-500/20 text-rose-300">
            <Heart className="w-7 h-7 fill-rose-500 animate-heartbeat text-rose-500" />
          </div>
          <div>
            <div className="font-serif text-2xl font-bold text-white font-mono">
              {estimatedHeartbeats.toLocaleString('fr-FR')}
            </div>
            <div className="text-xs text-rose-200/80">Battements de cœur partagés</div>
          </div>
        </div>

        <div className="glass-card-gold rounded-3xl p-6 border border-amber-500/30 flex items-center space-x-4">
          <div className="p-3.5 rounded-2xl bg-amber-500/20 text-amber-300">
            <Smile className="w-7 h-7 text-amber-300" />
          </div>
          <div>
            <div className="font-serif text-2xl font-bold text-white font-mono">
              {totalHoursHappy.toLocaleString('fr-FR')} h
            </div>
            <div className="text-xs text-amber-200/80">Heures de pur bonheur</div>
          </div>
        </div>

        <div className="glass-panel rounded-3xl p-6 border border-purple-500/30 flex items-center space-x-4">
          <div className="p-3.5 rounded-2xl bg-purple-500/20 text-purple-300">
            <Zap className="w-7 h-7 text-purple-300" />
          </div>
          <div>
            <div className="font-serif text-2xl font-bold gold-gradient-text font-mono">
              ∞ Infini
            </div>
            <div className="text-xs text-purple-200/80">Niveau d'amour quotidien</div>
          </div>
        </div>
      </div>

      {/* Option to customize exact starting date/time */}
      <div className="flex justify-center">
        <div className="inline-flex items-center space-x-3 glass-panel px-5 py-2.5 rounded-full border border-rose-500/20 text-xs text-rose-200">
          <Calendar className="w-4 h-4 text-amber-300" />
          <span>Ajuster la date de notre rencontre :</span>
          <input
            type="datetime-local"
            value={startDateStr}
            onChange={(e) => {
              setStartDateStr(e.target.value);
              romanticAudio.playChime();
            }}
            className="bg-black/40 border border-rose-500/30 text-amber-200 text-xs rounded-lg px-2 py-1 focus:outline-none focus:border-amber-400 cursor-pointer"
          />
        </div>
      </div>
    </section>
  );
};
