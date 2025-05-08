import React from 'react';
import { Outlet, useNavigation } from 'react-router';
import Navbar from '../components/Navbar';
import LeftAside from '../components/homeLayout/LeftAside';

import RightAside from '../components/homeLayout/RightAside';
import Banner from '../components/homeLayout/Banner';
import Loading from '../pages/Loading';

const HomeLayout = () => {

  const {state}=useNavigation()

  return (
    <div className='bg-pink-300'>
      <header>
      <Navbar></Navbar>
      <Banner></Banner>
      </header>
      <main className='grid grid-cols-12 w-11/12 mx-auto gap-5'>
      
        
        <aside className='col-span-2'>
          <LeftAside></LeftAside>
        </aside>
        <section className='main col-span-8'>
          { state == 'loading' ? <Loading/> :  <Outlet></Outlet>}
         
        </section>
        <aside className='col-span-2'>
          <RightAside></RightAside>
        </aside>
        
      </main>
    </div>
  );
};

export default HomeLayout;