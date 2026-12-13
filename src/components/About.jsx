import React from 'react';

export default function About() {
  return (
    <section id="about" className="py-20 text-center">
      <h2 className="text-2xl md:text-3xl font-serif text-moon-silver mb-6 uppercase tracking-widest">
        ✧ Немного о нас
      </h2>
      <div className="w-16 h-px bg-moon-silver/30 mx-auto mb-8"></div>
      
      <p className="text-moon-gray text-lg leading-relaxed font-light mb-6">
        Moon Bullets — клуб для тех, кто хочет проводить время в приятной атмосфере, общаться, находить новых друзей и получать удовольствие от игры.
      </p>
      <p className="text-moon-gray text-lg leading-relaxed font-light">
        У нас нет обязательного посещения сборов и тренировок — всё проводится исключительно для удовольствия. Мы за комфорт, общение и желание быть частью клуба без лишнего давления.
      </p>
    </section>
  );
}