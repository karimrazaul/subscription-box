import React from 'react';
import UserDetails from '../components/UserDetails';
import Navbar from '../components/Navbar';
import { Helmet } from 'react-helmet-async';

const MyProfile = () => {
  return (
    <div>
      <Helmet>
        <title>MyProfile</title>
      </Helmet>
     <Navbar></Navbar>
    </div>
  );
};

export default MyProfile;