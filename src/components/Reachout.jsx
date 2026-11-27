import React from 'react'
import Title from './Title'
import assets from '../assets/assets'

const Reachout = () => {
  return (
    <div className='flex flex-col gap-6 px-5 items-center sm:px-25 md:px-34 pt-30 dark:text-white dark:bg-black text-gray-700'>
      <Title title='Reach out to us' description='From strategy to execution, we craft digital solutions that move your business forward.'/>

      <div>
        <form action="" className='grid max-sm:grid-cols-1 grid-cols-2 max-sm:gap-4 gap-8'>
          <div>
          <p className='mb-2 text-sm font-medium'>Enter your name</p>
          <div className='flex pl-3 rounded-lg border border-gray-300 dark:border-gray-600'>
            <img src={assets.person_icon} alt="" />
            <input type="text" placeholder='Enter your name' className='w-full p-3 text-sm outline-none' />
          </div>
        </div>

         <div>
          <p className='mb-2 text-sm font-medium'>Email</p>
          <div className='flex pl-3 rounded-lg border border-gray-300 dark:border-gray-600'>
            <img src={assets.email_icon} alt="" />
            <input type="text" placeholder='Enter your email' className='w-full p-3 text-sm outline-none' />
          </div>
        </div>

         <div className='sm:col-span-2'>
          <p className='mb-2 text-sm font-medium'>Message</p>      
            <textarea rows={8} placeholder='Write your message' id="" className='w-full outline-none p-3 rounded-lg border border-gray-300 dark:border-gray-600'/>
        </div>

        <button type='submit' className='w-max flex items-center gap-2 bg-primary cursor-pointer transition-all duration-200 px-8 py-3 rounded-full text-xl hover:scale-95 border dark:border-gray-600 text-white'>Submit <img src={assets.arrow_icon} alt="" className='w-4' /></button>
        </form>
      </div>
    </div>
  )
}

export default Reachout
