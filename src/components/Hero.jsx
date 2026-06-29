import React from 'react'
import heroImg from '../images/hero-gym.png'

const Hero = () => {
  return (
    <section className="relative h-[420px] w-full overflow-hidden lg:h-[560px]">
      {/* Background image (replace with video if needed) */}
      <img
        src={heroImg}
        alt="Тренировка в фитнес-клубе с оборудованием TRUE"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-black/35" />

      <div className="relative z-10 flex h-full flex-col items-center justify-center px-4 text-center">
        <button
          aria-label="Воспроизвести видео"
          className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-brand-blue/90 transition-transform hover:scale-105 lg:h-20 lg:w-20"
        >
          <svg width="22" height="26" viewBox="0 0 22 26" fill="white" aria-hidden="true">
            <path d="M0 0L22 13L0 26V0Z" />
          </svg>
        </button>

        <h1 className="font-heading text-2xl font-bold text-white drop-shadow-lg lg:text-4xl">
          TRUE FITNESS — ПРЕМИУМ
          <br />
          ТРЕНАЖЁРЫ ИЗ США
        </h1>
      </div>
    </section>
  )
}

export default Hero
