import React from 'react';
import FindUs from './homeLayout/FindUs';

const Footer = () => {
  return (
    <div className=' mx-auto  w-11/12'>
      <footer className="footer sm:footer-horizontal bg-purple-950 text-neutral-content mt-14 p-10">
  <nav className='pl-20'>
    <h6 className="footer-title font-bold text-xl ">Services</h6>
    <a className="link link-hover">Branding</a>
    <a className="link link-hover">Design</a>
    <a className="link link-hover">Marketing</a>
    <a className="link link-hover">Advertisement</a>
  </nav>
  <nav>
    <h6 className="footer-title font-bold text-xl">Company</h6>
    <a className="link link-hover">About us</a>
    <a className="link link-hover">Contact</a>
    <a className="link link-hover">Jobs</a>
    <a className="link link-hover">Press kit</a>
  </nav>
  <nav>
    <h6 className="footer-title font-bold text-xl">Legal</h6>
    <a className="link link-hover">Terms of use</a>
    <a className="link link-hover">Privacy policy</a>
    <a className="link link-hover">Cookie policy</a>
  </nav>
  <nav>
    <FindUs></FindUs>
  </nav>
</footer>
    </div>
  );
};

export default Footer;