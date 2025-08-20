import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

const Gallery = () => {
  const [currentImage, setCurrentImage] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const images = [
    {
      src: 'https://i.ibb.co/5XKwZgfP/passeio-1.jpg',
      alt: 'Experiência amazônica 1'
    },
    {
      src: 'https://i.ibb.co/5Xksdzx0/passeio-2.jpg',
      alt: 'Experiência amazônica 2'
    },
    {
      src: 'https://i.ibb.co/DgPZtqdd/passeio-3.jpg',
      alt: 'Experiência amazônica 3'
    },
    {
      src: 'https://i.ibb.co/dwCR2Xdq/passeio-4.jpg',
      alt: 'Experiência amazônica 4'
    },
    {
      src: 'https://i.ibb.co/spKWNjhL/passeio-5.jpg',
      alt: 'Experiência amazônica 5'
    },
    {
      src: 'https://i.ibb.co/KSwFKBN/passeio-6.jpg',
      alt: 'Experiência amazônica 6'
    },
    {
      src: 'https://i.ibb.co/Mkp3TQg5/passeio-7.jpg',
      alt: 'Experiência amazônica 7'
    },
    {
      src: 'https://i.ibb.co/TMrgY26m/passeio-8.jpg',
      alt: 'Experiência amazônica 8'
    },
    {
      src: 'https://i.ibb.co/Fb47CW2G/passeio-9.jpg',
      alt: 'Experiência amazônica 9'
    }
  ];

  const nextImage = () => {
    setCurrentImage((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentImage((prev) => (prev - 1 + images.length) % images.length);
  };

  const openModal = (index: number) => {
    setCurrentImage(index);
    setIsModalOpen(true);
  };

  return (
    <section id="galeria" className="py-20 bg-black">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="font-poppins font-bold text-4xl md:text-5xl text-white mb-6">
              Momentos Inesquecíveis
            </h2>
            <div className="w-24 h-1 bg-primary-500 mx-auto rounded mb-6"></div>
            <p className="font-poppins text-lg text-gray-300 max-w-2xl mx-auto">
              Descubra através das imagens as experiências únicas que oferecemos na Amazônia
            </p>
          </div>

          {/* Gallery Grid */}
          <div className="grid md:grid-cols-3 gap-6">
            {images.map((image, index) => (
              <div 
                key={index}
                className="relative group cursor-pointer overflow-hidden rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                onClick={() => openModal(index)}
              >
                <img 
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="text-white text-center">
                    <p className="font-poppins font-semibold">Ver imagem</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Modal */}
          {isModalOpen && (
            <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
              <div className="relative max-w-4xl w-full">
                {/* Close Button */}
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="absolute top-4 right-4 z-10 bg-white/20 hover:bg-white/30 text-white p-2 rounded-full transition-colors duration-300"
                >
                  <X className="w-6 h-6" />
                </button>

                {/* Navigation Buttons */}
                <button
                  onClick={prevImage}
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10 bg-white/20 hover:bg-white/30 text-white p-3 rounded-full transition-colors duration-300"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>

                <button
                  onClick={nextImage}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 z-10 bg-white/20 hover:bg-white/30 text-white p-3 rounded-full transition-colors duration-300"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>

                {/* Image */}
                <img 
                  src={images[currentImage].src}
                  alt={images[currentImage].alt}
                  className="w-full h-auto max-h-[80vh] object-contain rounded-lg"
                />

                {/* Image Counter */}
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-white/20 text-white px-4 py-2 rounded-full">
                  <span className="font-poppins text-sm">
                    {currentImage + 1} / {images.length}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Gallery;