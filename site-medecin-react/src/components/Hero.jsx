import React from 'react';

const Hero = () => {
  return (
    <section 
      id="accueil" 
      className="relative h-screen flex items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage: "linear-gradient(rgba(3, 4, 94, 0.7), rgba(0, 119, 182, 0.6)), url('https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80')"
      }}
    >
      <div className="text-center px-4 max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight animate-fade-in-down">
          Votre santé, notre priorité
        </h1>
        <p className="text-xl md:text-2xl text-gray-100 mb-10 max-w-2xl mx-auto leading-relaxed animate-fade-in-up">
          Médecine générale, prévention et suivi personnalisé au cœur de votre quartier. 
          Une approche humaine et moderne pour toute la famille.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up-delayed">
          <a 
            href="#contact" 
            className="bg-medical-light text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-medical-dark transition-all duration-300 transform hover:scale-105 shadow-xl"
          >
            Prendre rendez-vous
          </a>
          <a 
            href="#services" 
            className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-medical-dark transition-all duration-300 transform hover:scale-105"
          >
            Découvrir nos services
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
