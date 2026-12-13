import React from 'react';

export default function Requirements() {
  return (
    <section id="requirements" className="py-20 border-t border-slate-900 grid grid-cols-1 md:grid-cols-2 gap-12">
      <div>
        <h2 className="text-2xl font-serif text-moon-silver mb-6 uppercase tracking-widest text-center md:text-left">
          ✧ Требования
        </h2>
        <ul className="text-moon-gray space-y-4 font-light">
          <li className="flex items-start gap-3"><span className="text-moon-silver text-lg">♡</span> Возраст — от 14 лет</li>
          <li className="flex items-start gap-3"><span className="text-moon-silver text-lg">♡</span> Уровень персонажа — от 14</li>
          <li className="flex items-start gap-3"><span className="text-moon-silver text-lg">♡</span> Наличие подписки Star Rider / Lifetime</li>
          <li className="flex items-start gap-3"><span className="text-moon-silver text-lg">♡</span> Наличие аккаунтов в Telegram и Discord</li>
          <li className="flex items-start gap-3"><span className="text-moon-silver text-lg">♡</span> Желание общаться и участвовать в жизни клуба</li>
        </ul>
      </div>

      <div>
        <h2 className="text-2xl font-serif text-moon-silver mb-6 uppercase tracking-widest text-center md:text-left">
          ✧ Клубные лошади
        </h2>
        <ul className="text-moon-gray space-y-4 font-light mb-4">
          <li className="flex items-start gap-3"><span className="text-moon-silver text-lg">♡</span> KWPN (голландская теплокровная)</li>
          <li className="flex items-start gap-3"><span className="text-moon-silver text-lg">♡</span> Французский сель</li>
        </ul>
        <p className="text-moon-silver/70 italic text-sm mt-4">Масть не закреплена.</p>
      </div>
    </section>
  );
}