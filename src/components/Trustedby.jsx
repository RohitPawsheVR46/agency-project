import React from 'react'
import Images from '../assets/assets'
import { company_logos } from '../assets/assets'
import { motion } from "motion/react"

const Trustedby = () => {
  return (
    <motion.div 
    initial={{opacity:0, y:30}}
    whileInView={{opacity:1, y:0}}
    transition={{duration:0.6}}
    viewport={{once: true}}
    
    className='dark:bg-black'>
      <motion.h1 
      initial={{opacity:0, y:20}}
      whileInView={{opacity:1, y:0}}
      transition={{duration:0.5}}
      viewport={{once:true}}

      className='font-semibold text-center pb-7 dark:text-white leading-2.5 lg:text-2xl'>Trusted By Leading Companies</motion.h1>
      <motion.div 
      initial="hidden"
      whileInView="visible"
      transition={{ staggerChildren: 0.1}}
      viewport={{once: true}}

      className='flex items-center justify-center gap-7 flex-wrap p-4 '>
         {company_logos.map((logo,index)=>{
        return <motion.img  
        variants={{
          hidden :{opacity:0, y:10},
          visible: {opacity: 1, y:0},
        }}
        transition={{duration: 0.4}}
        key={index} src={logo} alt="" className='w-23 dark:drop-shadow-xl'/>
      })}
      </motion.div>     
    </motion.div>
  )
}

export default Trustedby