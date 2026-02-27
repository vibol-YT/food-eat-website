import React, { useEffect } from 'react'
import BannerImage from '../../assets/2.png'
import AOS from 'aos'
import 'aos/dist/aos.css'

const Banner = () => {
    useEffect (()=>{
        AOS.init({duration:2000})
    })
  return (
    <>
        <div className='container mt-10 py-14 ' id='about'>
            <div className='grid grid-cols-1 md:grid-cols-2 items-center gap-8 '>
                {/* img section */}
                <div className='flex justify-center items-center' data-aos="fade-right">  
                    <img src={BannerImage} alt="" className='w-[700px] h-full object-cover object-center' />
                </div>
                {/* text section */}
                <div className='flex flex-col justify-center' data-aos="fade-left">
                    <h1 className='text-3xl font-semibold'>Food Ia Always Good</h1>
                    <p className='py-4 font-semibold'> 
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellendus, necessitatibus autem velit culpa sed commodi assumenda ipsum maxime sunt fuga incidunt, adipisci ratione! Fuga enim unde temporibus iste veritatis consequatur.
                    </p>
                    <h1 className='text-xl font-bold cursor-pointer'>See more</h1>
                </div>
            </div>
        </div>
    </>
  )
}

export default Banner