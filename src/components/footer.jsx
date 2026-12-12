import React from 'react'
import assets from '../assets/assets'
import { motion } from "motion/react"

const footer = ({ theme }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className='bg-slate-50 dark:bg-gray-900  mt-20  sm:mt-40 pt-10 px-4 sm:px-10 lg:px-24 xl:px-40'>
            {/* footer top */}
            <div
                className='flex justify-between lg:items-center max-lg:flex-col gap-10 '>
                <motion.div 
                 initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay:0.3 }}
                className='space-y-5 text-sm text-gray-700 dark:text-gray-400'>
                    <img src={theme === 'dark' ? assets.logo_dark : assets.logo} className='w-32 sm:w-44' alt="" />
                    <p className='max-w-md'>From strategy to execution, we craft digital solutions that move your business forward.</p>

                    <ul className='flex gap-6'>
                        <li className='hover:text-primary' href="#home">Home</li>
                        <li className='hover:text-primary' href="#services">Services</li>
                        <li className='hover:text-primary' href="#our-work">Our Work</li>
                        <li className='hover:text-primary' href="#contact-us">Contact us</li>
                    </ul>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay:0.3}}
                >
                    <div className='text-gray-600 dark:text-gray-400'>
                        <h3 className='semi-bold'>Subscribe to our newsletter</h3>
                        <p className='text-sm mt-2 mb-6'>The latest news, articles, and resources, sent to your inbox weekly.</p>
                    </div>
                    <div className='flex gap-2 text-sm'>
                        <input type="email" placeholder='Enter your email' className='w-full p-3 text-sm outline-none rounded dark:text-gray-200 bg-transparent border border-gray-300 dark:border-gray-500' />
                        <button className='bg-primary text-white rounded px-6'>Subscribe</button>
                    </div>
                </motion.div>

            </div>
            <hr className=' border-gray-300 dark:border-gray-600 my-6' />

            {/* footer bottom */}
            <motion.div 
            initial={{opacity:0}}
            whileInView={{opacity:1}}
            viewport={{once:true}}
            transition={{duration:0.4,delay:0.3}}
            className='pb-6 text-sm text-gray-500 flex justify-center sm:justify-between gap-4 flex-wrap'>
                <p>Copyright 2027 © rohitvr46 - All Right Reserved.</p>
                <div className='flex items-center justify-between gap-4'>
                    <img src={assets.facebook_icon} alt="" />
                    <img src={assets.instagram_icon} alt="" />
                    <img src={assets.twitter_icon} alt="" />
                    <img src={assets.linkedin_icon} alt="" />
                </div>
            </motion.div>
        </motion.div>
    )
}

export default footer
