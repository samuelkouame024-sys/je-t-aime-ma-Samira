import React, { useState } from 'react';
import { Heart, Sparkles, Star, Smile, Eye, Shield, Sun, Gift } from 'lucide-react';
import { romanticAudio } from '../utils/audio';

interface ReasonCard {
  id: number;
  title: string;
  shortDesc: string;
  expandedNote: string;
  icon: any;
  gradient: string;
}

export const WhyILoveYou: React.FC = () => {
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const reasons: ReasonCard[] = [
    {
      id: 1,
      title: "Ton sourire",
      shortDesc: "Un rayon de soleil pur qui ilumines immédiatement mes journées.",
      expandedNote: "Chaque fois que tu souris, le monde s'arrête un instant. C'est mon médicament préféré contre la tristesse, le plus beau paysage que je puisse admirer.",
      icon: Sun,
      gradient: "from-amber-500/20 to-rose-500/20",
    },
    {
      id: 2,
      title: "Ton regard",
      shortDesc: "Où je me perds avec bonheur et où je trouve toute ma vérité.",
      expandedNote: "Tes yeux expriment une tendresse infinie. Quand tu me regardes, je me sens écouté, compris et aimé plus que n'importe qui sur Terre.",
      icon: Eye,
      gradient: "from-rose-500/20 to-purple-500/20",
    },
    {
      id: 3,
      title: "Ta douceur",
      shortDesc: "Qui m'apaise, me réconforte et rend chaque instant paisible.",
      expandedNote: "Ta gentillesse naturelle et tes mots doux apportent une sérénité inégalée à mon cœur. À tes côtés, je suis en sécurité.",
      icon: Smile,
      gradient: "from-pink-500/20 to-rose-500/20",
    },
    {
      id: 4,
      title: "Ton cœur",
      shortDesc: "Si pur, si généreux et précieux que je le chérirai toujours.",
      expandedNote: "Tu as la plus belle âme que je connaisse. Ta bonté envers les autres et ta capacité à donner sans compter m'impressionnent chaque jour.",
      icon: Shield,
      gradient: "from-amber-400/20 to-pink-500/20",
    },
    {
      id: 5,
      title: "Ta façon de me rendre heureux",
      shortDesc: "Sans même t'en rendre compte, simplement en étant près de moi.",
      expandedNote: "Un simple message de toi, un rire partagé, un câlin... Tout ce que tu fais illumine mon existence et me donne envie de devenir un homme meilleur.",
      icon: Gift,
      gradient: "from-rose-600/20 to-amber-500/20",
    },
    {
      id: 6,
      title: "Parce que tu es toi",
      shortDesc: "Simplement unique, magnifique, drôle et parfaite à mes yeux.",
      expandedNote: "Avec tes qualités, tes petites manies mignonnes et tout ce qui te compose. Tu es ma princesse, mon ange, ma seule et unique Samira.",
      icon: Star,
      gradient: "from-purple-500/20 to-rose-600/20",
    },
  ];

  const handleCardClick = (id: number) => {
    romanticAudio.playChime();
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section id="pourquoi" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10">
      {/* Header */}
      <div className="text-center mb-16">
        <span className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-semibold uppercase tracking-widest">
          <Heart className="w-3.5 h-3.5 text-rose-400 fill-rose-400" />
          <span>Mille Et Une Raisons</span>
        </span>
        <h2 className="mt-3 font-serif text-3xl sm:text-5xl font-bold text-white tracking-wide">
          Pourquoi Je T'Aime <span className="text-rose-500">❤️</span>
        </h2>
        <p className="mt-3 text-rose-200/80 font-garamond text-xl italic max-w-2xl mx-auto">
          Clique sur les cartes pour découvrir mes secrets d'amour pour toi...
        </p>
      </div>

      {/* Grid of Reasons */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {reasons.map((reason) => {
          const Icon = reason.icon;
          const isExpanded = expandedId === reason.id;

          return (
            <div
              key={reason.id}
              onClick={() => handleCardClick(reason.id)}
              className={`group relative rounded-3xl p-8 border transition-all duration-500 cursor-pointer overflow-hidden flex flex-col justify-between ${
                isExpanded
                  ? 'bg-gradient-to-br from-rose-950 via-rose-900/80 to-slate-900 border-amber-400 shadow-[0_0_40px_rgba(212,175,55,0.4)] scale-105'
                  : 'glass-panel border-rose-500/20 hover:border-rose-400/60 hover:bg-rose-950/30 hover:-translate-y-2'
              }`}
            >
              {/* Top Accent Icon & Heart Badge */}
              <div className="flex items-center justify-between mb-6">
                <div className={`p-4 rounded-2xl bg-gradient-to-br ${reason.gradient} border border-rose-500/30 text-rose-300 group-hover:scale-110 transition-transform`}>
                  <Icon className="w-7 h-7 text-amber-300" />
                </div>
                <div className="flex items-center space-x-1 px-3 py-1 rounded-full bg-rose-500/20 border border-rose-500/30 text-rose-300 text-xs font-bold">
                  <Heart className="w-3.5 h-3.5 fill-rose-500 text-rose-500" />
                  <span>N° 0{reason.id}</span>
                </div>
              </div>

              {/* Title & Desc */}
              <div className="space-y-3">
                <h3 className="font-serif text-2xl font-bold text-white group-hover:text-amber-200 transition-colors">
                  ❤️ {reason.title}
                </h3>
                <p className="text-sm text-rose-100/90 leading-relaxed font-sans">
                  {reason.shortDesc}
                </p>

                {/* Expanded Note */}
                {isExpanded && (
                  <div className="mt-4 pt-4 border-t border-amber-400/30 font-garamond italic text-amber-200 text-base leading-relaxed animate-fadeIn bg-rose-950/40 p-4 rounded-xl">
                    "{reason.expandedNote}"
                  </div>
                )}
              </div>

              {/* Bottom Interactive Trigger Hint */}
              <div className="mt-6 pt-4 border-t border-rose-500/15 flex items-center justify-between text-xs text-amber-300/80 font-medium">
                <span className="flex items-center space-x-1">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-spin-slow" />
                  <span>{isExpanded ? "Clique pour refermer" : "Clique pour lire la suite"}</span>
                </span>
                <Heart className={`w-4 h-4 text-rose-500 ${isExpanded ? 'fill-rose-500 scale-125' : ''} transition-transform`} />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
