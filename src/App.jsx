import React from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import IntroBanner from './components/IntroBanner'
import ProductShowcase from './components/ProductShowcase'
import FeatureGrid from './components/FeatureGrid'
import Services from './components/Services'
import CtaForm from './components/CtaForm'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      <IntroBanner />
      <ProductShowcase />
      <FeatureGrid />
      <Services />
      <CtaForm />
      <Footer />
    </div>
  )
}

export default App
