import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    reason: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Merci ! Votre demande de rendez-vous a été envoyée. Nous vous confirmerons l\'horaire par téléphone.');
    setFormData({ name: '', email: '', phone: '', reason: '', message: '' });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-medical-dark mb-4">Contact & Rendez-vous</h2>
          <div className="w-20 h-1 bg-medical mx-auto"></div>
          <p className="mt-4 text-xl text-gray-600 max-w-2xl mx-auto">
            Prenez rendez-vous en ligne ou contactez-nous directement
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Informations */}
          <div className="bg-gray-50 rounded-2xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-medical-dark mb-6">Cabinet du Dr. Martin</h3>
            <p className="text-gray-600 mb-8 leading-relaxed">
              Nous vous accueillons du lundi au vendredi sur rendez-vous. 
              Urgences uniquement le matin avant 10h.
            </p>

            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <MapPin className="h-6 w-6 text-medical mt-1" />
                <div>
                  <h4 className="font-semibold text-gray-900">Adresse</h4>
                  <p className="text-gray-600">12 Avenue de la République, 75011 Paris</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <Phone className="h-6 w-6 text-medical mt-1" />
                <div>
                  <h4 className="font-semibold text-gray-900">Téléphone</h4>
                  <p className="text-gray-600">01 23 45 67 89</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <Mail className="h-6 w-6 text-medical mt-1" />
                <div>
                  <h4 className="font-semibold text-gray-900">Email</h4>
                  <p className="text-gray-600">contact@dr-martin.fr</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <Clock className="h-6 w-6 text-medical mt-1" />
                <div>
                  <h4 className="font-semibold text-gray-900">Horaires</h4>
                  <p className="text-gray-600">Lun-Ven: 09:00 - 19:00</p>
                  <p className="text-gray-600 text-sm">Sam-Dim: Fermé</p>
                </div>
              </div>
            </div>
          </div>

          {/* Formulaire */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Nom complet</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-medical focus:border-transparent transition-all"
                  placeholder="Votre nom"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-medical focus:border-transparent transition-all"
                  placeholder="votre@email.com"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Téléphone</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-medical focus:border-transparent transition-all"
                  placeholder="06 12 34 56 78"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Motif</label>
                <select
                  name="reason"
                  value={formData.reason}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-medical focus:border-transparent transition-all"
                >
                  <option value="">Sélectionnez un motif</option>
                  <option value="general">Consultation Générale</option>
                  <option value="urgence">Urgence</option>
                  <option value="vaccin">Vaccination</option>
                  <option value="pediatrie">Pédiatrie</option>
                  <option value="suivi">Suivi régulier</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows="4"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-medical focus:border-transparent transition-all"
                placeholder="Précisez vos disponibilités ou votre demande..."
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-medical text-white py-4 rounded-lg font-semibold text-lg hover:bg-medical-dark transition-all duration-300 transform hover:-translate-y-1 shadow-lg hover:shadow-xl flex items-center justify-center space-x-2"
            >
              <Send className="h-5 w-5" />
              <span>Envoyer la demande</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
