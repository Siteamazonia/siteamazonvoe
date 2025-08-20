import React from 'react';
import { MapPin, Calendar, Plane, ArrowRight } from 'lucide-react';

const Routes = () => {
  const whatsappVooUrl = 'https://wa.me/5592984255315?text=Olá! Gostaria de reservar um voo na rota Manaus-Barcelos-Manaus. Podem me informar horários e valores?';

  return (
    <section id="rotas" className="py-20 bg-gray-800">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="font-poppins font-bold text-4xl md:text-5xl text-white mb-6">
              Nossa Rota
            </h2>
            <div className="w-24 h-1 bg-primary-500 mx-auto rounded"></div>
          </div>

          {/* Route Card */}
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden max-w-4xl mx-auto">
            <div className="bg-gradient-to-r from-primary-600 to-primary-700 p-8">
              <div className="flex flex-col md:flex-row items-center justify-center gap-8">
                {/* Departure */}
                <div className="text-center text-white">
                  <div className="bg-white/20 w-20 h-20 rounded-full flex items-center justify-center mb-4 mx-auto">
                    <MapPin className="w-10 h-10" />
                  </div>
                  <h3 className="font-poppins font-bold text-2xl mb-2">Manaus</h3>
                  <p className="font-poppins text-primary-100">Cidade de origem</p>
                </div>

                {/* Arrow */}
                <div className="flex items-center text-white">
                  <Plane className="w-8 h-8 mr-2" />
                  <ArrowRight className="w-8 h-8" />
                </div>

                {/* Destination */}
                <div className="text-center text-white">
                  <div className="bg-white/20 w-20 h-20 rounded-full flex items-center justify-center mb-4 mx-auto">
                    <MapPin className="w-10 h-10" />
                  </div>
                  <h3 className="font-poppins font-bold text-2xl mb-2">Barcelos</h3>
                  <p className="font-poppins text-primary-100">Destino amazônico</p>
                </div>

                {/* Arrow */}
                <div className="flex items-center text-white">
                  <ArrowRight className="w-8 h-8 mr-2" />
                  <Plane className="w-8 h-8 rotate-180" />
                </div>

                {/* Return */}
                <div className="text-center text-white">
                  <div className="bg-white/20 w-20 h-20 rounded-full flex items-center justify-center mb-4 mx-auto">
                    <MapPin className="w-10 h-10" />
                  </div>
                  <h3 className="font-poppins font-bold text-2xl mb-2">Manaus</h3>
                  <p className="font-poppins text-primary-100">Volta para casa</p>
                </div>
              </div>
            </div>

            <div className="p-8">
              <div className="text-center mb-8">
                <div className="bg-primary-100 inline-flex items-center gap-3 px-6 py-3 rounded-full mb-6">
                  <Calendar className="w-5 h-5 text-primary-600" />
                  <span className="font-poppins font-semibold text-primary-700">
                    Operação: Sexta, Sábado e Domingo
                  </span>
                </div>
                
                <p className="font-poppins text-gray-600 text-lg leading-relaxed max-w-2xl mx-auto">
                  Voos regulares conectando Manaus à belíssima cidade de Barcelos, 
                  portal de entrada para as melhores experiências de pesca esportiva da Amazônia.
                </p>
              </div>

              <div className="text-center">
                <a
                  href={whatsappVooUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 bg-primary-500 hover:bg-primary-600 text-white font-poppins font-semibold px-8 py-4 rounded-full transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl"
                >
                  <Plane className="w-5 h-5" />
                  Reserve seu voo
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Routes;