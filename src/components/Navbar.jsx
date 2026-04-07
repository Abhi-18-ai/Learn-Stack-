import React, { useState } from 'react'
import { FaArrowRight, FaBars } from 'react-icons/fa';
import { FaArrowRightLong, FaXmark } from 'react-icons/fa6';
import { assets } from '../assets/image';

const Navbar = () => {
    const [showMenu,setShowMenu]=useState(false)
  return (
    <div className='w-full fixed top-0 z-40 backdrop-blur-2xl'>
        <div className='flex items-center justify-between px-5 py-3 sm:px-12 md:px-18 lg:px-30'>
            {/* left side */}
            <div>
                {/* <span className='text-3xl font-bold text-dark'></span> */}
                <img src={assets.logo} alt=""  className='h-20 w-20 rounded-sm '/>
                <div className='w-4 h-4 bg-primary rounded-full'></div>
            </div>

            {/* middle menu */}
            <div className='hidden md:flex items-center space-x-6 text-dark/80 font-semibold'>
                <a href="#home">Home</a>
                <a href="#service">Services</a>
                <a href="#work">Our Work</a>
                <a href="#contact">Contact Us</a>
            </div>
            {/* right side */}
            {/* <div className='hidden md:block'>
              <button className='px-6 py-2.5 bg-primary text-dark font-semibold rounded-full cursor-pointer flex items-center gap-2'>
                Contact Me
                <FaArrowRightLong/>
              </button> 
             </div> */}
            {/* mobile view */}
            <div className='md:hidden z-10'>
              {
                showMenu ?
                <FaXmark onClick={()=>setShowMenu(!showMenu)} className='text-xl text-dark'/>:
                <FaBars onClick={()=>setShowMenu(!showMenu)} className='text-xl text-dark'/>
              }
              
              
            </div>
        </div>
        {/* mobile version menu */}
        {
          showMenu &&(
            <div className='md:hidden flex flex-col items-center justify-center space-y-6 fixed bg-primary/50 w-64 top-0 right-0 h-scree rounded-s-lg'>
                <a onClick={()=>setShowMenu(!showMenu)} href="#home">Home</a>
                <a onClick={()=>setShowMenu(!showMenu)} href="#service">Services</a>
                <a onClick={()=>setShowMenu(!showMenu)} href="#work">Our Work</a>
                <a onClick={()=>setShowMenu(!showMenu)} href="#contact">Contact Us</a>

            </div>
          )
        }
    </div>

  )
}

export default Navbar;