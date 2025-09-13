import React from 'react'
import GradientText from './GradientText'
import { FaCheckCircle } from "react-icons/fa";

const Contact = () => {
  return (
    <div className=' mt-[7vw]'>

        <div className=' text-center '>
                                <h1 className=' text-gray-700 text-[1.7vw] font-sans tracking-wide font-semibold '>Get in touch</h1>
                                
                                <GradientText
                                  colors={["#40ffaa", "#4079ff", "#40ffaa", "#4079ff", "#40ffaa"]}
                                  animationSpeed={3}
                                  showBorder={false}
                                  className="custom-class text-[3vw] font-sans tracking-wide font-semibold"
                                >
                                 Contact me
                                </GradientText>
                            </div>

                            <div className=' flex flex-col ml-[27vw] mt-[5vw] border-0.5 w-[46vw] h-[41vw]  rounded-2xl border-white bg-gray-900'>
                            
                                <h1 className=' text-violet-950 font-sans tracking-wide font-semibold mt- text-[1.7vw] p-[3vw] text-center'>Write me your Message</h1>
                                <div className=' text-white text-[1vw] flex flex-col p-[1vw]'>
                                    <label className=' text-center mb-[2vw]'>Full Name</label>
                                    <input type='text' placeholder='Write Your Name' className=' border-1 rounded-xl p-[1vw]' />
                                </div>
                                <div className=' text-white text-[1vw] flex flex-col p-[1vw]'>
                                    <label className=' text-center mb-[2vw]'>E-Mail</label>
                                    <input type='email' placeholder='Write Your E-Mail' className=' border-1 rounded-xl p-[1vw]' />
                                </div>
                                <div className=' text-white text-[1vw] flex flex-col p-[1vw]'>
                                    <label className=' text-center mb-[2vw]'>Message</label>
                                    <input type='text' placeholder='Write Your Message' className=' border-1 rounded-xl p-[1vw] h-[8vw]' />
                                </div>
                                </div>
    </div>
  )
}

export default Contact