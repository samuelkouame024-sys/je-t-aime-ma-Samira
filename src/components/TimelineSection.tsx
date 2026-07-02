import React, { useState } from 'react';
import { Heart, MessageSquare, Calendar, Sparkles, Flame, Star } from 'lucide-react';
import { romanticAudio } from '../utils/audio';

interface TimelineEvent {
  id: number;
  icon: any;
  title: string;
  subtitle: string;
  date: string;
  description: string;
  quote: string;
  badge: string;
  color: string;
}

export const TimelineSection: React.FC = () => {
  const [activeEvent, setActiveEvent] = useState<number | null>(null);

  const events: TimelineEvent[] = [
    {
      id: 1,
      icon: MessageSquare,
      title: "Notre rencontre sur Snapchat 📱",
      subtitle: "L'étincelle initiale",
      date: "Septembre 2024",
      description: "Un simple message sur Snapchat qui a changé le cours de notre existence. En quelques répliques, une connexion inexplicable, douce et magnétique s'est créée entre nous.",
      quote: "Le premier 'salut' qui a illuminé mon monde pour toujours.",
      badge: "Le Début du Rêve",
      color: "from-amber-500 to-rose-500",
    },
    {
      id: 2,
      icon: Flame,
      title: "Deux années d'amour ❤️",
      subtitle: "Complicité & Bonheur Intense",
      date: "Au fil du temps",
      description: "Deux années de sourires partagés, de secrets chuchotés, d'appels tardifs et d'une complicité grandissante. Chaque jour à tes côtés renforce l'évidence de notre amour.",
      quote: "Chaque seconde avec toi vaut plus que l'éternité sans toi.",
      badge: "L'Amour Grandissant",
      color: "from-rose-600 to-pink-500",
    },
    {
      id: 3,
      icon: Heart,
      title: "Notre premier baiser 💋",
      subtitle: "Un instant suspendu dans le temps",
      date: "Moment Inoubliable",
      description: "Le monde entier s'est effacé le temps d'un regard et d'une caresse. Un baiser doux, passionné et magique qui a scellé nos cœurs l'un à l'autre.",
      quote: "Mes lèvres ont enfin trouvé leur seule véritable demeure.",
      badge: "Émotion Pure",
      color: "from-pink-500 to-purple-600",
    },
    {
      id: 4,
      icon: Star,
      title: "Notre histoire continue... ✨",
      subtitle: "Un avenir étincelant à deux",
      date: "Pour l'éternité",
      description: "Ce que nous avons construit est précieux et infini. Notre histoire continue d'écrire les plus beaux chapitres de nos vies, jour après jour, main dans la main.",
      quote: "Le meilleur reste encore à venir, mon ange.",
      badge: "Pour Toujours",
      color: "from-amber-400 to-rose-600",
    },
  ];

  const handleEventClick = (id: number) => {
    romanticAudio.playChime();
    setActiveEvent(activeEvent === id ? null : id);
  };

  return (
    <section id="histoire" className="py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto relative z-10">
      <div className="text-center mb-16">
        <span className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold uppercase tracking-widest">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          <span>Voyage dans le temps</span>
        </span>
        <h2 className="mt-3 font-serif text-3xl sm:text-5xl font-bold text-white tracking-wide">
          Notre Histoire D'Amour <span className="text-rose-500">✨</span>
        </h2>
        <p className="mt-3 text-rose-200/80 font-garamond text-xl italic max-w-xl mx-auto">
          Chaque grande histoire commence par une simple étincelle... Voici les étapes de la nôtre.
        </p>
      </div>

      {/* Timeline Layout */}
      <div className="relative">
        {/* Central Vertical Glowing Line */}
        <div className="absolute left-1/2 transform -translate-x-1/2 top-4 bottom-4 w-1 bg-gradient-to-b from-amber-400 via-rose-500 to-purple-600 rounded-full shadow-[0_0_15px_rgba(244,63,94,0.6)] hidden md:block" />

        <div className="space-y-12">
          {events.map((event, index) => {
            const Icon = event.icon;
            const isEven = index % 2 === 0;
            const isSelected = activeEvent === event.id;

            return (
              <div
                key={event.id}
                className={`flex flex-col md:flex-row items-center justify-between ${
                  isEven ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Content Card */}
                <div className="w-full md:w-[45%] mb-6 md:mb-0">
                  <div
                    onClick={() => handleEventClick(event.id)}
                    className={`glass-panel rounded-3xl p-6 sm:p-8 border transition-all duration-500 cursor-pointer hover:scale-[1.02] ${
                      isSelected
                        ? 'border-rose-400 bg-rose-950/60 shadow-[0_0_35px_rgba(225,29,72,0.4)]'
                        : 'border-rose-500/20 hover:border-rose-500/50 hover:bg-rose-950/30'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className="px-3 py-1 rounded-full text-xs font-semibold bg-rose-500/20 border border-rose-500/40 text-rose-300">
                        {event.badge}
                      </span>
                      <div className="flex items-center space-x-1 text-xs text-amber-300 font-mono">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{event.date}</span>
                      </div>
                    </div>

                    <h3 className="font-serif text-2xl font-bold text-white group-hover:text-amber-200 transition-colors">
                      {event.title}
                    </h3>
                    <p className="text-xs text-rose-300/80 font-medium uppercase tracking-wider mb-4">
                      {event.subtitle}
                    </p>

                    <p className="text-rose-100/90 text-sm sm:text-base leading-relaxed font-sans">
                      {event.description}
                    </p>

                    <div className="mt-4 pt-4 border-t border-rose-500/20 font-garamond italic text-amber-200/90 text-sm">
                      "{event.quote}"
                    </div>
                  </div>
                </div>

                {/* Center Node Marker */}
                <div className="relative flex items-center justify-center my-4 md:my-0 z-20">
                  <button
                    onClick={() => handleEventClick(event.id)}
                    className={`w-14 h-14 rounded-full bg-gradient-to-tr ${event.color} p-0.5 shadow-[0_0_25px_rgba(225,29,72,0.6)] cursor-pointer transform hover:scale-110 transition-transform`}
                  >
                    <div className="w-full h-full bg-slate-950 rounded-full flex items-center justify-center text-white">
                      <Icon className="w-6 h-6 text-amber-300 animate-pulse" />
                    </div>
                  </button>
                </div>

                {/* Empty Spacer on other side for desktop layout */}
                <div className="hidden md:block w-full md:w-[45%]" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
