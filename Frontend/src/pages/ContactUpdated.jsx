import React from 'react'
import { InteractiveHoverButton } from '../components/InteractiveHoverButton'
import { Meteors } from '../components/Meteors '

const Contact = () => {
  return (
    <section className='w-full min-h-screen bg-black text-white flex items-center justify-center flex-col gap-10 relative overflow-hidden'>
      
      <Meteors />

        <p className=' sm:text-5xl md:text-6xl font-bold'>
          Get In Touch
        </p>
        <span className='text-center mt-[-2%] mb-5'>Have a project in mind? Looking to Collaborate ?Drop a message and 
        <br />lets create something amazing together </span>
      <div className="relative z-10 flex justify-center items-center gap-10 w-full">
        <div>

        

        <div className='flex flex-col gap-5 w-full sm:w-2/3 md:w-1/3 max-w-[80%]'>

          <input
            type="text"
            className='rounded-2xl py-2 px-5 bg-gray-950 border border-gray-700 focus:outline-none w-[80%]'
            placeholder='Name'
          />

          <input
            type="email"
            className='rounded-2xl py-2 px-5 bg-gray-950 border border-gray-700 focus:outline-none'
            placeholder='Email'
          />


          <textarea
            className='rounded-2xl py-3 px-5 bg-gray-950 border border-gray-700 focus:outline-none h-24 resize-none '
            placeholder='Type your message here...'
          />

        </div>

        <InteractiveHoverButton className='pr-9'>
          Let’s Connect
        </InteractiveHoverButton>
        </div>
        <div>
          d2
        </div>
      </div>

    </section>
  )
}

export default Contact
