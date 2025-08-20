import React from 'react';
import { Fish, MapPin, Users, Star } from 'lucide-react';

const Fishing = () => {
  const whatsappPescaUrl = 'https://wa.me/5592984255315?text=Olá! Tenho interesse nos pacotes de pesca esportiva no Rio Negro. Podem me enviar informações sobre valores, datas e o que está incluso?';

  const features = [
    {
      icon: Fish,
      title: 'Pesca Esportiva',
      description: 'Experiências únicas no Rio Negro'
    },
    {
      icon: MapPin,
      title: 'Localização Premium',
      description: 'Coração da Amazônia'
    },
    {
      icon: Users,
      title: 'Guias Especializados',
      description: 'Acompanhamento profissional'
    },
    {
      icon: Star,
      title: 'Estrutura Completa',
      description: 'Hospedagem e alimentação'
    }
  ];

  return (
    <section id="pesca" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="font-poppins font-bold text-4xl md:text-5xl text-gray-800 mb-6">
              Turismo de Pesca no Rio Negro
            </h2>
            <div className="w-24 h-1 bg-primary-500 mx-auto rounded mb-6"></div>
            <p className="font-poppins text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
              A Voe Amazon é especialista em proporcionar experiências inesquecíveis de pesca esportiva 
              no coração da Amazônia. Nossos pacotes incluem voos fretados, hospedagem, 
              estrutura completa e guias especializados.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            {/* Image */}
            <div className="relative group">
              <img 
                src="https://i.ibb.co/tpQsjCY7/passeio-10.jpg"
                alt="Pesca esportiva no Rio Negro"
                className="rounded-2xl shadow-2xl w-full h-96 object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-2xl"></div>
              <div className="absolute bottom-6 left-6 text-white">
                <h3 className="font-poppins font-bold text-xl mb-2">Rio Negro</h3>
                <p className="font-poppins text-sm">Paraíso da pesca esportiva</p>
              </div>
            </div>

            {/* Features */}
            <div className="space-y-6">
              {features.map((feature, index) => (
                <div 
                  key={index}
                  className="flex items-start gap-4 p-6 bg-gradient-to-r from-primary-50 to-transparent rounded-xl hover:from-primary-100 transition-all duration-300"
                >
                  <div className="bg-primary-600 w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-poppins font-semibold text-lg text-gray-800 mb-2">
                      {feature.title}
                    </h3>
                    <p className="font-poppins text-gray-600">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="text-center">
            <a
              href={whatsappPescaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-primary-600 hover:bg-primary-700 text-white font-poppins font-semibold px-8 py-4 rounded-full transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl"
            >
              <Fish className="w-5 h-5" />
              Veja nossos pacotes de pesca
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Fishing;