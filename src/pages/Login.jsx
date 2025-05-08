import React, { use, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router';
import { AuthContext } from '../Provider/AuthProvider';
import { useNavigate } from 'react-router';
import { FaEye } from "react-icons/fa";
import { getAuth, sendPasswordResetEmail } from 'firebase/auth';
import app from '../firebase/firebase.config';
const auth = getAuth(app)


const Login = () => {
  const [error, setError] =useState("");
  const [errorMessage, setErrorMessage] =useState('')

  const {signIn}= use(AuthContext)

  const [show, setShow]=useState(false)

  const emailRef =useRef()

  const location=useLocation()
  const navigate = useNavigate()
  console.log(location)

  const handleLogin=(e)=>{
    e.preventDefault()
    const form= e.target
    const email =form.email.value
    const password =form.password.value
    console.log({email,password})

    signIn(email, password)
    .then((result)=>{
      const user = result.user
      console.log(user)
      navigate(`${location.state ? location.state : "/"}`)
    })
    .catch((error) => {
      const errorCode = error.code;
      // const errorMessage = error.message;
      // alert(errorCode,errorMessage)
      setError(errorCode)
    });


  } 
  const handleForgetPassword=()=>{
    console.log(emailRef.current.value)

    const email = emailRef.current.value

      setErrorMessage('');

    sendPasswordResetEmail(auth, email)
    .then(()=>{
      alert('A password reset email is sent.Please check your email')
    })
    .catch(error=>{
      setErrorMessage(error.message)
    })
  }
  return (
    <div className='flex justify-center min-h-screen items-center'>
      <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl py-5">
        <h2 className='text-2xl font-semibold  text-center'>Login Your Account</h2>
      <form onSubmit={handleLogin} className="card-body">
        <fieldset className="fieldset">
          {/* email */}

          <label className="label">Email</label>
          <input name='email' ref={emailRef} type="email" className="input" required placeholder="Email" />
          {/* password */}

          <label className="label">Password</label>

          <div className='relative'>
          <input name='password'required 
           type={show ? 'text' : 'password'} 
           className="input" placeholder="Password" />
          <button 
           onClick={()=>{setShow(!show)}}
           className='absolute btn btn-xs top-2 right-6'><FaEye /></button>
          </div>

          <div onClick={handleForgetPassword}><a className="link link-hover">Forgot password?</a></div>
          
            {error && <p className='text-red-500 font-bold'>Error</p> }

          <button type='submit' className="btn btn-neutral mt-4">Login</button>
          <p className='font-semibold text-center pt-4'>Don't Have An Account?{" "}  <Link className='text-blue-500 underline' to={'/auth/register'}>Register</Link></p>
        </fieldset>
      </form>
    </div>
    </div>
  );
};

export default Login;