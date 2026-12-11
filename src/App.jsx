import React, { useEffect, useRef, useState } from 'react'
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
  
  const outlineRef = useRef(null)
  const dotRef = useRef(null)

  //refs for custom cursor Position tracking..
  const mouse = useRef({x:0, y:0}) //inner dot
  const position = useRef({x:0, y:0}) //outer ring

  useEffect(()=>{
    const handleMouseMove = (e)=>{
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
    }

    document.addEventListener('mousemove', handleMouseMove);

    let animationID;
    // LERP (Linear Interpolation)
    const animate = () => {
      position.current.x += (mouse.current.x - position.current.x) * 0.1
      position.current.y += (mouse.current.y - position.current.y) * 0.1

      if(dotRef.current && outlineRef.current){
        dotRef.current.style.transform = `translate3d(${mouse.current.x -6}px , ${mouse.current.y -6}px, 0)`
        outlineRef.current.style.transform = `translate3d(${position.current.x -20}px , ${position.current.y -20}px , 0)`
      }

      animationID = requestAnimationFrame(animate)
    }

    animate()

    //this is a cleanup fn.
    //For example, if you navigate to another page and component(the component in which this useeffect is written) is no longer rendered, it unmounts.
    // React then executes its cleanup function.
    return ()=>{
      document.removeEventListener('mousemove' , handleMouseMove)
      //this removes the unnecessary listenening of mouse movements.

      cancelAnimationFrame(animationID)
      // Now React can stop the animation when the component unmounts.
    }


  },[])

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
      
      {/* outer circle */}
      <div 
      ref={outlineRef}
      className='fixed top-0 left-0 h-10 w-10 rounded-full border border-primary pointer-events-none z-[9999]'
      style={{transition: 'transform 0.1s ease-out'}}
      ></div>

      {/* inner dot */}
      <div
      ref={dotRef}
      className='fixed top-0 left-0 h-3 w-3 rounded-full bg-primary pointer-events-none z-[9999]'
      ></div>

    </div>
  )
}

export default App
