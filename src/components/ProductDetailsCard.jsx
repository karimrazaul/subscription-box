import React from 'react';
import { GoStar } from "react-icons/go";
import { BsEyeFill } from "react-icons/bs";
import { Link } from 'react-router';

const ProductDetailsCard = ({products}) => {
  // console.log(products)
  return (
    <div className=''>
      <div className="hero bg-base-200 py-7 ">
  <div className="hero-content flex-col lg:flex-row">
    <img 
      src="https://img.daisyui.com/images/stock/photo-1635805737707-575885ab0820.webp"
      className=" rounded-lg shadow-2xl w-full h-[400px]"
    />
    <div>
      <h1 className="text-5xl font-bold"></h1>
      <p className="py-2 font-semibold">Features : {products.features}</p>
      <p className="py-2 font-semibold">Description : {products.description}</p>
      <p className="py-2 font-semibold">Frequency : {products.frequency}</p>
      <p className="py-2 font-semibold">Subscription Benefits : {products.subscription_benefits}</p>
      <p className="py-2 font-semibold">Tech Category : {products.tech_category}</p>
      <p className="py-2 font-bold">Price : ${products.price}</p>
      <div className='flex justify-between'>
        <div className='flex'>
        <p className='flex items-center gap-1 font-bold'><GoStar /><GoStar /><GoStar /><GoStar /> {products.rating}</p>
        </div>
        <p className='flex items-center font-semibold gap-1'><BsEyeFill /> {products.number_of_reviews}</p>
      </div>
      <div className='items-center py-7 justify-center flex'><button className="btn btn-primary">Get Now</button></div>
      
    </div>
  </div>
</div>
        <div className='flex items-center justify-center pb-10'>
        <Link className='btn' to={`/category/${products.id}`}>Back To Category</Link>
        </div>
    </div>
  );
};

export default ProductDetailsCard;