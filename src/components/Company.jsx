import React from 'react'
import { FaFacebook, FaGoogle, FaInstagram, FaLinkedin, FaMicrosoft } from 'react-icons/fa';

const Company = () => {
  return (
    <div className='py-20 bg-white'>
        <div className='container mx-auto px-6'>
            <p className='flex mb-16 text-xl text-bold md:text-2xl text-center justify-center'>Trusted By Leading Companies</p>
            {/* company icons */}
            <div className='flex flex-wrap items-center justify-center gap-12'>
                <div className='w-20 h-20 rounded-full border border-black flex items-center justify-center hover:scale-105 duration-300 transition cursor-pointer'>
                    <FaMicrosoft className='w-12 h-12 text-primary'/>
                </div>

                <div className='w-20 h-20 rounded-full border border-black flex items-center justify-center hover:scale-105 duration-300 transition cursor-pointer'>
                    <FaFacebook className='w-12 h-12 text-primary'/>
                </div>

                <div className='w-20 h-20 rounded-full border border-black flex items-center justify-center hover:scale-105 duration-300 transition cursor-pointer'>
                    <FaLinkedin className='w-12 h-12 text-primary'/>
                </div>

                <div className='w-20 h-20 rounded-full border border-black flex items-center justify-center hover:scale-105 duration-300 transition cursor-pointer'>
                    <FaInstagram className='w-12 h-12 text-primary'/>
                </div>

                <div className='w-20 h-20 rounded-full border border-black flex items-center justify-center hover:scale-105 duration-300 transition cursor-pointer'>
                    <FaGoogle className='w-12 h-12 text-primary'/>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Company;