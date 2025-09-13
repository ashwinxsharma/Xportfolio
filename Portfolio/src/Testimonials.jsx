import React from 'react'
import GradientText from './GradientText'
import { FaUserTie } from "react-icons/fa6";

const Testimonials = () => {
  return (
    <div className=' mt-[7vw]'>
        <div className=' text-center  '>
                                <h1 className=' text-gray-700 text-[1.7vw] font-sans tracking-wide font-semibold '>My Client says</h1>
                                
                                <GradientText
                                  colors={["#40ffaa", "#4079ff", "#40ffaa", "#4079ff", "#40ffaa"]}
                                  animationSpeed={3}
                                  showBorder={false}
                                  className="custom-class text-[3vw] font-sans tracking-wide font-semibold"
                                >
                                 Testimonials
                                </GradientText>
                            </div>
                            <div className=' text-white flex gap-[13vw] mt-[5vw] ml-[7vw] p-[1.2vw]'>
                        <div className=' w-[30vw]  rounded-4xl bg-gray-900 h-[17vw] p-[1.3vw]'>
                        <h1 className=' text-violet-950 text-[2.3vw] text-center ml-[13vw] mt-[1.3vw] mb- font-semibold font-sans'> <FaUserTie /> </h1>
                            <h1 className=' text-violet-950 text-[1.9vw] text-center font-semibold font-sans'>Jessica Park</h1>
                            <p className=' text-[1.3vw] tracking-wide p-[1.3vw] text-center font-sans font-light'>A really good job, all aspects of the project were done well. Very creative and thoughtful.</p>
                        </div>
                        <div className=' w-[30vw]  rounded-4xl bg-gray-900 h-[17vw] p-[1.3vw]'>
                         <h1 className=' text-violet-950 text-[2.3vw] text-center ml-[13vw] mt-[1.3vw] mb- font-semibold font-sans'> <FaUserTie /> </h1>
                            <h1 className=' text-violet-950 text-[1.9vw] text-center font-semibold font-sans'>Jhon Doe </h1>
                            <p className=' text-[1.3vw] tracking-wide p-[1.3] text-center font-sans font-light'>
                           A really good job, all aspects of the project were done well. Very creative and thoughtful.</p>
                        </div>
                       
                        
                       </div>
    </div>
  )
}

export default Testimonials