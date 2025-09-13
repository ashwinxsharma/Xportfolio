import React from 'react'
import { FaCheckCircle } from "react-icons/fa";
import GradientText from './GradientText';


const Experience = () => {
  return (
    <div className=' mt-[7vw] '>
    <div className=' text-center'>
        <h1 className=' text-gray-700 text-[1.7vw] font-sans tracking-wide font-semibold'>My Abilities</h1>
        
        <GradientText
          colors={["#40ffaa", "#4079ff", "#40ffaa", "#4079ff", "#40ffaa"]}
          animationSpeed={3}
          showBorder={false}
          className="custom-class text-[3vw] font-sans tracking-wide font-semibold"
        >
         My  Experience
        </GradientText>
    </div>

    <div className=' flex flex-col ml-[27vw] mt-[5vw] border-0.5 w-[46vw] h-[41vw] rounded-2xl border-white bg-gray-900'>

    <h1 className=' text-violet-950 font-sans tracking-wide font-semibold mt- text-[1.7vw] p-[4.2vw] text-center'>Front end development</h1>
    <div className=' text-violet-950   text-[1.7vw] grid grid-cols-2 gap-[6vw] p-[0.5vw] ml-[2.3vw]'>
        <h1 className=' text-white gap-3 flex '> <FaCheckCircle className=' text-violet-950' /> React js</h1>
        <h1 className=' text-white gap-3 flex'> <FaCheckCircle className=' text-violet-950' /> Tailwind CSS</h1>
        <h1 className=' text-white gap-3 flex'> <FaCheckCircle className=' text-violet-950' /> HTML</h1>
        <h1 className=' text-white gap-3 flex'> <FaCheckCircle className=' text-violet-950' /> GIT</h1>
        <h1 className=' text-white gap-3 flex'> <FaCheckCircle className=' text-violet-950' /> Javascript</h1>
        <h1 className=' text-white gap-3 flex'> <FaCheckCircle className=' text-violet-950' /> Figma</h1>
    </div>
    </div>
    </div>
  )
}

export default Experience