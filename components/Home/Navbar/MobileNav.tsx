import React from 'react'
import { navLinks } from '@/constant/constant'
import Link from 'next/link'
import { CgClose } from 'react-icons/cg'

type props={
    openNav:boolean,
    closeNav:()=>void;
}
const MobileNav = ({openNav,closeNav}:props) => {
  const open = openNav? "translate-x-0" : "translate-x-[-100%]"
  return (
    <div>
      <div className={`fixed ${open} top-0 transform transition-all duration-500 z-[10000] left-0 right-0 bottom-0 bg-black opacity-70 w-full h-[100vh]`} />
      <div className={`text-white ${open} flex flex-col fixed p-10 h-full transform transition-all duration-500 delay-200 w-[70%] sm:w-[50%] bg-indigo-900 space-y-6 z-[10006]`}>
        {navLinks.map((link) => {
          return <Link key={link.id} href={link.url}>
            <p className="hover:text-yellow-300 block text-white font-bold text-[15px] border-b-[1.5px] text-center pb-2 border-white sm:text-[20px]">{link.label}</p>
          </Link>
        })}
              <CgClose onClick={closeNav} className="absolute top-[0.8rem] right-[1.3rem] sm:w-8 sm:h-8 w-9 text-white"/>

      </div>
    </div>
  )
}

export default MobileNav