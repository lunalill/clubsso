import React from 'react';

export default function Hero({ formLink }) {
  return (
    <section className="relative h-screen flex flex-col items-center justify-center overflow-hidden border-b border-slate-900">
      {/* Если фон тоже png, поменяй .jpg на .png */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-40"
        style={{ backgroundImage: "url('/hero-bg.jpg')" }}
      ></div>
      <div className="absolute inset-0 bg-moon-gradient"></div>

      <div className="relative z-10 text-center flex flex-col items-center px-4 animate-fade-in">
        <img 
          src="/logo.png" 
          alt="Moon Bullets Logo" 
          className="w-48 md:w-64 mb-8 drop-shadow-[0_0_25px_rgba(192,197,206,0.4)]" 
        />
        
        <h1 className="text-4xl md:text-6xl font-serif tracking-widest mb-6 text-moon-silver uppercase drop-shadow-lg">
          Moon Bullets
        </h1>
        
        <div className="text-moon-gray text-lg md:text-xl tracking-[0.2em] mb-10 font-light">
          ✦ НАЙДИ СВОЁ МЕСТО СРЕДИ ЗВЁЗД ✦
        </div>
        
        <a 
          href={formLink} 
          target="_blank" 
          rel="noopener noreferrer"
          className="group relative px-10 py-4 border border-moon-silver/50 text-moon-silver hover:border-moon-silver transition-all duration-500 uppercase tracking-widest text-sm overflow-hidden inline-block"
        >
          <span className="relative z-10 group-hover:text-moon-dark transition-colors duration-500 font-semibold">
            Подать заявку
          </span>
          <div className="absolute inset-0 bg-moon-silver transform scale-y-0 origin-bottom group-hover:scale-y-100 transition-transform duration-500 ease-out"></div>
        </a>
      </div>
    </section>
  );
}