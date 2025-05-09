import React from 'react';
import SocialLogin from './SocialLogin';
import FindUs from './FindUs';
import Entertainment from './Entertainment';
import im from '../../assets/pexels-jhong-pascua-1062908-3018845.jpg'
import im2 from '../../assets/pexels-ryank-12304526.jpg'

const RightAside = () => {
  return (
    <div className='space-y-8'>
      
      <div className='w-11/12 mx-auto border border-none items-center '>

       <div className='flex flex-col items-center '>
            <h2 className='text-5xl font-bold text-purple-950 pt-20 '>Spoil Yourself, You Deserve it!</h2>
            <p className='mb-10 font-bold pt-1'>Holistic beauty essentials to nourish your skin, body, and soul.</p>

            </div>
        <div className='text-center items-center flex gap-24 p-10'>
         
          <div><img className='w-full pl-20  rounded-xl h-[500px]' src={im} alt="" />
          </div>
          <div className='grid grid-cols-2 gap-10'>
             <div className='border border-none bg-white gap-5 p-10 rounded-xl flex flex-col'>
                <img className='h-[80px] rounded-3xl' src={im2} alt="" />
                <p className='text-2xl font-semibold'>Quick Delivery</p>
            </div>
            <div className='border border-none bg-white gap-5 p-10 rounded-xl flex flex-col'>
                <img className='h-[80px] rounded-3xl' src={im2} alt="" />
                <p className='text-2xl font-semibold'>Secure Payment</p>
            </div>
            <div className='border border-none bg-white gap-5 p-10 rounded-xl flex flex-col'>
                <img className='h-[80px] rounded-3xl' src={im2} alt="" />
                <p className='text-2xl font-semibold'>Best Quality</p>
            </div>
            <div className='border border-none bg-white gap-5 p-10 rounded-xl flex flex-col'>
                <img className='h-[75px] rounded-3xl' src={im2} alt="" />
                <p className='text-2xl font-semibold'>Free Returns</p>
            </div>
            
          </div>

        </div>
        
      </div>
      <Entertainment></Entertainment>
    </div>
  );
};

export default RightAside;