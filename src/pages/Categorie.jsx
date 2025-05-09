import React, { useEffect, useState } from 'react';
import { useLoaderData } from 'react-router';
import { useParams } from 'react-router';
import Products from '../components/Products';

const Categorie = () => {
  const {id} = useParams();
  const data=useLoaderData();
  const [categorie, setCategorie]=useState([])
  // console.log(id, data)
  useEffect(()=>{
    const filteredProducts= data.filter((products)=> products.id==id)
    console.log(filteredProducts)

    setCategorie(filteredProducts)
  },[data,id])
  return (
    <div>
      
      <h2 className='font-bold text-purple-950  text-center text-4xl my-10'>Exclusive Package For YOU </h2>
      <div className='grid grid-cols-1 gap-5'>
        {
          categorie.map(products=><Products key={products.id} products={products}></Products>)
        }
      </div>
    </div>
  );
};

export default Categorie;