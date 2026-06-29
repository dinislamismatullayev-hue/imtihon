import React, { useState } from 'react'
import rooftopImg from '../images/rooftop-gym.png'

const CtaForm = () => {
  const [form, setForm] = useState({ name: '', email: '', phone: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="contacts" className="relative">
      <div className="relative min-h-[480px] w-full lg:min-h-[560px]">
        <img
          src={rooftopImg}
          alt="Тренажёры TRUE на открытой площадке"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/20" />

        <div className="relative z-10 flex h-full items-center justify-center px-4 py-14 lg:px-8">
          <div className="mx-auto w-full max-w-sm bg-white p-6 shadow-xl lg:p-8">
            <h2 className="font-heading text-lg font-bold leading-snug text-[#1a1a1a] lg:text-xl">
              ПОЛУЧИТЕ ЭКСКЛЮЗИВНОЕ ПРЕДЛОЖЕНИЕ НА ТРЕНАЖЁРЫ TRUE FITNESS
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-gray-600">
              Мы будем рады проконсультировать вас и помочь с подбором оборудования.
            </p>

            {submitted ? (
              <p className="mt-6 font-heading text-sm font-semibold text-brand-blue">
                Спасибо! Мы свяжемся с вами в ближайшее время.
              </p>
            ) : (
              <form className="mt-5 flex flex-col gap-3" onSubmit={handleSubmit}>
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="ИМЯ"
                  value={form.name}
                  onChange={handleChange}
                  className="rounded-sm border border-gray-300 px-4 py-2.5 text-sm uppercase outline-none placeholder:text-gray-400 focus:border-brand-blue"
                />
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="EMAIL"
                  value={form.email}
                  onChange={handleChange}
                  className="rounded-sm border border-gray-300 px-4 py-2.5 text-sm uppercase outline-none placeholder:text-gray-400 focus:border-brand-blue"
                />
                <div className="flex items-stretch overflow-hidden rounded-sm border border-gray-300 focus-within:border-brand-blue">
                  <span className="flex items-center gap-1 border-r border-gray-300 px-3 text-sm text-gray-600">
                    🇺🇿 +998
                  </span>
                  <input
                    type="tel"
                    name="phone"
                    required
                    placeholder="(99) 999-99-99"
                    value={form.phone}
                    onChange={handleChange}
                    className="flex-1 px-3 py-2.5 text-sm outline-none placeholder:text-gray-400"
                  />
                </div>

                <button
                  type="submit"
                  className="mt-2 bg-brand-blue px-5 py-3 font-heading text-sm font-semibold text-white transition-colors hover:bg-[#0192c2]"
                >
                  ОТПРАВИТЬ
                </button>

                <p className="mt-1 text-[11px] leading-relaxed text-gray-500">
                  Нажимая на кнопку, вы даёте согласие на обработку персональных данных и соглашаетесь с политикой конфиденциальности.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default CtaForm
