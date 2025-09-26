import React from 'react';
import navImg from '../../assets/logo.png'
import coin from '../../assets/dollar 1.png'
const Navbar = ({availableBalance}) => {
    return (
       <div className=" max-w-[1200px] mx-auto ">
  <div className='flex justify-between items-center my-4'>
    <div className="flex-1">
    <img className='w-[50px] h-[50px]' src={navImg} alt="" />
  </div>
  <div className="flex-none">
   <div className='flex items-center gap-4'>
    <span>{availableBalance} coins</span>
    <span><img src={coin} alt="" /></span>
   </div>
  </div>
  </div>
</div>
    );
};

export default Navbar;