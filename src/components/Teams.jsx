import React from 'react'
import Title from './Title'
import { teamData } from '../assets/assets'
const Teams = () => {
  return (
    <div className='flex flex-col gap-6 px-5 items-center sm:px-25 md:px-34 pt-30 dark:text-white dark:bg-black text-gray-700'>
      <Title title='Meet the team' description='A passionate team of digital experts dedicated to your brands success.'/>
      <div className='grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-5'>
        {
        teamData.map((team,index)=>{
           return <div className='flex max-sm:flex-col items-center gap-5 p-4 rounded-xl border border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-900 shadow-xl shadow-gray-100 dark:shadow-white/5 hover:scale-103 transition-all duration-400'>
                <img src={team.image} alt="" className='h-12 w-12 rounded-full' />
                <div><h2 className='text-sm font-bold'>{team.name}</h2>
                <p className='text-xs opacity-60'>{team.title}</p>
                </div>
            </div>
        })
      }
      </div>
    </div>
  )
}

export default Teams
