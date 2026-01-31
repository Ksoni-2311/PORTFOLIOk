import React, { useState } from 'react'
import { Highlighter } from '../components/Highlighter'
import re from '../assets/react.svg'
import tail from '../assets/Tailwind.png'
import C from '../assets/C.png'
import Cpp from '../assets/Cpp.png'
import Exprs from '../assets/Express.png'
import Git_1 from '../assets/Git.png'
import Github from '../assets/Github.png'
import Html from '../assets/Html.png'
import JS from '../assets/JS.png'
import mongodb from '../assets/mongodb.png'
import Node from '../assets/Nodejs.png'
import Postman from '../assets/Postman.png'
import Py from '../assets/Py.png'
import mysql from '../assets/mysql.png'
import { BorderBeam } from '../components/BorderBeam '
import AboutMe from '../components/AboutMe'

const Skills = () => {

  const [currentCategory,setCurrentCategory]=useState("ALL")

  const skillsets = [
    { category: "FRONTEND", name: "React", icon: re },
    { category: "FRONTEND", name: "Tailwind", icon: tail },
    { category: "LANGUAGES", name: "C", icon: C },
    { category: "LANGUAGES", name: "Cpp", icon: Cpp },
    { category: "BACKEND", name: "Express", icon: Exprs },
    { category: "ALL", name: "Git", icon: Git_1 },
    { category: "ALL", name: "Github", icon: Github },
    { category: "FRONTEND", name: "Html5", icon: Html },
    { category: "BACKEND", name: "Javascript", icon: JS },
    { category: "BACKEND", name: "Mongodb", icon: mongodb },
    { category: "BACKEND", name: "Nodejs", icon: Node },
    { category: "ALL", name: "Postman", icon: Postman },
    { category: "LANGUAGES", name: "Python", icon: Py },
    { category: "LANGUAGES", name: "Mysql", icon: mysql },
  ]

  const filterSkillSet = currentCategory==="ALL" ?skillsets:skillsets.filter((items)=> items.category.toUpperCase()===currentCategory) 


  return (
    <>
    <div className='w-full min-h-screen bg-black text-white pt-20 flex justify-center items-center overflow-hidden'>

      <div className='w-[90%] min-h-[90%]  p-10 rounded-xl '>

        
        {/* Title */}
        <p className='text-4xl sm:text-6xl md:text-7xl text-center font-bold'>
          {/* <Highlighter action="underline" color="#FF9800">
          </Highlighter> */}
            SKILLS
        </p>

        {/* Filter Buttons */}
        <div className='flex gap-6 mt-8 justify-center text-lg '>
          {["ALL", "FRONTEND", "BACKEND", "LANGUAGES"].map((item, i) => (
            <button
              key={i}
              className={`hover:text-amber-300 transition hover:border-b-2 transition-easy pb-3 ${
                currentCategory===item?"text-amber-400 border-amber-400 border-b-2":"text-white"
              }`}
             
              onClick={()=>{setCurrentCategory(item) 
              }}
            >
              {item}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 gap-8 place-items-center mt-10 w-full'>

          {filterSkillSet.map((item, index) => (
            <div
              key={index}
              // flex-col gives diff result 
              className='bg-transparent p-6 rounded-xl flex flex-col- items-center justify-between gap-3 hover:scale-115 transition relative overflow-hidden"'
            >
              <img
                src={item.icon}
                alt={item.name}
                className='h-16 w-16 object-contain'
              />

              <p className='text-lg font-medium'>
                {item.name}
              </p>
              <BorderBeam
                duration={6}
                size={200}
                className="from-transparent via-red-500 to-transparent"
                delay={index}
              />
            </div>
          ))}

        </div>

      </div>

    </div>
      
    </>
  )
}

export default Skills
