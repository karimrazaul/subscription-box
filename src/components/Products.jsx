import React from 'react';

const Products = ({products}) => {
  return (
    // <div className='card'>
    //   <div className='flex gap-3 w-full h-[180px]'>
    //     <img src={products.thumbnail} alt="" />
    //     <img src={products.banner} alt="" />
    //   </div>
    //   <img src={products.images} alt="" />
    // </div>
    <div className='flex gap-5'>
      <div className="card bg-base-100 w-96 shadow-sm">
  <figure className="px-5 pt-5">
    <img
      src={products.banner}
      alt="Shoes"
      className="rounded-xl" />
  </figure>
  <div className="card-body items-center text-center">
    <h2 className="card-title">Card Title</h2>
    <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
    <div className="card-actions">
      <button className="btn btn-primary">{products.Button}</button>
    </div>
  </div>
</div>
<div className="card bg-base-100 w-96 shadow-sm">
  <figure className="px-5 pt-5">
    <img
      src={products.thumbnail}
      alt="Shoes"
      className="rounded-xl" />
  </figure>
  <div className="card-body items-center text-center">
    <h2 className="card-title">Card Title</h2>
    <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
    <div className="card-actions">
      <button className="btn btn-primary">{products.Button}</button>
    </div>
  </div>
</div>
    </div>
  );
};

export default Products;