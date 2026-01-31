import React from 'react'
import { TypingAnimation } from '../components/TypingAnimation'
import AboutMe from '../components/AboutMe'
import MyDocker from '../components/MyDocker'
import Mypic from '../assets/1.png'
import { BackgroundLines } from '../components/background-lines'
// import { DottedGlowBackground } from '../components/dotted-glow-background'
const Home = () => {
  const homeDisplayText = ["Secure Websites", "Responsive Designs", "Fast Performance", "User-Friendly Interfaces"]
  return (
    <>
      {/* <DottedGlowBackground
        className="pointer-events-none mask-radial-to-90% mask-radial-at-center opacity-20 dark:opacity-100"
        opacity={0.7}
        gap={10}
        radius={1.6}
        colorLightVar="--color-neutral-500"
        glowColorLightVar="--color-neutral-600"
        colorDarkVar="--color-neutral-500"
        glowColorDarkVar="--color-sky-800"
        backgroundOpacity={0}
        speedMin={0.3}
        speedMax={1.6}
        speedScale={1}
      /> */}
      <div className=' bg-amber-50 h-screen  flex'>
        <div className='flex bg-green-950 w-3/5 items-center justify-center text-2xl text-white '>
          {/* <span className='fixed top-[20%] left-[0%]'> Welcome To my Portfolio</span> */}
          <div className="bg-gradient-to-r from-green-700 to-green-900 w-4/5 h-3/5 text-black flex flex-col items-center justify-center space-y-4 rounded-xl shadow-xl text-4xl">

            <span className="font-semibold">
              Hi, I'm <span className="text-blue-100 font-bold">Keshav Soni</span>
            </span>

            <p className="text-center text-3xl">
              A Passionate <span className="font-bold text-emerald-500">Full-Stack Developer</span>
            </p>
            <p className="text-center text-2xl">
              <span className="font-bold text-lime-400">and an enthusiastic Tech Explorer</span>
            </p>

            <p className="text-3xl">
              I Build{" "}
              <span className="text-shadow-gray-950 font-semibold">
                <TypingAnimation words={homeDisplayText} className='' />
              </span>
            </p>
            <div className='text-xl max-w-[60%] flex items-center justify-center '>
              <MyDocker />
            </div>
          </div>

        </div>
        <div className=' w-2/5 flex items-center justify-center bg-gradient-to-r from-green-950 to-black  '>
          <img src={Mypic} alt="" className='size-[65%] bg-transparent rounded-[25%]' />
        </div>
      </div>
      <div>
        <AboutMe />
      </div>
    </>
  )
}

export default Home