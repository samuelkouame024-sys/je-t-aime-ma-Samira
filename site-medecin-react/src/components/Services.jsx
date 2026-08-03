import React from 'react';
import { Heartbeat, Baby, Syringe, UserCheck } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: <UserCheck className="h-12 w-12" />,
      title: 'Consultation Générale',
      description: 'Diagnostic et traitement des maladies courantes pour toute la famille avec une approche personnalisée.'
    },
    {
      icon: <Heartbeat className="h-12 w-12" />,
      title: 'Suivi Cardiaque',
      description: 'ECG, surveillance de la tension artérielle et prévention des risques cardiovasculaires.'
    },
    {
      icon: <Baby className="h-12 w-12" />,
      title: 'Pédiatrie',
      description: 'Suivi de croissance, vaccinations et conseils nutritionnels pour vos enfants.'
    },
    {
      icon: <Syringe className="h-12 w-12" />,
      title: 'Vaccination',
      description: 'Mise à jour complète de vos vaccins selon le calendrier officiel en vigueur.'
    }
  ];

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-medical-dark mb-4">Nos Services</h2>
          <div className="w-20 h-1 bg-medical mx-auto"></div>
          <p className="mt-4 text-xl text-gray-600 max-w-2xl mx-auto">
            Des soins complets et modernes pour toute la famille
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className="bg-gray-50 rounded-xl p-8 text-center hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
            >
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-medical-light/20 text-medical mb-6">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
              <p className="text-gray-600 leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
