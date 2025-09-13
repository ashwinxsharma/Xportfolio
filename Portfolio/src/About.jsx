import React from 'react'
import GradientText from './GradientText'
import { GrUserExpert } from "react-icons/gr";
import { FaCheckCircle } from "react-icons/fa";
import { BiSupport } from "react-icons/bi";
import NavbarMain from './Navbar/NavbarMain';
import Footer from './Footer';


const About = () => {
  return (
    <div className='     ' >

   
    
         <div className=' text-center mt-[7vw]  '>
                        <h1 className=' text-gray-700 text-[1.7vw] font-sans tracking-wide font-semibold '>My Intro</h1>
                        
                        <GradientText
                          colors={["#40ffaa", "#4079ff", "#40ffaa", "#4079ff", "#40ffaa"]}
                          animationSpeed={3}
                          showBorder={false}
                          className="custom-class text-[3vw] font-sans tracking-wide font-semibold"
                        >
                         About Me
                        </GradientText>
                    </div>
        
                       <div className=' text-white flex gap-[10vw] ml-[5vw] p-[6vw]'>
                        <div className=' w-[22vw]  rounded-4xl bg-gray-900 h-[10vw] p-[1vw]'>
                        <h1 className=' text-violet-700 ml-[7.5vw] text-[1.7vw] text-center font-semibold font-sans'> <GrUserExpert /> </h1>
                            <h1 className=' text-white tracking-widest text-[2vw] text-center font-semibold font-sans'>Experience</h1>
                            <p className=' text-[1vw] tracking-wide p-[1vw] text-center font-sans font-light'>1+ year working</p>
                        </div>
                        <div className=' w-[22vw]  rounded-4xl bg-gray-900 h-[10vw] p-[1vw]'>
                        <h1 className='text-violet-700 ml-[7.5vw] text-[1.7vw] text-center font-semibold font-sans'> <FaCheckCircle /> </h1>
                            <h1 className=' text-white tracking-widest text-[2vw] text-center font-semibold font-sans'>Completed</h1>
                            <p className=' text-[1vw] tracking-wide p-[1vw] text-center font-sans font-light'>10+ Projects</p>
                        </div>
                        <div className=' w-[22vw]  rounded-4xl bg-gray-900 h-[10vw] p-[1vw]'>
                        <h1 className=' text-violet-700 ml-[7.5vw] text-[1.7vw] text-center font-semibold font-sans'> <BiSupport /> </h1>
                            <h1 className=' text-white tracking-widest text-[2vw] text-center font-semibold font-sans'>Support</h1>
                            <p className=' text-[1vw] tracking-wide p-[1vw] text-center font-sans font-light'>Online 24/7</p>
                        </div>

                       
                        
                       </div>

                       
                        <div className=' leading- p-[1.2vw]'>
                            <h1 className=' text-white text-[1.6vw] font-semibold text-center'>Front end Developer.I create web pages with UI / UX user</h1>
                              <h1 className=' text-white text-[1.6vw] font-semibold text-center'>   interfaces, I have years of experience and many clients are happy</h1>
                               <h1 className=' text-white text-[1.6vw] font-semibold text-center'>with the work i did</h1>
                        </div>
                        
                        
    </div>
  )
}

export default About