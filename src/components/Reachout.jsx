import React from 'react'
import Title from './Title'
import assets from '../assets/assets'
import { motion } from "motion/react"
import toast from 'react-hot-toast'

const Reachout = () => {
  const onSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    formData.append("access_key", "80d43e7b-c6af-4366-b6da-acf964177cd1");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });

      const data = await response.json();
      if (data.success) {
        toast.success('Form submitted successfully')
        event.target.reset()
      }
      else {
        toast.error(error.message)
      }
    }
    catch (error) {
      toast.error(error.message)
    }

  };
  return (
    <motion.div 
    initial="hidden"
    whileInView="visible"
    viewport={{once:true}}
    
    id='contact-us' className='flex flex-col gap-6 px-5 items-center sm:px-25 md:px-34 pt-30 dark:text-white dark:bg-black text-gray-700'>
      <Title title='Reach out to us' description='From strategy to execution, we craft digital solutions that move your business forward.' />

      <div>
        <motion.form 
        initial={{opacity:0, y:40}}
        whileInView={{opacity:1, y:0}}
        viewport={{once:true}}
        transition={{duration:0.4}}

        action="" onSubmit={onSubmit} className='grid max-sm:grid-cols-1 grid-cols-2 max-sm:gap-4 gap-8'>
          <div>
            <p className='mb-2 text-sm font-medium'>Enter your name</p>
            <div className='flex pl-3 rounded-lg border border-gray-300 dark:border-gray-600'>
              <img src={assets.person_icon} alt="" />
              <input type="text" name="name" placeholder='Enter your name' className='w-full p-3 text-sm outline-none' required />
            </div>
          </div>

          <div>
            <p className='mb-2 text-sm font-medium'>Email</p>
            <div className='flex pl-3 rounded-lg border border-gray-300 dark:border-gray-600'>
              <img src={assets.email_icon} alt="" />
              <input type="email" name="email" placeholder='Enter your email' className='w-full p-3 text-sm outline-none' required />
            </div>
          </div>

          <div className='sm:col-span-2'>
            <p className='mb-2 text-sm font-medium'>Message</p>
            <textarea rows={8} name="message" placeholder='Write your message' id="" className='w-full outline-none p-3 rounded-lg border border-gray-300 dark:border-gray-600' required />
          </div>

          <button type='submit' className='w-max flex items-center gap-2 bg-primary cursor-pointer transition-all duration-200 px-8 py-3 rounded-full text-xl hover:scale-95 border dark:border-gray-600 text-white'>Submit <img src={assets.arrow_icon} alt="" className='w-4' /></button>
        </motion.form>
      </div>
    </motion.div>
  )
}

export default Reachout
