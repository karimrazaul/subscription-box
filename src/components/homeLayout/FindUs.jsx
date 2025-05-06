import React from 'react';
import { SiFacebook } from "react-icons/si";
import { GrInstagram } from "react-icons/gr";
import { FaXTwitter } from "react-icons/fa6";
import { IoLogoYoutube } from "react-icons/io";


const FindUs = () => {
  return (
    <div>
      <h2 className='font-bold mb-5'>Find Us On</h2>
      <div className=''>
      <div className="join join-vertical w-full ">
  <button className="btn  join-item"><SiFacebook /> Facebook</button>
  <button className="btn join-item"><GrInstagram /> Instagram</button>
  <button className="btn join-item"><FaXTwitter />
  Twitter</button>
  <button className="btn join-item"><IoLogoYoutube /> YouTube</button>
</div>
      </div>
    </div>
  );
};

export default FindUs;