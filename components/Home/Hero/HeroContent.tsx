import React from 'react'

const HeroContent = () => {
  return (
    <div>
        <h1 className='text-3xl sm:text-4xl md:text-5xl ig:text-6xl xl:text-7xl font-bold md:leading-[3rem] lg:leading-[3.5rem] xl:leading-[4rem] text-white'>Best online platform for education</h1>
        <p className='mt-6 text-sm md:text-base text-gray-300'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Beatae deleniti rerum reprehenderit earum at praesentium itaque debitis non, maiores officiis!</p>
        <div className='mt-8 flex items-center space-x-4'>
            <button className='md:px-12 md:py-2.5 px-6 py-1.5 text-white font-semibold text-sm md:text-lg transition-all duration-100 rounded-lg bg-green-700 hover:bg-green-900'>Get Started</button>
            <button className='md:px-12 md:py-2.5 px-6 py-1.5 text-white font-semibold text-sm md:text-lg transition-all duration-100 rounded-lg bg-yellow-700 hover:bg-yellow-900'>Learn More</button>
        </div>

        <div className='flex items-center flex-wrap space-x-16 mt-8 text-center'>
            <div>
                <p className='md:text-xl lg-text-2xl text-base text-white font-bold'>260+</p>
                <div className='w-[80px] h-[4px] bg-green-600 mt-2 mb-2 rounded-lg '></div>
                <p className='md:text-lg text-sm text-gray-300'>Tutors</p>
            </div>
            <div>
                <p className='md:text-xl lg-text-2xl text-base text-white font-bold'>2260+</p>
                <div className='w-[80px] h-[4px] bg-blue-600 mt-2 mb-2 rounded-lg '></div>
                <p className='md:text-lg text-sm text-gray-300'>Students</p>
            </div>
            <div>
                <p className='md:text-xl lg-text-2xl text-base text-white font-bold'>60+</p>
                <div className='w-[80px] h-[4px] bg-pink-600 mt-2 mb-2 rounded-lg '></div>
                <p className='md:text-lg text-sm text-gray-300'>Courses</p>
            </div>
        </div>
    </div>
  )
}

export default HeroContent