import React, { useState, useEffect } from 'react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  // Эффект: при скролле шапка становится темнее
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'О нас', href: '#about' },
    { name: 'Инфо', href: '#info' },
    { name: 'Требования', href: '#requirements' },
    { name: 'Формы', href: '#forms' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-moon-dark/90 backdrop-blur-md border-b border-slate-800 py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-6xl mx-auto px-4 flex justify-between items-center">
        
        {/* Логотип в шапке (уменьшенный) */}
        <a href="#" className="flex items-center gap-3 group">
          <img src="/logo.png" alt="Logo" className="h-10 w-auto opacity-80 group-hover:opacity-100 transition-opacity" />
          <span className="hidden md:block font-serif text-moon-silver uppercase tracking-widest text-sm">
            Moon Bullets
          </span>
        </a>

        {/* Ссылки */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-sm text-moon-gray hover:text-moon-silver transition-colors uppercase tracking-wider font-light"
            >
              {link.name}
            </a>
          ))}
          <a 
            href="#join" 
            className="px-6 py-2 border border-moon-silver/50 text-moon-silver hover:bg-moon-silver hover:text-moon-dark transition-all duration-300 uppercase tracking-widest text-xs"
          >
            Вступить
          </a>
        </div>

        {/* Мобильное меню (бургер) - просто иконка, без выпадающего списка для простоты */}
        <div className="md:hidden text-moon-silver">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
        </div>

      </div>
    </nav>
  );
}