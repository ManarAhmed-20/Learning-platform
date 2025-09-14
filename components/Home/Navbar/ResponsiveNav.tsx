'use client'
import React ,{useState} from 'react'
import Nav from './Nav'
import MobileNav from './MobileNav'

const ResponsiveNav = () => {
  const [showNav, setShowNav] = useState(false);
  const showHandler =()=> setShowNav(true);
  const hideHandler =()=> setShowNav(false);
  return <>
  <Nav openNav={showHandler}/>
  <MobileNav openNav={showNav} closeNav={hideHandler}/>
  </>
}

export default ResponsiveNav