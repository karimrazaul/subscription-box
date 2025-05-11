import React from 'react';
import Navbar from '../Navbar';
import { Helmet } from 'react-helmet-async';
import Footer from '../Footer';
import Abouts from '../Abouts';

const About = () => {
  return (
    <div>
      <Helmet>
        <title>About</title>
      </Helmet>
      <Navbar></Navbar>
      <Abouts></Abouts>
      <Footer></Footer>
    </div>
  );
};

export default About;