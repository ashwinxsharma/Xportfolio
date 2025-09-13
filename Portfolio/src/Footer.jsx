import React from 'react'
import { FaFacebook } from "react-icons/fa";
import { FaTwitter } from 'react-icons/fa';
import { FaInstagram } from 'react-icons/fa';
import { FaLinkedin } from 'react-icons/fa';

const Footer = () => {
  return (
    <div className=' bg-neutral-950 border-1  w-full mt-[7vw] ml-0'>
        <h1 className=' text-[2vw] p-[1.4vw] text-center font-sans font-semibold font-stretch-100% text-white '>Ashwin</h1>
        <div className=' text-[1.5vw]  flex justify-center gap-[3vw]'>
            <h1>  <FaFacebook className=' text-blue-700' /> </h1>
            <h1>  <FaInstagram className=' text-pink-600' /> </h1>
            <h1>  <FaLinkedin className=' text-blue-800' /> </h1>
            <h1> <FaTwitter className=' text-blue-700' />  </h1>
        </div>
        <div className=' text-[1.5vw]  flex justify-center gap-[2vw] font-mono  p-[1vw] text-white'>
            <a href='/'> Home </a>
             <a href='/about'> About </a>
              <a href='/portfolio'> Portfolio </a>
               <a href='/experience'> Experience </a>
               <a href='/contact'> Contact </a>
            
        </div>
        <div className=' text-[1.2vw] font-sans font-semibold  flex justify-center gap-[1.6vw] text-white'>
            <h1> © 2022 S44WN. All rights reserved. </h1>
           
        </div>
    </div>
  )
}

export default Footer