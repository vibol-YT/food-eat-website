
import { FaMobileAlt } from "react-icons/fa";
import { MdFastfood } from "react-icons/md";
import { MdFoodBank } from "react-icons/md";
import { CiDeliveryTruck } from "react-icons/ci";

import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";




const OutServices = () => {
  useEffect (()=> {
    AOS.init({ duration:2000})
  })

  return (
    <div className='container py-12' id='services'>
        {/* header section */}
        <div className='text-center '>
            <h1 className='text-4xl font-semibold'>Our Services </h1>
        </div>
        {/* icon section */}
        <div className='grid grid-cols-2 md:grid-cols-4 gap-12 mt-12'>
            <div className='flex justify-center items-center gap-3'  data-aos="fade-right"> 
                <FaMobileAlt className='text-3xl'/>
                <p className='text-xl font-semibold'>Online Booking</p>
            </div>
            <div className='flex justify-center items-center gap-3'  data-aos="fade-up" >
                <MdFastfood className='text-3xl'/>
                <p className='text-xl font-semibold'>Fast Food</p>
            </div>
            <div className='flex justify-center items-center gap-3 '  data-aos="fade-up">
                <MdFoodBank className='text-3xl'/>
                <p className='text-xl font-semibold'>Heathy Food</p>
            </div>
            <div className='flex justify-center items-center gap-3'  data-aos="fade-left">
                <CiDeliveryTruck className='text-3xl'/>
                <p className='text-xl font-semibold'>Delivery</p>
            </div>
        </div>
    </div>
  )
}

export default OutServices