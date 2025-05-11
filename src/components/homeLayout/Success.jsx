import React from 'react';
import Navbar from '../Navbar';
import { Helmet } from 'react-helmet-async';
import Footer from '../Footer';
import Succeed from '../Succeed';

const Success = () => {
  return (
    <div>
      <Helmet>
        <title>Success</title>
      </Helmet>
      <Navbar></Navbar>
      <Succeed></Succeed>
      <Footer></Footer>
    </div>
  );
};

export default Success;