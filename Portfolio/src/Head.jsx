import React from 'react'
import NavbarMain from './Navbar/NavbarMain'
import Navbar from './Navbar/Navbar'
import Orb from './Orb'
import About from './About'
import Portfolio from './Portfolio'
import Testimonials from './Testimonials'
import Experience from './Experience'
import Contact from './Contact'
import Footer from './Footer'

const Head = () => {
  return (

   <div>


       
<div  className=' relative bg-cover h-[100vw]  p-[3vw] items-center ' >
  
  <Navbar/>
  <About/>
  <Experience/>
  <Portfolio/>
  <Testimonials/>
  <Contact/>
  <Footer/>


   

  
</div>

   </div>
     

   
     

    
   
  )
}

export default Head