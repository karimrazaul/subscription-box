import React from 'react';
import { Outlet, useNavigation } from 'react-router';
import Navbar from '../components/Navbar';
import LeftAside from '../components/homeLayout/LeftAside';

import RightAside from '../components/homeLayout/RightAside';
import Banner from '../components/homeLayout/Banner';
import Loading from '../pages/Loading';
import Middle from '../components/Middle';
import Footer from '../components/Footer';
import Subscription from '../components/homeLayout/Subscription';
import { Helmet } from 'react-helmet-async';

const HomeLayout = () => {

  const {state}=useNavigation()

  return (
    
    <div className='bg-pink-300'>
      <Helmet>
        <title>Home</title>
      </Helmet>
      <header>
      <Navbar></Navbar>
      {import.meta.env.VITE_name}
      <Banner></Banner>
      <Subscription></Subscription>
      </header>
      <main className='grid grid-cols-12 w-11/12 mx-auto gap-5'>
      
        
        <aside className='col-span-3'>
          <LeftAside></LeftAside>
        </aside>
        <section className='main col-span-9'>
          { state == 'loading' ? <Loading/> :  <Outlet></Outlet>}
         
        </section>
        
        
      </main>
      <Middle></Middle>
      <Footer></Footer>
    </div>
  );
};

export default HomeLayout;