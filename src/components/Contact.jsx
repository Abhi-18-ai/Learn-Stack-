import React, { useRef } from 'react'
import emailjs from 'emailjs-com'
import { FaUser } from 'react-icons/fa'
import { FaArrowRightLong } from 'react-icons/fa6'

const Contact = () => {

  const formRef = useRef()

  const sendEmail = (e) => {
    e.preventDefault()

    emailjs.sendForm(
      'service_e9drjvo',   // e.g. service_xxxxx
      'template_dx8tra6',  // e.g. template_xxxxx
      formRef.current,
      '7zzMIQLf31PBa4ZQ2'    // e.g. AbCdEf123
    )
    .then(() => {
      alert('Message Sent Successfully ✅')
      formRef.current.reset()
    })
    .catch((error) => {
      alert('Failed ❌ ' + error.text)
    })
  }

  return (
    <div id='contact' className='py-20 bg-white'>
      <div className='container mx-auto px-6'>
        
        <div className='text-center mb-16'>
          <h1 className='text-4xl text-dark md:text-5xl mb-6'>
            Reach out to Us
          </h1>
          <p className='text-xl text-dark/60 max-w-xl mx-auto'>
            Let's talk! whether it is quick question or a big project.
          </p>
        </div>

        {/* contact form */}
        <div className='max-w-2xl mx-auto'>
          <form ref={formRef} onSubmit={sendEmail}>
            
            <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
              
              {/* Name */}
              <div>
                <label className='block mb-2 text-dark'>Your Name</label>
                <div className='flex items-center gap-4 py-2 pl-4 rounded border border-dark/40'>
                  <FaUser />
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="Enter Your Name"
                    className='w-full outline-none placeholder:text-dark/40 placeholder:text-sm'
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className='block mb-2 text-dark'>Your Email</label>
                <div className='flex items-center gap-4 py-2 pl-4 rounded border border-dark/40'>
                  <FaUser />
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="Enter Your Email"
                    className='w-full outline-none placeholder:text-dark/40 placeholder:text-sm'
                  />
                </div>
              </div>

            </div>

            {/* Message */}
            <div className='mt-6'>
              <label className='block mb-2 text-dark'>Your Message</label>
              <textarea
                name="message"
                required
                className='w-full h-40 px-6 py-6 outline-none border border-dark/45 rounded'
                placeholder='Enter Your message...'
              />
            </div>

            <button
              type="submit"
              className='bg-primary px-6 py-3 rounded-full text-dark font-semibold cursor-pointer flex items-center gap-2 mt-5'
            >
              Submit <FaArrowRightLong />
            </button>

          </form>
        </div>

      </div>
    </div>
  )
}

export default Contact;
