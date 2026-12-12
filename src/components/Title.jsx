import React from 'react'
import { motion } from "motion/react"

const Title = ({ title, description }) => {
  return (
    <>
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}

        className='text-4xl text-center max-sm:text-xl dark:text-white'>{title}</motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 ,delay:0.2 }}
        viewport={{ once: true }}
        className='text-xl text-gray-700 text-center max-sm:text-lg max-w-lg  dark:text-white'>{description}</motion.p>
    </>
  )
}

export default Title
