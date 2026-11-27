import React, { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/hero'
import Trustedby from './components/Trustedby'
import Services from './components/Services'
import OurWork from './components/OurWork'
import Teams from './components/Teams'
import ReachOutToUs from './components/Reachout'
import { Toaster } from 'react-hot-toast'

const App = () => {
  const [theme,setTheme] = useState(localStorage.getItem('theme') ? localStorage.getItem('theme') : 'light')
  return (
    <div>
      <Toaster/>
      <Navbar theme={theme} setTheme ={setTheme}/>
      <Hero/>
      <Trustedby></Trustedby>
      <Services></Services>
      <OurWork/>
      <Teams/>
      <ReachOutToUs/>
      
    </div>
  )
}

export default App
