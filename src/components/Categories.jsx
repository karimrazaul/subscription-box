import React, { use } from 'react';
import { NavLink } from 'react-router';
const categoryPromise = fetch('/categories.json').then((res)=>res.json())

const Categories = () => {
  const categories = use(categoryPromise)
  return (
    <div>
      <h2 className='font-bold text-purple-950 text-3xl pb-4 mt-8'>Choose Your Subscription Plan</h2>
      <div className='grid grid-cols-1  gap-7'>
        {
          categories.map(category=><NavLink className={'btn bg-base-100 hover:bg-base-300 border-0 font-semibold'} key={category.id} to={`/category/${category.id}`}>{category.name}</NavLink>)
        }
      </div>
    </div>
  );
};

export default Categories;