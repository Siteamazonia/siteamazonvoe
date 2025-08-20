import React from 'react';

const Footer = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const quickLinks = [
    { id: 'inicio', label: 'Início' },
    { id: 'sobre', label: 'Sobre Nós' },
    { id: 'servicos', label: 'Serviços' },
    { id: 'rotas', label: 'Rotas' },
    { id: 'pesca', label: 'Pesca' },
    { id: 'galeria', label: 'Galeria' },
    { id: 'contato', label: 'Contato' },
  ];

  return (
    <footer className="bg-gradient-to-r from-gray-800 to-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            {/* Logo and Copyright */}
            <div className="text-center md:text-left">
              <img 
                src="https://i.ibb.co/1YyRyd2T/logo-1.png" 
                alt="Voe Amazon" 
                className="h-16 w-auto mx-auto md:mx-0 mb-4"
              />
              <p className="font-poppins text-gray-300 text-sm leading-relaxed">
                © 2025 Voe Amazon Viagens e Turismo<br />
                Todos os direitos reservados.
              </p>
            </div>

            {/* Quick Links */}
            <div className="text-center md:text-right">
              <h3 className="font-poppins font-semibold text-lg mb-4">Links Rápidos</h3>
              <div className="flex flex-wrap justify-center md:justify-end gap-4">
                {quickLinks.map((link) => (
                  <button
                    key={link.id}
                    onClick={() => scrollToSection(link.id)}
                    className="font-poppins text-gray-300 hover:text-primary-400 transition-colors duration-300 text-sm"
                  >
                    {link.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-gray-700 mt-8 pt-8">
            <p className="font-poppins text-center text-gray-400 text-sm">
              Conectando você às maravilhas da Amazônia e do mundo desde 2013
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;