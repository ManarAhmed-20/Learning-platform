import Image from 'next/image';
import React from 'react'
import { FaStar } from 'react-icons/fa';
type Props={
  image:string,
  name: string,
  role:string,
};
const SliderCard = ({image ,name,role}:Props) => {
  return (
    <div className='flex flex-wrap sm:flex-nowrap items-center justify-center '>
      <div className='h-full w-full'>
        <Image src={image} alt="image" width={350} height={350} className='w-full h-full'/>
      </div>
      <div className='mt-6 mb-7 box-border pl-9'>
        <div className='flex items-center'>
          <FaStar className='xl:w-7 xl:h-7 md:w-5 md:h-5 w-4 h-4 text-yellow-600'/>
          <FaStar className='xl:w-7 xl:h-7 md:w-5 md:h-5 w-4 h-4 text-yellow-600'/>
          <FaStar className='xl:w-7 xl:h-7 md:w-5 md:h-5 w-4 h-4 text-yellow-600'/>
          <FaStar className='xl:w-7 xl:h-7 md:w-5 md:h-5 w-4 h-4 text-yellow-600'/>
          <FaStar className='xl:w-7 xl:h-7 md:w-5 md:h-5 w-4 h-4 text-yellow-600'/>
        </div>
        <p className='mt-6 text-gray-500 w-[95%] md:w-[80%] text-xs md:tex-sm lg:text-base font-semibold'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Delectus architecto quos optio quis consectetur placeat, cumque recusandae provident soluta sunt! Ad esse beatae quod dolore.</p>
        <div className='mt-7'>
          <h1 className='text-xl text-black font-semibold'>{name}</h1>
          <p className='text-lg text-gray-700 '>{role}</p>
        </div>
      </div>
    </div>
  )
}

export default SliderCard