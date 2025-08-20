import React from 'react';
import { Users, Plane, Award, Calendar } from 'lucide-react';

const About = () => {
  const stats = [
    {
      icon: Users,
      number: '+3.200',
      label: 'Passageiros Aéreos',
      sublabel: 'Temporada 2024/2025'
    },
    {
      icon: Plane,
      number: '+300',
      label: 'Passageiros Fluviais',
      sublabel: 'Experiências amazônicas'
    },
    {
      icon: Award,
      number: '10+',
      label: 'Anos de Experiência',
      sublabel: 'Excelência comprovada'
    }
  ];

  return (
    <section id="sobre" className="py-20 bg-gray-800">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="font-poppins font-bold text-4xl md:text-5xl text-white mb-6">
              Nossa História
            </h2>
            <div className="w-24 h-1 bg-primary-500 mx-auto rounded"></div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            {/* Content */}
            <div className="space-y-6">
              <p className="font-poppins text-lg leading-relaxed text-gray-300">
                A <span className="font-semibold text-primary-500">Voe Amazon Viagens e Turismo</span>, 
                fundada em 13 de setembro de 2013 sob a razão social Helisson Teixeira Veras, 
                nasceu com o propósito de oferecer experiências únicas aos seus clientes.
              </p>
              
              <p className="font-poppins text-lg leading-relaxed text-gray-300">
                Em janeiro de 2022, expandimos nossas operações para o 
                <span className="font-semibold text-primary-500"> Turismo de Pesca Esportiva</span> na 
                região do Rio Negro, tornando-nos referência em atendimento aéreo de baixo custo.
              </p>
              
              <p className="font-poppins text-lg leading-relaxed text-gray-300">
                Nosso objetivo é a <span className="font-semibold text-primary-500">satisfação total do cliente</span>, 
                com atendimento especializado e uma equipe altamente treinada.
              </p>
            </div>

            {/* Image */}
            <div className="relative">
              <img 
                src="https://i.ibb.co/p6b5KHWm/imagem-voe-amazon-sobre-nos.png"
                alt="Voe Amazon - Nossa História"
                className="rounded-2xl shadow-2xl w-full h-80 object-cover"
              />
              <div className="absolute -bottom-6 -right-6 bg-primary-500 text-white p-6 rounded-xl shadow-xl">
                <Calendar className="w-8 h-8 mx-auto mb-2" />
                <p className="font-poppins font-bold text-center">Desde 2013</p>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid md:grid-cols-3 gap-8">
            {stats.map((stat, index) => (
              <div 
                key={index}
                className="bg-gray-700 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 text-center group"
              >
                <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary-200 transition-colors duration-300">
                  <stat.icon className="w-8 h-8 text-primary-600" />
                </div>
                <h3 className="font-poppins font-bold text-3xl text-white mb-2">
                  {stat.number}
                </h3>
                <p className="font-poppins font-semibold text-gray-200 mb-1">
                  {stat.label}
                </p>
                <p className="font-poppins text-sm text-gray-400">
                  {stat.sublabel}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;