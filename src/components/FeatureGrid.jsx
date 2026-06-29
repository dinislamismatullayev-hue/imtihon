import React from 'react'
import runnersImg from '../images/runners-outdoor.png'
import gymWindowImg from '../images/gym-window.png'

const FEATURES = [
  {
    type: 'image',
    image: runnersImg,
    title: 'ЛУЧШИЕ ХАРАКТЕРИСТИКИ',
  },
  {
    type: 'text',
    title: 'НИЗКАЯ СТОИМОСТЬ ВЛАДЕНИЕ',
    text: 'Надёжность оборудования обеспечивает низкие затраты на сервисное обслуживание, так по стоимости затрат на эксплуатацию TRUE выигрывает у конкурентов.',
  },
  {
    type: 'text',
    title: 'ВЫСОКОЕ КАЧЕСТВО И НАДЁЖНОСТЬ',
    text: 'Высокое качество тренажёров — это визитная карточка TRUE. Кроме того TRUE предоставляет до 5 лет гарантии на кардиотренажёры.',
  },
  {
    type: 'image',
    image: gymWindowImg,
    title: 'КАЧЕСТВЕННЫЕ И ОПЕРАТИВНЫЙ СЕРВИС',
  },
]

const Card = ({ feature }) => {
  if (feature.type === 'image') {
    return (
      <div className="relative h-64 overflow-hidden lg:h-72">
        <img
          src={feature.image}
          alt={feature.title}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
        <div className="absolute bottom-0 left-0 p-5">
          <h3 className="max-w-[200px] font-heading text-lg font-bold leading-snug text-white">
            {feature.title}
          </h3>
          <span className="mt-2 block h-[3px] w-8 bg-accent-yellow" />
        </div>
      </div>
    )
  }

  return (
    <div className="flex h-64 flex-col bg-brand-blue p-6 lg:h-72 lg:p-7">
      <h3 className="font-heading text-lg font-bold leading-snug text-white">
        {feature.title}
      </h3>
      <span className="mt-2 block h-[3px] w-8 bg-accent-yellow" />
      <p className="mt-4 text-sm leading-relaxed text-white/90">{feature.text}</p>
    </div>
  )
}

const FeatureGrid = () => {
  return (
    <section className="bg-[#f4f5f6] px-4 py-0 lg:py-0">
      <div className="mx-auto grid max-w-7xl grid-cols-1 lg:grid-cols-2">
        {FEATURES.map((feature) => (
          <Card key={feature.title} feature={feature} />
        ))}
      </div>
    </section>
  )
}

export default FeatureGrid
