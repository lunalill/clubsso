import React, { useState } from 'react';

export default function Gallery() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  // Пути к твоим 5 фоткам
  const images = [
    '/gallery/1.png',
    '/gallery/2.png',
    '/gallery/3.png',
    '/gallery/4.png',
    '/gallery/5.png',
  ];

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex === images.length - 1 ? 0 : prevIndex + 1));
    setIsFlipped(false);
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex === 0 ? images.length - 1 : prevIndex - 1));
    setIsFlipped(false);
  };

  return (
    <section id="gallery" className="py-20 border-t border-slate-900 relative">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-serif text-moon-silver mb-4 uppercase tracking-widest">
          ✧ Наша галерея
        </h2>
        <div className="text-moon-silver/50 tracking-[0.3em] text-sm">✦ ━━━━━━━━━━━ ✦</div>
      </div>

      <div className="relative max-w-5xl mx-auto flex items-center justify-center gap-4 md:gap-8 px-4">
        
        {/* Кнопка ВЛЕВО */}
        <button 
          onClick={prevSlide}
          className="z-20 bg-[#0d0f15] border border-slate-700 text-moon-silver p-3 hover:bg-slate-800 hover:border-moon-silver transition-all duration-300 shrink-0"
          aria-label="Предыдущее фото"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
        </button>

        {/* Окно с одной фотографией */}
        <div 
          className="relative w-full max-w-[800px] aspect-video perspective-1000 cursor-pointer overflow-hidden border border-slate-800 bg-[#0d0f15]"
          onClick={() => setIsFlipped(!isFlipped)}
        >
          <div className={`relative w-full h-full transition-transform duration-700 transform-style-3d ${isFlipped ? 'rotate-y-180' : ''}`}>
            
            {/* ЛИЦЕВАЯ СТОРОНА (Фото) */}
            <div className="absolute inset-0 backface-hidden">
              <img 
                src={images[currentIndex]} 
                alt={`Фото ${currentIndex + 1}`} 
                className="w-full h-full object-cover"
              />
            </div>

            {/* ЗАДНЯЯ СТОРОНА (Логотип) */}
            <div className="absolute inset-0 backface-hidden rotate-y-180 bg-[#0d0f15] flex items-center justify-center p-8">
               <img 
                 src="/logo.png" 
                 alt="Moon Bullets" 
                 className="w-48 h-auto opacity-50 drop-shadow-[0_0_20px_rgba(192,197,206,0.3)]" 
               />
            </div>

          </div>
        </div>

        {/* Кнопка ВПРАВО */}
        <button 
          onClick={nextSlide}
          className="z-20 bg-[#0d0f15] border border-slate-700 text-moon-silver p-3 hover:bg-slate-800 hover:border-moon-silver transition-all duration-300 shrink-0"
          aria-label="Следующее фото"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
        </button>

      </div>

      {/* Точки-индикаторы */}
      <div className="flex justify-center gap-2 mt-8">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => { setCurrentIndex(index); setIsFlipped(false); }}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              currentIndex === index ? 'bg-moon-silver w-6' : 'bg-slate-700 hover:bg-slate-500'
            }`}
            aria-label={`Перейти к фото ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}