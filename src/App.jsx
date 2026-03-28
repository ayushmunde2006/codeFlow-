import React from 'react'
import Navbar from './Navbar.jsx'
import Hero from './Hero.jsx'
import Features from './Features.jsx'
import Pricing from './Price.jsx'
import Footer from './Footer.jsx'
import testimonials  from './Test.jsx'

function App() {
  return (
   <div className='min-h-screen bg-slate-950 text-whiite overflow-hidden'>

    <Navbar />
    <Hero />
    <Features />
    <Pricing /> 
 <testimonials />
    <Footer />
   </div>
  )
}

export default App
