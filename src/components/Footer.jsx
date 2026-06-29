import React from 'react'

const FOOTER_COLUMNS = [
  {
    title: 'КАТАЛОГ ТОВАРОВ',
    links: [
      'Кардио тренажёры',
      'Сомпройте strength',
      'TRUE Stretch',
      'Сайклинг',
      'Групповые тренировки',
      'Силовые тренажёры',
      'Консоли',
    ],
  },
  {
    title: 'ИНФОРМАЦИЯ',
    links: ['О бренде', 'Преимущества', 'Открыть клуб', 'Продукции', 'Контакты'],
  },
  {
    title: 'КОНТАКТЫ',
    links: ['Политика конфиденциальности', 'Контакты'],
  },
]

const Footer = () => {
  return (
    <footer className="bg-brand-blue px-4 py-12 text-white lg:px-8 lg:py-16">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
        {FOOTER_COLUMNS.map((col) => (
          <div key={col.title}>
            <h3 className="font-heading text-sm font-bold tracking-wide">{col.title}</h3>
            <ul className="mt-4 flex flex-col gap-2 text-sm text-white/85">
              {col.links.map((link) => (
                <li key={link}>
                  <a href="#" className="transition-colors hover:text-white">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <h3 className="font-heading text-sm font-bold tracking-wide">
            ПОДПИШИТЕСЬ НА НАШИ СОЦСЕТИ
          </h3>
          <div className="mt-4 flex gap-3">
            {['F', 'IG', 'YT'].map((label) => (
              <a
                key={label}
                href="#"
                aria-label={label}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/40 text-xs font-semibold transition-colors hover:bg-white hover:text-brand-blue"
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-7xl border-t border-white/20 pt-6 text-xs text-white/70">
        © {new Date().getFullYear()} TRUE Fitness. Все права защищены.
      </div>
    </footer>
  )
}

export default Footer
