import React, { useState } from 'react';
import { Sparkles, Video, Heart, Film, Maximize2, X } from 'lucide-react';
import { romanticAudio } from '../utils/audio';

interface VideoItem {
  id: string;
  title: string;
  badge: string;
  videoCode: string;
  description: string;
}

export const VideoGallery: React.FC = () => {
  const [activeModalVideo, setActiveModalVideo] = useState<VideoItem | null>(null);

  const videos: VideoItem[] = [
    {
      id: "1",
      title: "Mon ange",
      badge: "Inestimable ❤️",
      videoCode: "jd3l_iKqlQE",
      description: "Ton sourire lumineux qui illumine chacun de mes moments.",
    },
    {
      id: "2",
      title: "Ma femme🌹",
      badge: "Amour Infini",
      videoCode: "Vep1juSd8nw",
      description: "Pour la femme de ma vie, plus belle que toutes les roses du monde.",
    },
    {
      id: "3",
      title: "Mon cœur t'appartient 💕",
      badge: "Pour Toujours",
      videoCode: "m8PWXwlVBhA",
      description: "Chaque battement de mon cœur prononce doucement ton prénom.",
    },
    {
      id: "4",
      title: "Des souvenirs gravés à jamais ✨",
      badge: "Mémoire d'Or",
      videoCode: "tiRIu6Ro3O8",
      description: "Ces précieux instants avec toi que je chérirai toute ma vie.",
    },
    {
      id: "5",
      title: "À tes côtés, je suis heureux 💖",
      badge: "Pur Bonheur",
      videoCode: "IOyE96ABYrM",
      description: "Trouver le vrai bonheur simplement dans la chaleur de ton étreinte.",
    },
    {
      id: "6",
      title: "Notre histoire ne fait que commencer 💍",
      badge: "Éternité",
      videoCode: "qb0eEWCsL7Y",
      description: "Le début de notre magnifique aventure vers notre futur à deux.",
    },
  ];

  const handleOpenVideo = (video: VideoItem) => {
    romanticAudio.playChime();
    setActiveModalVideo(video);
  };

  return (
    <section id="souvenirs" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10">
      {/* Header */}
      <div className="text-center mb-16">
        <span className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-semibold uppercase tracking-widest">
          <Film className="w-3.5 h-3.5 text-rose-400" />
          <span>Cinéma de notre amour</span>
        </span>
        <h2 className="mt-3 font-serif text-3xl sm:text-5xl font-bold text-white tracking-wide">
          Nos Souvenirs En Vidéo <span className="text-amber-300">✨</span>
        </h2>
        <p className="mt-3 text-rose-200/80 font-garamond text-xl italic max-w-2xl mx-auto">
          Regarde nos précieux moments capturés en vidéo, directement intégrés rien que pour toi.
        </p>
      </div>

      {/* Grid of 6 YouTube Shorts Video Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {videos.map((video, index) => (
          <div
            key={video.id}
            className="group relative glass-panel rounded-3xl overflow-hidden border border-rose-500/25 shadow-[0_15px_35px_rgba(0,0,0,0.5)] hover:border-amber-400/60 hover:shadow-[0_20px_50px_rgba(225,29,72,0.3)] transition-all duration-500 transform hover:-translate-y-2 flex flex-col justify-between"
          >
            {/* Top Badge Overlay */}
            <div className="p-4 flex items-center justify-between border-b border-rose-500/15 bg-rose-950/40">
              <span className="inline-flex items-center space-x-1 px-3 py-1 rounded-full text-xs font-semibold bg-rose-500/20 border border-rose-500/40 text-amber-300">
                <Sparkles className="w-3 h-3" />
                <span>{video.badge}</span>
              </span>
              <span className="text-xs font-mono text-rose-300/70">
                #0{index + 1}
              </span>
            </div>

            {/* Embedded Responsive Shorts Container */}
            <div className="relative aspect-[9/16] max-h-[480px] bg-black/60 w-full overflow-hidden group">
              <iframe
                src={`https://www.youtube.com/embed/${video.videoCode}?autoplay=0&rel=0`}
                title={video.title}
                className="w-full h-full border-0 rounded-b-xl"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />

              {/* Fullscreen Expansion overlay button */}
              <button
                onClick={() => handleOpenVideo(video)}
                className="absolute top-3 right-3 p-2 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-white hover:bg-rose-600 transition-colors cursor-pointer"
                title="Agrandir la vidéo"
              >
                <Maximize2 className="w-4 h-4" />
              </button>
            </div>

            {/* Bottom Details Footer */}
            <div className="p-5 bg-gradient-to-t from-slate-950 to-rose-950/50">
              <div className="flex items-center space-x-2">
                <Heart className="w-4 h-4 text-rose-500 fill-rose-500 shrink-0" />
                <h3 className="font-serif text-lg font-bold text-white group-hover:text-amber-200 transition-colors">
                  {video.title}
                </h3>
              </div>
              <p className="mt-1 text-xs text-rose-200/70 font-sans leading-relaxed">
                {video.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Modal Video Player for enlarged view */}
      {activeModalVideo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl animate-fadeIn">
          <div className="relative w-full max-w-sm sm:max-w-md bg-slate-950 rounded-3xl border-2 border-amber-400/50 p-4 shadow-[0_0_60px_rgba(212,175,55,0.4)]">
            <div className="flex items-center justify-between pb-3 border-b border-rose-500/20 mb-3">
              <h3 className="font-serif text-lg font-bold gold-gradient-text flex items-center space-x-2">
                <Video className="w-4 h-4 text-amber-300" />
                <span>{activeModalVideo.title}</span>
              </h3>
              <button
                onClick={() => setActiveModalVideo(null)}
                className="p-1.5 rounded-full bg-rose-900/40 hover:bg-rose-800 text-rose-200 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="aspect-[9/16] w-full bg-black rounded-2xl overflow-hidden">
              <iframe
                src={`https://www.youtube.com/embed/${activeModalVideo.videoCode}?autoplay=1&rel=0`}
                title={activeModalVideo.title}
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
