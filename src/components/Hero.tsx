import React from 'react';
import { Plane, MapPin, Star } from 'lucide-react';

const Hero = () => {
  const whatsappReservaUrl = 'https://wa.me/5592984255315?text=Olá! Gostaria de reservar uma viagem com a Voe Amazon. Podem me ajudar com informações sobre voos e pacotes?';

  const scrollToAbout = () => {
    const element = document.getElementById('sobre');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://i.ibb.co/spKWNjhL/passeio-5.jpg"
          alt="Amazônia"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/70"></div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-20 left-10 animate-float">
        <Plane className="w-12 h-12 text-primary-400 opacity-60" />
      </div>
      <div className="absolute bottom-32 right-16 animate-float" style={{ animationDelay: '1s' }}>
        <MapPin className="w-10 h-10 text-primary-400 opacity-50" />
      </div>
      <div className="absolute top-1/3 right-20 animate-float" style={{ animationDelay: '2s' }}>
        <Star className="w-8 h-8 text-primary-400 opacity-40" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 max-w-5xl mx-auto mt-20">
        <div className="animate-fade-in">
          <h1 className="font-poppins font-bold text-5xl md:text-7xl lg:text-8xl mb-6 leading-tight">
            Voe <span className="text-primary-500">Amazon</span>
          </h1>
          <p className="font-poppins text-xl md:text-2xl mb-8 text-gray-200 max-w-3xl mx-auto leading-relaxed">
            Conectando você às maravilhas da Amazônia com segurança, conforto e experiências inesquecíveis
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <a
              href={whatsappReservaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary-600 hover:bg-primary-700 text-white font-poppins font-semibold px-8 py-4 rounded-full transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl"
            >
              Reserve sua viagem
            </a>
            <button
              onClick={scrollToAbout}
              className="border-2 border-white text-white hover:bg-white hover:text-gray-800 font-poppins font-semibold px-8 py-4 rounded-full transition-all duration-300 hover:scale-105"
            >
              Conheça nossa história
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
            <div className="text-center">
              <h3 className="font-poppins font-bold text-3xl md:text-4xl text-primary-500 mb-2">+3.200</h3>
              <p className="font-poppins text-gray-300">Passageiros Aéreos</p>
            </div>
            <div className="text-center">
              <h3 className="font-poppins font-bold text-3xl md:text-4xl text-primary-500 mb-2">10+</h3>
              <p className="font-poppins text-gray-300">Anos de Experiência</p>
            </div>
            <div className="text-center">
              <h3 className="font-poppins font-bold text-3xl md:text-4xl text-primary-500 mb-2">+300</h3>
              <p className="font-poppins text-gray-300">Experiências Amazônicas</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;