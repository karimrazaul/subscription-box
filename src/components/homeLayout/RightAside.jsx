import React from 'react';
import SocialLogin from './SocialLogin';
import FindUs from './FindUs';
import Entertainment from './Entertainment';

const RightAside = () => {
  return (
    <div className='space-y-8'>
      <SocialLogin></SocialLogin>
      <FindUs></FindUs>
      <Entertainment></Entertainment>
    </div>
  );
};

export default RightAside;