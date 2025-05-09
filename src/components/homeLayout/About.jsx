import React from 'react';
import Navbar from '../Navbar';
import { Helmet } from 'react-helmet-async';

const About = () => {
  return (
    <div>
      <Helmet>
        <title>About</title>
      </Helmet>
      <Navbar></Navbar>
    </div>
  );
};

export default About;