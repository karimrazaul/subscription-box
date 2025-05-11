import React, { useRef, useState, useContext } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { AuthContext } from '../Provider/AuthProvider';
import { FaEye } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { getAuth, sendPasswordResetEmail, GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import app from '../firebase/firebase.config';

const auth = getAuth(app);
const provider = new GoogleAuthProvider();

const Login = () => {
  const [error, setError] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [show, setShow] = useState(false);

  const { signIn, setUser } = useContext(AuthContext);

  const emailRef = useRef();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    const form = e.target;
    const email = form.email.value;
    const password = form.password.value;

    signIn(email, password)
      .then((result) => {
        const user = result.user;
        setUser(user);
        navigate(location.state?.from || "/");
      })
      .catch((error) => {
        setError(error.code || "Login failed. Please try again.");
      });
  };

  const handleForgetPassword = () => {
    const email = emailRef.current.value;
    setErrorMessage('');

    if (!email) {
      setErrorMessage("Please enter your email first.");
      return;
    }

    sendPasswordResetEmail(auth, email)
      .then(() => {
        alert('A password reset email has been sent. Please check your inbox.');
      })
      .catch((error) => {
        setErrorMessage(error.message);
      });
  };

  const handleGoogleSignIn = () => {
    signInWithPopup(auth, provider)
      .then(result => {
        const user = result.user;
        setUser(user);
        navigate(location.state?.from || "/");
      })
      .catch(error => {
        console.log(error);
        setError("Google sign-in failed. Please try again.");
      });
  };

  return (
    <div className='flex justify-center min-h-screen items-center'>
      <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl py-5 px-6">
        <h2 className='text-2xl font-semibold text-center'>Login to Your Account</h2>
        <form onSubmit={handleLogin} className="card-body">
          <fieldset className="fieldset">
            {/* Email */}
            <label className="label text-xs font-bold">Email</label>
            <input
              name='email'
              ref={emailRef}
              type="email"
              className="input input-bordered w-full"
              required
              placeholder="Email"
            />

            {/* Password */}
            <label className="label text-xs font-bold">Password</label>
            <div className='relative'>
              <input
                name='password'
                required
                minLength="8"
                pattern="(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}"
                title="Must contain at least one number, one uppercase and lowercase letter, and at least 8 characters."
                type={show ? 'text' : 'password'}
                className="input input-bordered w-full"
                placeholder="Password"
              />
              <button
                type="button"
                onClick={() => setShow(!show)}
                className='absolute btn btn-xs top-2 right-2'
                title={show ? "Hide password" : "Show password"}
              >
                <FaEye />
              </button>
            </div>

            {/* Forgot Password */}
            <div 
              onClick={handleForgetPassword} 
              className="link link-hover text-xs font-bold cursor-pointer mt-2"
            >
              Forgot password?
            </div>

            {/* Error Messages */}
            {error && <p className='text-red-500 font-bold text-sm mt-2'>{error}</p>}
            {errorMessage && <p className='text-red-500 font-bold text-sm mt-2'>{errorMessage}</p>}

            {/* Submit Button */}
            <button type='submit' className="btn btn-neutral mt-4 text-xl font-bold">Login</button>

            {/* Google Sign-In Button */}
            <button 
              type='button' 
              onClick={handleGoogleSignIn} 
              className="btn mt-4 text-xl font-bold flex items-center gap-2 justify-center"
            >
              <FcGoogle /> Sign in with Google
            </button>

            {/* Register Link */}
            <p className='font-semibold text-center text-xs font-bold pt-4'>
              Don't Have An Account?{" "}
              <Link className='text-blue-500 underline text-xl' to={'/auth/register'}>Register</Link>
            </p>
          </fieldset>
        </form>
      </div>
    </div>
  );
};

export default Login;
