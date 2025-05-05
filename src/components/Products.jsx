import React from 'react';

const Products = ({products}) => {
  return (
    <div>
      <div className='flex gap-3 w-full h-[180px]'>
        <img src={products.thumbnail} alt="" />
        <img src={products.banner} alt="" />
      </div>
      <img src={products.images} alt="" />
    </div>
  );
};

export default Products;