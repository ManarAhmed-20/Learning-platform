import Image from 'next/image'
import React from 'react'
import { FaBriefcase } from 'react-icons/fa'

const Feature = () => {
  return (
    <div className='pt-16 pb-16'>
      <div className='mt-8 grid grid-cols-1 xl:grid-cols-2 items-center content-center gap-16 w-[80%] mx-auto'>
        <Image src="/images/f.png" alt='image' width={1000} height={1000} />
        <div>
          <div className='flex items-center space-x-4'>
            <div className='w-12 h-12 bg-rose-600 rounded-full flex items-center justify-center flex-col'>
              <FaBriefcase className='h-6 w-6 text-white ' />
            </div>
            <h1 className='text-xl text-black font-semibold'>Premium learning experience</h1>
          </div>
          <h1 className='text-2xl sm:text-3xl md:text-4xl lg:text-6xl mt-8 font-bold md:leading-[3rem] lg:leading-[3.5rem] xl:leading-[3.9rem] text-gray-800'>Providing amazing online courses</h1>
          <div className='mt-6 mb-4'>
            <h1 className='text-lg md:text-2xl text-gray-600'>Master the skills that matter to you</h1>
            <p className='text-sm md:text-base text-gray-500 mt-4'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quam ipsa recusandae fuga illum vitae, molestias dolor distinctio vero? Ut, quia.</p>
          </div>
          <div className='mt-6 mb-4'>
            <h1 className='text-lg md:text-2xl text-gray-600'>Increase your learning skills</h1>
            <p className='text-sm md:text-base text-gray-500 mt-4'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quam ipsa recusandae fuga illum vitae, molestias dolor distinctio vero? Ut, quia.</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Feature