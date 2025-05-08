import React, { use } from 'react';
import { Link, useNavigate } from 'react-router';
import { AuthContext } from '../Provider/AuthProvider';
import { useState } from 'react';
import { FaEye } from "react-icons/fa";

const Register = () => {
  
  const {createUser, setUser, updateUser}= use(AuthContext)
  const [nameError, setNameError]= useState("");
  const[showPassword, setShowPassword]= useState(false)

  const navigate = useNavigate()

  const handleRegister=(e)=>{

    
    e.preventDefault()
    console.log(e.target)
    const form = e.target;
    const name = form.name.value;
    if(name.length < 5){
      setNameError('Name should be more then 5 character')
      return;
    }else{
      setNameError("")
    }
    const photo = form.photo.value;
    const email = form.email.value;
    const password = form.password.value;
    console.log({name,photo,email,password})
    createUser(email,password)
    .then(result=>{
      const user = result.user
      // console.log(user)
      updateUser({displayName: name, photoURL: photo}).then(()=>{
        setUser({...user, displayName: name, photoURL: photo})

        navigate("/");
      })
      

     .catch((error)=>{
       console.log(error);
       setUser(user)
     })
    })
    .catch((error) => {
      const errorCode = error.code;
      const errorMessage = error.message;
      alert(errorMessage)
      // ..
      
    });


  }
  return (
    <div className='flex justify-center min-h-screen items-center'>
      <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl py-5">
        <h2 className='text-2xl font-semibold  text-center'>Register Your Account</h2>
      <form onSubmit={handleRegister} className="card-body">
        <fieldset className="fieldset">

          <label className="label">Name</label>
          <input name='name' type="text" className="input" placeholder="Name" required/>

          {nameError && <p className='text-red-500 font-bold'>{nameError}</p>}

          <label className="label">Photo URL</label>
          <input name='photo' type="text" className="input" placeholder="Photo URL" required/>

          <label className="label">Email</label>
          <input name='email' type="email" className="input" placeholder="Email" required/>

          <label className="label">Password</label>

         <div className='relative '>
         <input name='password'
          type={showPassword ? 'text' : 'password'} 
          className="input" placeholder="Password"required />
         <button
         onClick={()=>{setShowPassword(!showPassword)}}
          className='absolute btn btn-xs top-2 right-6'><FaEye /></button>
         </div>

          <button type='submit' className="btn btn-neutral mt-4">Register</button>
          <p className='font-semibold text-center pt-4'>Already Have An Account?{" "}  <Link className='text-blue-500 underline'  to={'/auth/login'}>Login</Link></p>
        </fieldset>
      </form>
    </div>
    </div>
  );
};

export default Register;