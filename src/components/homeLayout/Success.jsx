import React from 'react';
import Navbar from '../Navbar';
import { Helmet } from 'react-helmet-async';

const Success = () => {
  return (
    <div>
      <Helmet>
        <title>Success</title>
      </Helmet>
      <Navbar></Navbar>
    </div>
  );
};

export default Success;