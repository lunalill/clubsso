import React from 'react';

export default function Footer() {
  return (
    <footer id="join" className="py-16 text-center border-t border-slate-900 bg-[#050609]">
      <h2 className="text-2xl font-serif text-moon-silver mb-8 uppercase tracking-widest">
        Хочешь стать частью Moon Bullets?
      </h2>
      
      <div className="flex flex-col items-center gap-4 mb-12">
        <p className="text-moon-gray font-light">Для вступления и по всем вопросам обращайтесь:</p>
        <div className="flex flex-col md:flex-row gap-6 mt-2">
          <a href="https://t.me/xdt_lill" target="_blank" rel="noopener noreferrer" className="text-moon-silver hover:text-white transition-colors">
            ✉️ Telegram главы: @xdt_lill
          </a>
          <a href="https://t.me/nafan_1" target="_blank" rel="noopener noreferrer" className="text-moon-silver hover:text-white transition-colors">
            ✉️ Telegram руководителя: @nafan_1
          </a>
        </div>
      </div>

      <div className="mb-12">
        <a 
          href="https://t.me/moondulets" 
          target="_blank" 
          rel="noopener noreferrer"
          className="inline-block px-8 py-3 border border-moon-silver/30 text-moon-silver hover:border-moon-silver hover:bg-moon-silver/10 transition-all duration-300 tracking-widest text-sm uppercase"
        >
          ✦ Наш Telegram-канал ✦
        </a>
      </div>

      <div className="text-moon-gray font-serif italic mb-8">
        Moon Bullets — найди своё место среди звёзд.
      </div>

      <div className="text-slate-700 text-xs tracking-widest uppercase">
        <p className="mb-2">Moon Bullets © {new Date().getFullYear()}</p>
        <p className="max-w-md mx-auto px-4 leading-relaxed">
          Фан-сайт. Не связан с компанией Star Stable Entertainment AB. Все права на игру принадлежат правообладателям.
        </p>
      </div>
    </footer>
  );
}