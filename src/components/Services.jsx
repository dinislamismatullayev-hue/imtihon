import React from 'react'
import runnerSideImg from '../images/runner-side.png'
import iconConsulting from '../images/icons/icon-consulting.png'
import iconService from '../images/icons/icon-service.png'
import icon3d from '../images/icons/icon-3d.png'
import iconShowroom from '../images/icons/icon-showroom.png'
import iconParts from '../images/icons/icon-parts.png'
import iconDelivery from '../images/icons/icon-delivery.png'

const SERVICES = [
  {
    title: 'КОНСАЛТИНГ',
    text: 'Помогаем в разработке концепции клуба, зонировании, оснащении и расчёте финансовых показателей.',
    icon: iconConsulting,
  },
  {
    title: 'МОНТАЖ И СЕРВИСНОЕ ОБСЛУЖИВАНИЕ',
    text: 'Полный цикл пуско-наладочных работ, а также сервисного обслуживания тренажёров.',
    icon: iconService,
  },
  {
    title: 'ПОДБОР ОБОРУДОВАНИЯ И 3D ПРОЕКТ',
    text: 'Помогаем подобрать оборудование, сделать расстановку на плане и показать 3D визуализацию вашего будущего проекта.',
    icon: icon3d,
  },
  {
    title: 'ФИРМЕННЫЙ SHOW-ROOM',
    text: 'Пройдите тест-драйв оборудования перед приобретением.',
    icon: iconShowroom,
  },
  {
    title: 'ПОСТАВКА ЗАПЧАСТЕЙ',
    text: 'Поставка как гарантийных, так и постгарантийных запчастей.',
    icon: iconParts,
  },
  {
    title: 'ДОСТАВКА ПО ВСЕМУ УЗБЕКИСТАНУ',
    text: 'Мы доставляем оборудование по всему Узбекистану.',
    icon: iconDelivery,
  },
]

const Services = () => {
  return (
    <section id="service" className="relative overflow-hidden bg-white">
      <div className="mx-auto grid max-w-7xl lg:grid-cols-2">
        {/* Text + icons column */}
        <div className="px-4 py-14 lg:px-8 lg:py-20">
          <h2 className="font-heading text-2xl font-bold leading-snug text-[#1a1a1a] lg:text-3xl">
            <span className="text-brand-blue">МЫ ПРЕДЛАГАЕМ</span>
            <br />
            ПОЛНЫЙ КОМПЛЕКС УСЛУГ
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2">
            {SERVICES.map((service) => (
              <div key={service.title}>
                <img src={service.icon} alt="" className="h-7 w-7 object-contain" />
                <h3 className="mt-3 font-heading text-sm font-bold text-[#1a1a1a]">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{service.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Image column */}
        <div className="relative min-h-[320px] lg:min-h-0">
          <img
            src={runnerSideImg}
            alt="Спортсмен тренируется на беговой дорожке TRUE"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>
      </div>
    </section>
  )
}

export default Services
