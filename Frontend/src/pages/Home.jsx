import React from 'react'
import { TypingAnimation } from '../components/TypingAnimation'

const Home = () => {
  const homeDisplayText = ["Secure Websites", "Responsive Designs", "Fast Performance", "User-Friendly Interfaces"]
  return (
    <div className=' bg-amber-50 h-screen  flex'>
      <div className='flex bg-amber-800 w-3/5 items-center justify-center text-2xl text-white '>
        <div className="bg-amber-200 w-4/5 h-3/5 text-black flex flex-col items-center justify-center space-y-4 rounded-xl shadow-xl text-4xl">

          <span className="font-semibold">
            Hi, I'm <span className="text-amber-600 font-bold">Keshav Soni</span>
          </span>

          <p className="text-center text-3xl">
            A Passionate <span className="font-bold text-gray-800">Full-Stack Developer</span>
          </p>

          <p className="text-2xl">
            I Build{" "}
            <span className="text-amber-700 font-semibold">
              <TypingAnimation words={homeDisplayText}  className='' />
            </span>
          </p>

        </div>

      </div>
      <div className='bg-amber-600 w-2/5 flex items-center justify-center '>
        d2
      </div>
    </div>
  )
}

export default Home