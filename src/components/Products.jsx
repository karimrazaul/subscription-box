import React from 'react';
import { Link } from 'react-router';

const Products = ({products}) => {
  return (
    // <div className='card'>
    //   <div className='flex gap-3 w-full h-[180px]'>
    //     <img src={products.thumbnail} alt="" />
    //     <img src={products.banner} alt="" />
    //   </div>
    //   <img src={products.images} alt="" />
    // </div>
    <div className='grid grid-cols-2 gap-5'>
      <div className="card bg-base-100 w-100 shadow-sm">
  <figure className="px-5 pt-5">
    <img
      src={products.banner}
      alt="Shoes"
      className="rounded-xl" />
  </figure>
  <div className="card-body items-center text-center">
    <h2 className="card-title">{products.name}</h2>
    <p>{products.description}</p>
    <div className="card-actions">
    <Link to={`/product-details/${products.id}`}>
      <button className="btn btn-primary">{products.Button}</button>
      </Link>
    </div>
  </div>
</div>
<div className="card bg-base-100 w-100 shadow-sm">
  <figure className="px-5 pt-5">
    <img
      src={products.thumbnail}
      alt="Shoes"
      className="rounded-xl" />
  </figure>
  <div className="card-body items-center text-center">
    <h2 className="card-title">{products.name}</h2>
    <p>{products.description}</p>
    <div className="card-actions">
    <Link to={`/product-details/${products.id}`}>
      <button className="btn btn-primary">{products.Button}</button>
      </Link>
    </div>
  </div>
</div>
<div className="card bg-base-100 w-100 shadow-sm">
  <figure className="px-5 pt-5">
    <img
      src={products.thumbnail2}
      alt="Shoes"
      className="rounded-xl" />
  </figure>
  <div className="card-body items-center text-center">
    <h2 className="card-title">{products.name}</h2>
    <p>{products.description}</p>
    <div className="card-actions">
    <Link to={`/product-details/${products.id}`}>
      <button className="btn btn-primary">{products.Button}</button>
      </Link>
    </div>
  </div>
</div>
<div className="card bg-base-100 w-100 shadow-sm">
  <figure className="px-5 pt-5">
    <img
      src={products.thumbnail3}
      alt="Shoes"
      className="rounded-xl" />
  </figure>
  <div className="card-body items-center text-center">
    <h2 className="card-title">{products.name}</h2>
    <p>{products.description}</p>
    <div className="card-actions">
    <Link to={`/product-details/${products.id}`}>
      <button className="btn btn-primary">{products.Button}</button>
      </Link>
    </div>
  </div>
</div>
<div className="card bg-base-100 w-100 shadow-sm">
  <figure className="px-5 pt-5">
    <img
      src={products.thumbnail4}
      alt="Shoes"
      className="rounded-xl" />
  </figure>
  <div className="card-body items-center text-center">
    <h2 className="card-title">{products.name}</h2>
    <p>{products.description}</p>
    <div className="card-actions">
    <Link to={`/product-details/${products.id}`}>
      <button className="btn btn-primary">{products.Button}</button>
      </Link>
    </div>
  </div>
</div>
<div className="card bg-base-100 w-100 shadow-sm">
  <figure className="px-5 pt-5">
    <img
      src={products.images}
      alt="Shoes"
      className="rounded-xl" />
  </figure>
  <div className="card-body items-center text-center">
    <h2 className="card-title">{products.name}</h2>
    <p>{products.description}</p>
    <div className="card-actions">
      <Link to={`/product-details/${products.id}`}>
      <button className="btn btn-primary">{products.Button}</button>
      </Link>
    </div>
  </div>
</div>
    </div>
  );
};

export default Products;