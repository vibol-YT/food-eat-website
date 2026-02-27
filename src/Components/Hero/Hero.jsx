
import HeroImg from '../../assets/1.png'
import AOS from 'aos'
import 'aos/dist/aos.css'
import { useEffect } from 'react'

const Hero = () => {
  useEffect (()=>{
    AOS.init({duration:2000})
  })
  return (
    <div className='container'>
      <div className='container grid grid-cols-1 md:grid-cols-2 items-center min-h-[605px] gap-8 pt-24 md:p-0 pb-10'>
        {/* text section */}
        <div className='flex flex-col justify-center gap-5 text-center md:text-left'  data-aos="fade-right">
          <h1 className='text-3xl font-semibold'>Delicious Food is waiting for you</h1>
          <p className=''>
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Dolores hic ipsum facere qui sit blanditiis aspernatur sapiente voluptatibus accusantium? Magni fuga est consequuntur error ipsam temporibus? Quasi accusantium iste expedita?
          </p>
          <div className='flex gap-4 mt-4 md:justify-start justify-center'>
            <button className='primary-btn hover:scale-105 transition-all shadow-md hover:bg-gray-300 hover:text-black hover:font-semibold duration-200' data-aos="fade-up-right">Food Menu</button>
            <button className='secoondary-btn hover:scale-105 transition-all hover:bg-primary shadow-md hover:text-white hover:font-semibold duration-200'data-aos="fade-up-left">Book Table</button>
          </div>
          
        </div>
      
        {/* image section */}
        <div className='flex flex-col justify-center items-center' data-aos="fade-left"> 
          <img src={HeroImg} alt=""  className='animate-spin-slow drop-shadow-lg w-[600px] mx-auto ' />
        </div>
      </div>
    </div>
  )
}

export default Hero