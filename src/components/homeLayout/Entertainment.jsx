import React from 'react';
import img1 from '../../assets/pexels-alesiakozik-7795789.jpg'
import img2 from '../../assets/pexels-kinkate-208052.jpg'
import img3 from '../../assets/pexels-delbeautybox-211032-853427.jpg'

const Entertainment = () => {
  return (
    <div>
      <h2 className='font-bold mb-5 '>Entertainment</h2>
      <div className='space-y-5'>
        <img src={img1} alt="" />
        <img src={img2} alt="" />
        <img src={img3} alt="" />
      </div>
    </div>
  );
};

export default Entertainment;