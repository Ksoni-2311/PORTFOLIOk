import React from 'react'
import { InteractiveHoverButton } from '../components/InteractiveHoverButton'
import { Meteors } from '../components/Meteors '

const Contact = () => {
  return (
    <section className='w-full min-h-screen bg-black text-white flex items-center justify-center flex-col gap-10 relative overflow-hidden'>
      
      {/* Background Animation */}
      <Meteors />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center gap-10 w-full">

        <p className='text-4xl sm:text-6xl md:text-7xl font-bold'>
          CONTACT ME
        </p>

        <div className='flex flex-col gap-5 w-full sm:w-2/3 md:w-1/3 max-w-[80%]'>

          <input
            type="text"
            className='rounded-2xl py-2 px-5 bg-gray-950 border border-gray-700 focus:outline-none'
            placeholder='Name'
          />

          <input
            type="email"
            className='rounded-2xl py-2 px-5 bg-gray-950 border border-gray-700 focus:outline-none'
            placeholder='Email'
          />

          <input
            type="tel"
            className='rounded-2xl py-2 px-5 bg-gray-950 border border-gray-700 focus:outline-none'
            placeholder='Contact'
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

    </section>
  )
}

export default Contact
