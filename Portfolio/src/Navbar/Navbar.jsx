import React from 'react'
import ShinyText from '../ShinyText'


const Navbar = () => {
  return (
    <div className=' text-center mt-[7vw] p-[3vw]'>
    <ShinyText 
  text="Hello , I am" 
  disabled={false} 
  speed={3} 
  className='custom-class text-[2vw]   '
/>
        <h1 className=' text-amber-50 text-[5vw]  font-sans font-semibold tracking-wider font-stretch-90%'>ASHWIN SHARMA</h1>
        <h1 className=' text-cyan-600   text-[2.5vw] tracking-tight  font-semibold font-stretch-90%'>Front end Developer</h1>

         <ShinyText 
  text="Download CV/Resume" 
  disabled={false} 
  speed={3} 
  className='custom-class text-[1.5vw] mt-[1.3vw]   border-2 p-2 rounded-r-full rounded-l-full' 
  
/>

    </div>
  )
}

export default Navbar