import React from 'react'
import Title from './Title'
import { motion } from "motion/react"
import Images from '../assets/assets'

const OurWork = () => {
  const workData = [
    {
      title: 'Mobile app marketing',
      desc: 'We turn bold ideas into powerful digital solutions that connect, engage...',
      icon: Images.work_mobile_app
    }, {
      title: 'Dashboard management',
      desc: 'We help you execute your plan and deliver results',
      icon: Images.work_dashboard_management
    }, {
      title: 'Fitness app promotion',
      desc: 'We help you create a marketing strategy that drives result. ',
      icon: Images.work_fitness_app
    }
  ]

  //variants i.e container and item
  const container = {
    hidden:{},
    visible:{
      transition:{
        staggerChildren:0.2
      }
    }
  }
  const item = {
    hidden :{opacity:0, y:20},
    visible:{opacity:1, y:0, transition:{duration:0.5}},
  }
  return (
    <motion.div 
    initial="hidden"
    whileInView="visible"
    viewport={{once:true}}
    variants={container}

    id='our-work' className='flex flex-col gap-6 px-5 items-center sm:px-25 md:px-34 pt-30 dark:text-white dark:bg-black text-gray-700'>
      <Title title='Our latest work' description='From strategy to execution, we craft digital solutions that move your business forward. ' />

      <div className='grid sm:grid-cols-2 lg:grid-cols-3 w-full max-w-5xl gap-6'>
        {
          workData.map((work, index) => {
            return <motion.div 
           variants={item}

            key={index} className='hover:scale-102 transition-all duration-500 w-full cursor-pointer'>
              <img src={work.icon} alt="" />
              <h2 className='text-lg font-semibold mt-2 mb-2'>{work.title}</h2>
              <p className='text-sm opacity-60 w-5/6'>{work.desc}</p>
            </motion.div>
          })
        }
      </div>
    </motion.div>
  )
}

export default OurWork
