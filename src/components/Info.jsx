import React from 'react';

export default function Info() {
  return (
    <section id="info" className="py-20 border-t border-slate-900">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="text-center md:text-left">
          <h2 className="text-2xl font-serif text-moon-silver mb-6 uppercase tracking-widest">
            ✧ Информация о клубе
          </h2>
          <ul className="text-moon-gray space-y-3 font-light">
            <li><span className="text-moon-silver">Сервер:</span> Sunflower Fields</li>
            <li><span className="text-moon-silver">Дата основания:</span> 08.03.26</li>
            <li><span className="text-moon-silver">Участники:</span> ??/??</li>
          </ul>
        </div>

        <div className="text-center md:text-left">
          <h2 className="text-2xl font-serif text-moon-silver mb-6 uppercase tracking-widest">
            ✧ Расписание
          </h2>
          <ul className="text-moon-gray space-y-3 font-light">
            <li><span className="text-moon-silver">Четверг:</span> Конкур</li>
            <li><span className="text-moon-silver">Суббота:</span> Выездка</li>
            <li className="pt-2 text-moon-silver/70 italic">Время проведения: 19:00 МСК</li>
          </ul>
        </div>
      </div>
    </section>
  );
}