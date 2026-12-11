import React, { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/hero'
import Trustedby from './components/Trustedby'
import Services from './components/Services'
import OurWork from './components/OurWork'
import Teams from './components/Teams'
import ReachOutToUs from './components/Reachout'
import { Toaster } from 'react-hot-toast'
import Footer from './components/footer'

const App = () => {
  const [theme,setTheme] = useState(localStorage.getItem('theme') ? localStorage.getItem('theme') : 'light')
  return (
    <div className='dark:bg-black'>
      <Toaster/>
      <Navbar theme={theme} setTheme ={setTheme}/>
      <Hero/>
      <Trustedby></Trustedby>
      <Services></Services>
      <OurWork/>
      <Teams/>
      <ReachOutToUs/>
      <Footer theme={theme}/>
      
    </div>
  )
}

export default App
