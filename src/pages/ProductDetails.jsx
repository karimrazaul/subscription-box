import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import ProductDetailsCard from '../components/ProductDetailsCard';
import { useLoaderData, useParams } from 'react-router';

const ProductDetails = () => {

  const data = useLoaderData()
  const {id} = useParams()
  const[products, setProducts] = useState({})
  // console.log(data,id,products)

  useEffect(()=>{
    const productDetails = data.find(singleProduct=> singleProduct.id == id)
    setProducts(productDetails)
  },[data,id])
  return (
    <div>
      <header className='py-5'>
        <Navbar></Navbar>
      </header>
      <main className='w-11/12 mx-auto'>
        <section>
          <h2 className='font-bold text-purple-950 text-4xl text-center pt-10'>Product Details</h2>
          <ProductDetailsCard products={products}></ProductDetailsCard>
        </section>
      </main>
    </div>
  );
};

export default ProductDetails;