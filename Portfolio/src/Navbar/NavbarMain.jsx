import React from 'react'
import ShinyText from '../ShinyText'

import GradientText from '../GradientText'
import { Link } from 'react-router-dom'



const NavbarMain = () => {
  return (
    <div className=' '>
 


    <div className=' text-amber-50 flex items-center gap-[20vw]   p-[1.5vw] m-[3vw] border-1 border-amber-50 rounded-l-full rounded-r-full '>
   
    <div className=' text-[1.5vw]'>
    <Link to='/'>

     <GradientText
  colors={["#40ffaa", "#4079ff", "#40ffaa", "#4079ff", "#40ffaa"]}
  animationSpeed={3}
  showBorder={false}
  className="custom-class  "
>
  Ashwin
</GradientText>
    </Link>
    </div>
    <div className=' flex gap-[3vw] text-[1.5vw]'>
    <Link to='/'>

    <GradientText
  colors={["#40ffaa", "#4079ff", "#40ffaa", "#4079ff", "#40ffaa"]}
  animationSpeed={3}
  showBorder={false}
  className="custom-class"
>
  Home
</GradientText>
    </Link>

<Link to='/about'>

       <ShinyText 
  text="About" 
  disabled={false} 
  speed={3} 
  className='custom-class' 
/>
</Link>

<Link to='/portfolio'>

<GradientText
  colors={["#40ffaa", "#4079ff", "#40ffaa", "#4079ff", "#40ffaa"]}
  animationSpeed={3}
  showBorder={false}
  className="custom-class"
>
  Portfolio
</GradientText>
</Link>

<Link to='/experience'>


<ShinyText 
  text="Experience" 
  disabled={false} 
  speed={3} 
  className='custom-class' 
/>
</Link>

<Link to='/contact'>


<GradientText
  colors={["#40ffaa", "#4079ff", "#40ffaa", "#4079ff", "#40ffaa"]}
  animationSpeed={3}
  showBorder={false}
  className="custom-class"
>
  Contact
</GradientText>
</Link>

    </div>
    <div className=' text-[1.5vw]'>
        <GradientText
  colors={["#40ffaa", "#4079ff", "#40ffaa", "#4079ff", "#40ffaa"]}
  animationSpeed={3}
  showBorder={false}
  className="custom-class"
>
  Hire me
</GradientText>
    </div>
    </div>





    </div>
  )
}

export default NavbarMain