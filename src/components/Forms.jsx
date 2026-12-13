import React from 'react';

export default function Forms() {
  return (
    <section id="forms" className="py-20 border-t border-slate-900">
      
      {/* ================= ВЫЕЗДКА ================= */}
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-serif text-moon-silver mb-4 uppercase tracking-widest">
          Форма для выездки
        </h2>
        <div className="text-moon-silver/50 tracking-[0.3em] text-sm">✦ ━━━━━━━━━━━ ✦</div>
      </div>

      <div className="mb-24 bg-[#0d0f15] border border-slate-800 rounded-sm overflow-hidden flex flex-col">
        {/* Большая картинка образа */}
        <div className="relative w-full h-[400px] md:h-[500px] border-b border-slate-800">
          <img 
            src="/form-dressage.png" 
            alt="Образ для выездки" 
            className="w-full h-full object-cover object-top opacity-90 hover:opacity-100 transition-opacity duration-500"
          />
          {/* Затемнение снизу, чтобы картинка плавно переходила в текст */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0d0f15] via-transparent to-transparent"></div>
        </div>

        {/* Текст под картинкой в две колонки */}
        <div className="p-8 md:p-12 grid grid-cols-1 md:grid-cols-2 gap-12">
          
          {/* Всадник */}
          <div>
            <h3 className="text-xl font-serif text-moon-silver mb-6 uppercase tracking-wider border-b border-slate-800 pb-3">
              Образ всадника
            </h3>
            <ul className="text-sm text-moon-gray space-y-4 font-light mb-6">
              <li className="flex justify-between items-start gap-4">
                <span>Шляпа цвета чёрной змеи</span>
                <span className="whitespace-nowrap text-moon-silver">50 SC / 5 000 ШЮ</span>
              </li>
              <li className="flex justify-between items-start gap-4">
                <span>Серый полосатый вязанный свитер</span>
                <span className="whitespace-nowrap text-moon-silver">85 SC / 8 500 ШЮ</span>
              </li>
              <li className="flex justify-between items-start gap-4">
                <span>Перчатки Фиесты</span>
                <span className="whitespace-nowrap text-moon-silver">70 SC / 7 000 ШЮ</span>
              </li>
              <li className="flex justify-between items-start gap-4">
                <span>Элегантные бриджи для скачек</span>
                <span className="whitespace-nowrap text-moon-silver">69 SC / 7 020 ШЮ</span>
              </li>
              <li className="flex justify-between items-start gap-4">
                <span>Сапоги серого блеска</span>
                <span className="whitespace-nowrap text-moon-silver">90 SC / 5 400 ШЮ</span>
              </li>
            </ul>
            <div className="pt-4 border-t border-slate-800 flex justify-between items-center font-medium">
              <span className="text-moon-gray uppercase tracking-wider text-xs">Итого</span>
              <span className="text-moon-silver">356 SC / 32 440 ШЮ</span>
            </div>
          </div>

          {/* Лошадь */}
          <div>
            <h3 className="text-xl font-serif text-moon-silver mb-6 uppercase tracking-wider border-b border-slate-800 pb-3">
              Образ лошади
            </h3>
            <ul className="text-sm text-moon-gray space-y-4 font-light mb-6">
              <li className="flex justify-between items-start gap-4">
                <span>Сумеречная уздечка летнего лагеря</span>
                <span className="whitespace-nowrap text-moon-silver">86 SC / 5 200 ШЮ</span>
              </li>
              <li className="flex justify-between items-start gap-4">
                <span>Сумеречно-серебряное седло для выездки</span>
                <span className="whitespace-nowrap text-moon-silver">110 SC / 9 900 ШЮ</span>
              </li>
              <li className="flex justify-between items-start gap-4">
                <span>Светло-серый потник для выездки JVN</span>
                <span className="whitespace-nowrap text-moon-silver">90 SC / 9 000 ШЮ</span>
              </li>
              <li className="flex justify-between items-start gap-4">
                <span>Светло-серые ногавки JVN</span>
                <span className="whitespace-nowrap text-moon-silver">35 SC / 3 500 ШЮ</span>
              </li>
            </ul>
            <div className="pt-4 border-t border-slate-800 flex justify-between items-center font-medium">
              <span className="text-moon-gray uppercase tracking-wider text-xs">Итого</span>
              <span className="text-moon-silver">321 SC / 27 600 ШЮ</span>
            </div>
          </div>

        </div>
      </div>

      {/* ================= КОНКУР ================= */}
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-serif text-moon-silver mb-4 uppercase tracking-widest">
          Форма для конкура
        </h2>
        <div className="text-moon-silver/50 tracking-[0.3em] text-sm">✦ ━━━━━━━━━━━ ✦</div>
      </div>

      <div className="bg-[#0d0f15] border border-slate-800 rounded-sm overflow-hidden flex flex-col">
        {/* Большая картинка образа */}
        <div className="relative w-full h-[400px] md:h-[500px] border-b border-slate-800">
          <img 
            src="/form-jumping.png" 
            alt="Образ для конкура" 
            className="w-full h-full object-cover object-top opacity-90 hover:opacity-100 transition-opacity duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0d0f15] via-transparent to-transparent"></div>
        </div>

        {/* Текст под картинкой в две колонки */}
        <div className="p-8 md:p-12 grid grid-cols-1 md:grid-cols-2 gap-12">
          
          {/* Всадник */}
          <div>
            <h3 className="text-xl font-serif text-moon-silver mb-6 uppercase tracking-wider border-b border-slate-800 pb-3">
              Образ всадника
            </h3>
            <ul className="text-sm text-moon-gray space-y-4 font-light mb-6">
              <li className="flex justify-between items-start gap-4">
                <span>Шляпа цвета чёрной змеи</span>
                <span className="whitespace-nowrap text-moon-silver">50 SC / 5 000 ШЮ</span>
              </li>
              <li className="flex justify-between items-start gap-4">
                <span>Серый полосатый вязаный свитер</span>
                <span className="whitespace-nowrap text-moon-silver">85 SC / 8 500 ШЮ</span>
              </li>
              <li className="flex justify-between items-start gap-4">
                <span>Перчатки Фиесты</span>
                <span className="whitespace-nowrap text-moon-silver">70 SC / 7 000 ШЮ</span>
              </li>
              <li className="flex justify-between items-start gap-4">
                <span>Элегантные бриджи для скачек</span>
                <span className="whitespace-nowrap text-moon-silver">69 SC / 7 020 ШЮ</span>
              </li>
              <li className="flex justify-between items-start gap-4">
                <span>Сапоги серого блеска</span>
                <span className="whitespace-nowrap text-moon-silver">90 SC / 5 400 ШЮ</span>
              </li>
            </ul>
            <div className="pt-4 border-t border-slate-800 flex justify-between items-center font-medium">
              <span className="text-moon-gray uppercase tracking-wider text-xs">Итого</span>
              <span className="text-moon-silver">356 SC / 32 440 ШЮ</span>
            </div>
          </div>

          {/* Лошадь */}
          <div>
            <h3 className="text-xl font-serif text-moon-silver mb-6 uppercase tracking-wider border-b border-slate-800 pb-3">
              Образ лошади
            </h3>
            <ul className="text-sm text-moon-gray space-y-4 font-light mb-6">
              <li className="flex justify-between items-start gap-4">
                <span>Сумеречная уздечка летнего лагеря</span>
                <span className="whitespace-nowrap text-moon-silver">86 SC / 5 200 ШЮ</span>
              </li>
              <li className="flex justify-between items-start gap-4">
                <span>Шалфейное седло жокея</span>
                <span className="whitespace-nowrap text-moon-silver">110 SC / 9 900 ШЮ</span>
              </li>
              <li className="flex justify-between items-start gap-4">
                <span>Светло-серый потник для конкура JVN</span>
                <span className="whitespace-nowrap text-moon-silver">90 SC / 9 000 ШЮ</span>
              </li>
              <li className="flex justify-between items-start gap-4">
                <span>Светло-серые ботинки для конкура</span>
                <span className="whitespace-nowrap text-moon-silver">35 SC / 3 500 ШЮ</span>
              </li>
            </ul>
            <div className="pt-4 border-t border-slate-800 flex justify-between items-center font-medium">
              <span className="text-moon-gray uppercase tracking-wider text-xs">Итого</span>
              <span className="text-moon-silver">321 SC / 27 600 ШЮ</span>
            </div>
          </div>

        </div>
      </div>

    </section>
  );
}