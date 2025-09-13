import React from 'react'
import {BrowserRouter, Route, Router, Routes} from 'react-router-dom'
import NavbarMain from './Navbar/NavbarMain'
import Navbar from './Navbar/Navbar'
import Head from './Head'
import About from './About'
import Portfolio from './Portfolio'
import Testimonials from './Testimonials'
import Experience from './Experience'
import Contact from './Contact'
import Footer from './Footer'
import Aos from 'aos'
import 'aos/dist/aos.css'


const App = () => {

  

  return (
    <div className=' '>
      <BrowserRouter>
       
       

      
      <NavbarMain className='fixed flex justify-end gap-300 ' />
      
      
      <Routes>
       <Route path='/' element={<Head/>} />
       <Route path='/about' element={<About/>} />
       <Route path='/experience' element={<Experience/>} />
       <Route path='/portfolio' element={<Portfolio/>} />
       <Route path='/contact' element={<Contact/>} />
       </Routes>
       

       
      
      
      
        
      </BrowserRouter>
    </div>
  )
}

export default App