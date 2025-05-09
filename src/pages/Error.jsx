import React from 'react';
import iii from '../assets/warning-8908707_1280 (1).png'

const Error = () => {
  return (
    <div className='gap-10 py-10 items-center flex flex-col'>
      <h2 className='font-bold text-5xl'>Error Page 404</h2>
      <img className='h-[500px]' src={iii} alt="" />
    </div>
  );
};

export default Error;