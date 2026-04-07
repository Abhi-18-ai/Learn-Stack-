import React from 'react'
import { FaFacebook, FaGoogle, FaInstagram, FaLinkedin, FaTwitter } from 'react-icons/fa';

const Footer = () => {
  return (
    <div className='py-20'>
        <div className='container mx-auto px-6 sm:px-12 md:px-24 lg:px-40'>
            <div className='grid grid-cols-1 md:grid-cols-2 gap-12'>
                {/* left section */}
                <div>
                    <div className='mb-4'>
                        <span className='text-dark text-2x font-semibold'>Learn Stack</span>
                    <div className='w-4 h-4 bg-primary rounded-full '></div>
                    </div>
                    <p className='mb-4 text-dark/60'>Whether you're lauching a new business or lokking to elevate.</p>
                    <div className='flex items-center gap-6 py-2 font-semibold text-dark'>
                        <a href="#home">Home</a>
                        <a href="#service">Services</a>
                        <a href="#work">Our Work</a>
                        <a href="#cotact">Contact us</a>
                    </div>
                </div>  
                  {/*right section  */}
                <div>
                    <h3 className='text-dark text-xl font-semibold mb-3'>Subscribe to our newsletter</h3>
                    <p className='text-sm text-dark'>The latest News , Article set to your inbox weekly.</p>
                    <div className='mt-4 flex flex-col md:flex-row items-start gap-2'>
                        <input className='w-full px-6 py-3 border border-dark/40 rounded outline-none placeholder:text-sm placeholder:text-dark/60' 
                        placeholder='Enter your Email'
                        type="email" />
                        <button className='px-6 py-3 bg-primary rounded text-dark font-semibold cursor-pointer'>Subscribe</button>
                    </div>
                </div>
            </div>
            <div className='mt-6 border-t border-t-dark/40 py-4 flex flex-col md:flex-row items-start gap-6 justify-between'>
                <p>Copyright 2025   @ Abhishek Kumar. All Right Resreved </p>
                <div className='flex items-center gap-4 text-xl text-primary cursor-pointer'>
                    <FaFacebook/>
                    <FaGoogle/>
                    <FaInstagram/>
                    <FaLinkedin/>
                    <FaTwitter/>
                </div>
            </div>

        </div>

    </div>
  )
}

export default Footer;