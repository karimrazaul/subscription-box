import React from 'react';
import { Outlet } from 'react-router';
import Navbar from '../components/Navbar';
import LeftAside from '../components/homeLayout/LeftAside';

import RightAside from '../components/homeLayout/RightAside';
import Banner from '../components/homeLayout/Banner';

const HomeLayout = () => {
  return (
    <div className='bg-pink-300'>
      <header>
      <Navbar></Navbar>
      <Banner></Banner>
      </header>
      <main className='grid grid-cols-12 w-11/12 mx-auto gap-5'>
      
        
        <aside className='col-span-3'>
          <LeftAside></LeftAside>
        </aside>
        <section className='main col-span-6'>
          <Outlet></Outlet>
        </section>
        <aside className='col-span-3'>
          <RightAside></RightAside>
        </aside>
        
      </main>
    </div>
  );
};

export default HomeLayout;