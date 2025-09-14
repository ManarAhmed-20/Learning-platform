import React from 'react'
import HeroContent from './HeroContent'
import Image from 'next/image'

const Hero = () => {
    return (
        <div className="w-full pt-[4vh] md:pt-[12vh] h-screen bg-indigo-950">
            <div className="flex justify-center flex-col w-4/5 h-full mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-12">
                    <HeroContent/>
                    <Image src="/images/hero.png" width={800} height={600} alt='hero photo'
                        className='transition-all duration-100 hover:scale-105 hidden lg:block'/>
                </div>
            </div>
        </div>
    )
}

export default Hero