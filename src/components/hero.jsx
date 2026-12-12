import React from 'react'
import Images from '../assets/assets'
import { motion } from "motion/react"


const hero = () => {
  return (
    <div id='hero' className='flex flex-col items-center py-25 dark:bg-black text-center gap-8 overflow-hidden max-sm:py-15'>

      <motion.div
      initial={{opacity:0, y:20}}
      whileInView={{opacity: 1, y:0}}
      transition={{duration: 0.5, delay:0.7}}
      viewport={{once: true}}
      className='inline-flex border border-gray-400 rounded-4xl gap-1 p-2 items-center justify-center '>
        <img src={Images.group_profile} alt="" className='w-23'/>
        <p className='dark:text-white '>Trusted by 10K+ people</p>
      </motion.div>

      <motion.h1 
      initial={{opacity:0, y:40}}
      whileInView={{opacity:1, y:0}}
      transition={{duration:0.6, delay:0.8}}
      viewport={{once:true}}

      className='text-4xl  max-w-5xl font-medium sm:text-5xl md:text-6xl xl:text-[84px] xl:leading-[95px] dark:text-white'>Turning Imagination into <span className='bg-gradient-to-r from-[#5044E5] to-[#4d8cea]  bg-clip-text text-transparent'>digital</span> impact.</motion.h1>

      <motion.p 
      initial={{opacity:0, y:30}}
      whileInView={{opacity:1, y:0}}
      transition={{duration: 0.6, delay:1}}
      viewport={{once:true}}

      className='dark:text-white/75 text-xl font-medium text-gray-600 maax-w-4/5 sm:max-w-lg '>Creating meaningful connections and turning big ideas into interactive digital experiences.</motion.p>

      <motion.div 
      initial={{opacity:0, scale:0.9}}
      whileInView={{opacity:1, scale:1}}
      transition={{duration:0.6, delay:1.5}}
      viewport={{once:true}}

      className='relative '>
        <img src={Images.hero_img} alt="" className='w-full max-w-6xl'/>
        <img src={Images.bgImage1} alt="" className='absolute -top-40 -right-40 -z-1 dark:hidden sm:-top-100 sm:-right-70'/>
      </motion.div>

    </div>

  )
}

export default hero
