import React from 'react';
import img1 from '../../assets/pexels-alesiakozik-7795789.jpg'
import img2 from '../../assets/pexels-kinkate-208052.jpg'
import img3 from '../../assets/pexels-valeriya-72874.jpg'
import img4 from '../../assets/pexels-rdne-7755138.jpg'

import img5 from '../../assets/pexels-ryank-12304526.jpg'
// import img6 from '../../assets/pexels-rdne-7309497.jpg'

const Entertainment = () => {
  return (
    <div className='mx-auto w-11/12'>
      <h2 className='font-bold mb-5 text-4xl text-purple-950 flex text-center justify-center py-10'>Our Best Selling Products</h2>
      <div className='space-y-5 grid grid-cols-5 gap-4 '>

        <div className='grid grid-col rounded-xl border-none gap-2 border p-2 bg-purple-600'>
        <img className='rounded-xl ' src={img1} alt="" />
        
        <button className='btn'>ADD TO CART</button>
        </div>
        <div className='grid grid-col rounded-xl border-none gap-2 border p-2 bg-purple-600'>
        <img className='rounded-xl' src={img2} alt="" />
        <button className='btn '>ADD TO CART</button>
        </div>
        <div className='grid grid-col rounded-xl border-none gap-2 border p-2 bg-purple-600'>
        <img className='rounded-xl' src={img3} alt="" />
        <button className='btn  '>ADD TO CART</button>
        </div>
        <div className='grid grid-col rounded-xl border-none gap-2 border p-2 bg-purple-600'>
        <img className='rounded-xl' src={img4} alt="" />
        <button className='btn  '>ADD TO CART</button>
        </div>
        
        <div className='grid grid-col rounded-xl border-none gap-2 border p-2 bg-purple-600'>
        <img className='rounded-xl' src={img5} alt="" />
        <button className='btn  '>ADD TO CART</button>
        </div>
        
        
        
      </div>
    </div>
  );
};

export default Entertainment;