import React from 'react'
import GradientText from './GradientText'

const Portfolio = () => {
  return (
    <div className=' '>
        <div className=' mt-[7vw]' >
                <div className=' text-center '>
                        <h1 className=' text-gray-700 text-[1.7vw] font-sans tracking-wide font-semibold '>My Portfolio</h1>
                        
                        <GradientText
                          colors={["#40ffaa", "#4079ff", "#40ffaa", "#4079ff", "#40ffaa"]}
                          animationSpeed={3}
                          showBorder={false}
                          className="custom-class text-[3vw] font-sans tracking-wide font-semibold"
                        >
                         Recent works
                        </GradientText>
                    </div>
        
                       <div className=' text-white flex justify-between p-[6vw]'>
                        <div className=' w-[22vw]  rounded-4xl bg-gray-900 h-[11vw] p-[1.2vw]'>
                            <h1 className=' text-violet-950 text-[1.7vw] text-center font-semibold font-sans'>Travel Agency</h1>
                            <p className=' text-[1vw] tracking-wide p-[1vw] text-center font-sans font-light'>I design and develop the website using React js and Tailwind CSS</p>
                        </div>
                        <div className=' w-[22vw]  rounded-4xl bg-gray-900 h-[11vw] p-[1.2vw]'>
                            <h1 className=' text-violet-950 text-[1.7vw] text-center font-semibold font-sans'> Fashionwear Website</h1>
                            <p className=' text-[1vw] tracking-wide p-[1vw] text-center font-sans font-light'>I design and develop the website using React js and Tailwind CSS</p>
                        </div>
                        <div className=' w-[22vw]  rounded-4xl bg-gray-900 h-[11vw] p-[1.2vw]'>
                            <h1 className=' text-violet-950 text-[1.7vw] text-center font-semibold font-sans'>Coming Soon website</h1>
                            <p className=' text-[1vw] tracking-wide p-[1vw] text-center font-sans font-light'>I design and develop the website using React js and Tailwind CSS</p>
                        </div>
                        
                       </div>
        
            </div>
    </div>
  )
}

export default Portfolio