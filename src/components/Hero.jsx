
import React from 'react'
import {assets} from '../assets/image'

const Hero = () => {
  return (
    <div className='w-full py-40 '>
        <div className='container mx-auto px-6 '>
            <div className='flex items-center mx-auto gap-4 border border-primary/60 rounded-full pl-2 py-2 w-full text-xs md:text-base md:w-[25%] mb-12 '>
                <div className='flex items-center space-x-3'>
                    <img className='w-8 h-8 rounded-full object-cover object-center' src={assets.image1} alt="" />
                    <img className='w-8 h-8 rounded-full object-cover object-center' src={assets.image2} alt="" />
                    <img className='w-8 h-8 rounded-full object-cover object-center' src={assets.image3} alt="" />
                    <img className='w-8 h-8 rounded-full object-cover object-center' src={assets.image4} alt="" />
                
                </div>
                <span>Trusted By 20k+ people</span>
            </div>
            <h1 className='text-center text-dark text-4xl sm:text-5xl md:text-6xl lg:text-7xl mb:6'>
                <span>We Help Brands grow With</span>
                <br />
                <span className='text-primary'>Performance</span>
                <span>Marketing</span>
            </h1>
            <p className='max-w-xl mx-auto text-2xl font-thin text-dark text-center mb-12 mt-1.5 '>At our agency, We take pride in delivering impactful solution that combine Creativity,Strategy and technology.</p>
            <div className='flex mb-6 items-center justify-center gap-12'>
                <button className='px-6 py-2.5 bg-primary rounded-full text-dark font-semibold cursor-pointer'>Contact for query</button>
                <button className='px-6 py-2.5 bg-dark rounded-full text-white font-semibold cursor-pointer'>Digital Marketing</button>
            </div>
            {/* image */}
            <div className='max-w-5xl mx-auto mt-16 rounded-2xl shadow overflow-hidden'>
                <img className='h-full w-full object-cover' src={assets.imageb} alt="" />
            </div>
        </div>
    </div>
  )
}

export default Hero;