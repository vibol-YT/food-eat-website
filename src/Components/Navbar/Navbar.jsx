import React, { useEffect } from 'react'
import prifile from '../../assets/profile.png'
import { IoIosArrowDown } from "react-icons/io";
import AOS from 'aos'
import 'aos/dist/aos.css'


const Navbar = () => {
    useEffect (()=> {
        AOS.init({duration:1800})
    })
  return (
    <div className='py-4'>
        <div className='container flex justify-between items-center'>
            {/* Logo section */}
            <div>
                <p className='text-2xl font-semibold'  data-aos="fade-right" >
                    FOOD <span className=' text-red-500'>EAT</span>
                </p>
            </div>
            {/* menu section */}
            <div className='hidden sm:flex gap-6 items-center justify-center' data-aos="fade-down">
                <ul className='flex gap-9 font-semibold text-gray-900 text-[18px]'>
                    <li><a className=' hover:border-b-2 border-primary uppercase' href="#">Home</a></li>
                    <li><a className=' hover:border-b-2 border-primary uppercase' href="#menu">Menu</a></li>
                    <li><a className=' hover:border-b-2 border-primary uppercase' href="#about">About</a></li>
                    <li><a className=' hover:border-b-2 border-primary uppercase' href="#services">Services</a></li>
                </ul>
            </div>
            {/* Login section  */}
            <div className='flex items-center gap-4'  data-aos="fade-left">
                <img src={prifile} alt="" className='w-7 rounded-full' />
                <IoIosArrowDown/>
            </div>
        </div>
    </div>
  )
}

export default Navbar