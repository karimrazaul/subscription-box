import React, { useEffect, useState } from 'react';
import { NavLink } from 'react-router';

const Categories = () => {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch('/categories.json');
        if (!response.ok) {
          throw new Error(`Error: ${response.statusText}`);
        }
        const data = await response.json();
        setCategories(data);
      } catch (error) {
        console.error('Error fetching categories:', error);
      }
    };

    fetchCategories();
  }, []);

  return (
    <div>
      <h2 className='font-bold text-purple-950 text-3xl pb-4 mt-8'>
        Choose Your Subscription Plan
      </h2>
      <div className='grid grid-cols-1 gap-7'>
        {categories.length > 0 ? (
          categories.map((category) => (
            <NavLink
              className='btn bg-base-100 hover:bg-base-300 border-0 font-semibold'
              key={category.id}
              to={`/category/${category.id}`}
            >
              {category.name}
            </NavLink>
          ))
        ) : (
          <p>No categories available</p>
        )}
      </div>
    </div>
  );
};

export default Categories;
