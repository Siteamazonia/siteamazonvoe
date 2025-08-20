import React, { useState } from 'react';
import { Phone, Instagram, Mail, MapPin, Send, Car } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Criar o corpo do email de forma organizada
    const emailBody = `
NOVA MENSAGEM DO SITE - VOE AMAZON

===== DADOS DO CLIENTE =====
Nome: ${formData.name}
E-mail: ${formData.email}
Telefone: ${formData.phone}

===== MENSAGEM =====
${formData.message}

===== INFORMAÇÕES ADICIONAIS =====
Data/Hora: ${new Date().toLocaleString('pt-BR')}
Origem: Site Voe Amazon - Formulário de Contato
    `.trim();

    // Criar o link mailto com os dados organizados
    const mailtoLink = `mailto:comercial@voeamazon.com?subject=Nova Mensagem do Site - ${formData.name}&body=${encodeURIComponent(emailBody)}`;
    
    // Abrir o cliente de email
    window.location.href = mailtoLink;
    
    // Limpar o formulário
    setFormData({ name: '', email: '', phone: '', message: '' });
    
    alert('Seu cliente de email será aberto para enviar a mensagem!');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const contactInfo = [
    {
      icon: Phone,
      title: 'WhatsApp',
      info: '(92) 98425-5315',
      link: 'https://wa.me/5592984255315?text=Olá! Entrei em contato através do site da Voe Amazon. Gostaria de mais informações sobre os serviços.'
    },
    {
      icon: Instagram,
      title: 'Instagram',
      info: '@voeamazon',
      link: 'https://instagram.com/voeamazon'
    },
    {
      icon: Mail,
      title: 'E-mail',
      info: 'comercial@voeamazon.com',
      link: 'mailto:comercial@voeamazon.com'
    }
  ];

  return (
    <section id="contato" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="font-poppins font-bold text-4xl md:text-5xl text-gray-800 mb-6">
              Fale Conosco
            </h2>
            <div className="w-24 h-1 bg-primary-500 mx-auto rounded mb-6"></div>
            <p className="font-poppins text-lg text-gray-600 max-w-2xl mx-auto">
              Entre em contato conosco e planeje sua próxima aventura amazônica
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div className="space-y-8">
              {/* Contact Cards */}
              <div className="space-y-6">
                {contactInfo.map((item, index) => (
                  <a
                    key={index}
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-6 bg-gradient-to-r from-primary-50 to-transparent rounded-xl hover:from-primary-100 transition-all duration-300 group"
                  >
                    <div className="bg-primary-600 w-12 h-12 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <item.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-poppins font-semibold text-gray-800 mb-1">
                        {item.title}
                      </h3>
                      <p className="font-poppins text-primary-600 font-medium">
                        {item.info}
                      </p>
                    </div>
                  </a>
                ))}
              </div>

              {/* Address */}
              <div className="bg-gradient-to-br from-primary-50 to-primary-100 p-6 rounded-xl">
                <div className="flex items-start gap-4">
                  <div className="bg-primary-500 w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-poppins font-semibold text-gray-800 mb-2">
                      Nosso Endereço
                    </h3>
                    <p className="font-poppins text-gray-700 mb-3">
                      Rua Cecilia Meireles, 1060<br />
                      Santo Antônio – Manaus-AM
                    </p>
                    <div className="flex items-center gap-2 text-primary-700">
                      <Car className="w-4 h-4" />
                      <span className="font-poppins text-sm font-medium">
                        Estacionamento com vaga para PcD
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-2xl shadow-lg">
              <h3 className="font-poppins font-bold text-2xl text-gray-800 mb-6">
                Envie sua Mensagem
              </h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block font-poppins font-medium text-gray-700 mb-2">
                    Nome Completo
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors duration-300 font-poppins"
                    placeholder="Seu nome completo"
                  />
                </div>

                <div>
                  <label className="block font-poppins font-medium text-gray-700 mb-2">
                    E-mail
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors duration-300 font-poppins"
                    placeholder="seu@email.com"
                  />
                </div>

                <div>
                  <label className="block font-poppins font-medium text-gray-700 mb-2">
                    Telefone
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors duration-300 font-poppins"
                    placeholder="(92) 99999-9999"
                  />
                </div>

                <div>
                  <label className="block font-poppins font-medium text-gray-700 mb-2">
                    Mensagem
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors duration-300 font-poppins resize-none"
                    placeholder="Como podemos ajudá-lo?"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-primary-600 hover:bg-primary-700 text-white font-poppins font-semibold py-4 rounded-lg transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl flex items-center justify-center gap-3"
                >
                  <Send className="w-5 h-5" />
                  Enviar Mensagem
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;