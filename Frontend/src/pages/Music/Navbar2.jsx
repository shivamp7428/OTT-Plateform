import React from 'react';
import { CiHome } from "react-icons/ci";
import { FaSearch, FaRegArrowAltCircleDown } from "react-icons/fa";
import { TbMinusVertical } from "react-icons/tb";
import '../../../src/App.css'
const Navbar2 = () => {
  return (
    <div className='fixed  top-0 left-0 w-full z-10 bg-[rgb(26,25,25)] text-white flex justify-between items-center px-6 py-2'>
   
      <div className='flex ml-42 gap-10 items-center'>
        <div className='flex items-center gap-10'>
          <a href='/Music' className='bg-[rgb(62,54,54)] hover:bg-[rgb(74,69,69)] p-2 rounded-full'>
            <CiHome className='w-6 h-6' />
          </a>
      <div className="relative group rounded-full bg-[rgb(66,58,58)] p-1 px-4 overflow-hidden w-fit">
       <div className="absolute inset-0 rounded-full border-2  opacity-100 animate-border-glow z-0 pointer-events-none"></div>
        <div className="flex gap-3 items-center  text-[rgb(184,177,177)] z-10 relative rounded-full px-4 py-2">
       <FaSearch className="w-5 h-5" />
       <input
         type="text"
        placeholder="What do you want to play?"
         className="bg-transparent focus:outline-none w-44 sm:w-60 md:w-80 text-sm placeholder:text-[rgb(184,177,177)]"
       />
    </div>
    </div>
 </div>
  </div>
      <div className='flex items-center gap-8'>
        <div className='hidden md:flex gap-6 text-gray-400 font-bold'>
          <a href="/premium">Premium</a>
          <a href="/support">Support</a>
          <a href="/download">Download</a>
        </div>
        <TbMinusVertical className='hidden md:block w-6 h-6 text-gray-500' />
        <div className='flex gap-5 items-center text-gray-400 font-bold'>
          <div className='flex items-center gap-2 cursor-pointer'>
            <FaRegArrowAltCircleDown />
            <a href='/download'>Install App</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar2;
