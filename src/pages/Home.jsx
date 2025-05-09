import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Navigate } from 'react-router';


const Home = () => {
  <Helmet>
    <title>Home</title>
  </Helmet>
  return <Navigate to={'/category/1'}></Navigate>
};

export default Home;