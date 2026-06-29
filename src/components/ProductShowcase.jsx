import React, { useState } from 'react'
import treadmillImg from '../images/treadmill.png'

const SLIDES_COUNT = 5

const ProductShowcase = () => {
  const [active, setActive] = useState(0)

  return (
    <section id="products" className="overflow-hidden bg-white px-4 py-14 lg:py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">
        {/* Text column */}
        <div>
          <h2 className="font-heading text-3xl font-bold leading-tight text-[#1a1a1a] lg:text-4xl">
            TRUE
            <br />
            <span className="text-brand-blue">FITNESS</span>
          </h2>
          <span className="mt-4 block h-[3px] w-10 bg-accent-yellow" />

          <p className="mt-5 max-w-sm font-heading text-sm font-semibold uppercase leading-relaxed text-[#1a1a1a] lg:text-base">
            Современное и надёжное оборудование для фитнес-клубов
          </p>

          <a
            href="#products"
            className="mt-5 inline-flex items-center gap-2 font-heading text-sm font-semibold text-brand-blue"
          >
            КАРДИО ТРЕНАЖЁРЫ
            <svg width="20" height="10" viewBox="0 0 20 10" fill="none" aria-hidden="true">
              <path d="M0 5H19M19 5L14 1M19 5L14 9" stroke="#01AEE7" strokeWidth="1.5" />
            </svg>
          </a>
        </div>

        {/* Image column with diagonal blue backdrop */}
        <div className="relative flex justify-center">
          <div
            className="absolute right-0 top-1/2 h-[110%] w-[85%] -translate-y-1/2 bg-brand-blue"
            style={{ clipPath: 'polygon(35% 0%, 100% 0%, 100% 100%, 0% 100%)' }}
            aria-hidden="true"
          />
          <img
            src={treadmillImg}
            alt="Беговая дорожка TRUE Fitness"
            className="relative z-10 w-full max-w-md drop-shadow-2xl"
          />

          {/* Carousel dots */}
          <div
            className="absolute bottom-6 left-2 z-10 flex gap-2 lg:left-6"
            role="tablist"
            aria-label="Слайды товара"
          >
            {Array.from({ length: SLIDES_COUNT }).map((_, i) => (
              <button
                key={i}
                role="tab"
                aria-selected={active === i}
                aria-label={`Слайд ${i + 1}`}
                onClick={() => setActive(i)}
                className={`h-2.5 w-2.5 rounded-full transition-colors ${
                  active === i ? 'bg-accent-yellow' : 'bg-white/60'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default ProductShowcase
