import React from 'react';
import Navbar from '../Navbar';
import { Helmet } from 'react-helmet-async';
import Footer from '../Footer';

const About = () => {
  return (
    <div>
      <Helmet>
        <title>About</title>
      </Helmet>
      <Navbar></Navbar>
      <Footer></Footer>
    </div>
  );
};

export default About;