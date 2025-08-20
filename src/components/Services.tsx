import React from 'react';
import { 
  Plane, 
  MapPin, 
  Shield, 
  Fish, 
  Camera, 
  Users,
  Luggage,
  ArrowRight
} from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Plane,
      title: 'Passagens Aéreas',
      description: 'Nacionais e Internacionais'
    },
    {
      icon: Users,
      title: 'Fretamento Aéreo',
      description: 'Para Barcelos'
    },
    {
      icon: MapPin,
      title: 'Hotelaria e Transfer',
      description: 'Serviços completos'
    },
    {
      icon: Fish,
      title: 'Pacotes de Pesca',
      description: 'Esportiva na Amazônia'
    },
    {
      icon: Shield,
      title: 'Seguro Viagem',
      description: 'Proteção total'
    },
    {
      icon: Camera,
      title: 'Passeios Turísticos',
      description: 'Pela Amazônia'
    },
    {
      icon: Camera,
      title: 'Acompanhamento',
      description: 'Embarque/Desembarque'
    },
    {
      icon: Luggage,
      title: 'Guarda-Volumes',
      description: 'Serviços seguros'
    }
  ];

  const whatsappServicosUrl = 'https://wa.me/5592984255315?text=Olá! Gostaria de saber mais sobre os serviços da Voe Amazon. Podem me enviar informações detalhadas?';

  return (
    <section id="servicos" className="py-20 bg-gray-900">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="font-poppins font-bold text-4xl md:text-5xl text-white mb-6">
              Nossos Serviços
            </h2>
            <div className="w-24 h-1 bg-primary-500 mx-auto rounded mb-6"></div>
            <p className="font-poppins text-lg text-gray-300 max-w-2xl mx-auto">
              Oferecemos uma gama completa de serviços para tornar sua viagem inesquecível
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {services.map((service, index) => (
              <div 
                key={index}
                className="relative bg-white p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 group overflow-hidden border border-gray-100"
              >
                {/* Background gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                <div className="relative z-10">
                  <div className="bg-gradient-to-br from-primary-500 to-primary-600 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-all duration-300 shadow-lg">
                    <service.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-poppins font-semibold text-xl text-gray-800 mb-3 group-hover:text-primary-700 transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="font-poppins text-gray-600 text-sm leading-relaxed group-hover:text-gray-700 transition-colors duration-300">
                    {service.description}
                  </p>
                  
                  {/* Decorative element */}
                  <div className="absolute top-6 right-6 w-8 h-8 border border-primary-500/30 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 group-hover:rotate-45">
                    <ArrowRight className="w-4 h-4 text-primary-500" />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* CTA Button */}
          <div className="text-center">
            <a
              href={whatsappServicosUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary-500 hover:bg-primary-600 text-white font-poppins font-semibold px-8 py-4 rounded-full transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl"
            >
              Saiba Mais
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;