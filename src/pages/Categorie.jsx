import React from 'react';
import { useLoaderData } from 'react-router';
import { useParams } from 'react-router';

const Categorie = () => {
  const {id} = useParams();
  const data=useLoaderData();
  console.log(id, data)
  return (
    <div>
      <h2>Categories - {id}</h2>
    </div>
  );
};

export default Categorie;