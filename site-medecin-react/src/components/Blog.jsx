import React from 'react';

const Blog = () => {
  const articles = [
    {
      id: 1,
      title: "Comment booster son immunité en hiver ?",
      excerpt: "Découvrez les aliments et habitudes simples pour renforcer vos défenses naturelles contre les virus saisonniers.",
      date: "12 Octobre 2023",
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60"
    },
    {
      id: 2,
      title: "L'importance du dépistage précoce",
      excerpt: "Pourquoi consulter régulièrement même en l'absence de symptômes apparents peut sauver des vies.",
      date: "05 Novembre 2023",
      image: "https://images.unsplash.com/photo-1544367563-12123d8965cd?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60"
    },
    {
      id: 3,
      title: "Bien dormir pour mieux vivre",
      excerpt: "Les clés d'un sommeil réparateur et son impact direct sur votre santé mentale et physique.",
      date: "20 Novembre 2023",
      image: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60"
    }
  ];

  return (
    <section id="blog" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-medical-dark mb-4">Actualités Santé</h2>
          <div className="w-20 h-1 bg-medical mx-auto"></div>
          <p className="mt-4 text-xl text-gray-600 max-w-2xl mx-auto">
            Conseils et informations pour prendre soin de votre santé au quotidien
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article) => (
            <article 
              key={article.id}
              className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div 
                className="h-48 bg-cover bg-center"
                style={{ backgroundImage: `url(${article.image})` }}
              ></div>
              <div className="p-6">
                <span className="text-medical-light font-semibold text-sm">
                  {article.date}
                </span>
                <h3 className="text-xl font-bold text-gray-900 mt-2 mb-3 line-clamp-2">
                  {article.title}
                </h3>
                <p className="text-gray-600 mb-4 line-clamp-3">
                  {article.excerpt}
                </p>
                <a 
                  href="#" 
                  className="text-medical font-semibold hover:text-medical-dark inline-flex items-center group"
                >
                  Lire la suite
                  <svg 
                    className="ml-2 w-4 h-4 transform group-hover:translate-x-1 transition-transform" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;
