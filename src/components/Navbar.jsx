import React, { use } from 'react';
import { Link, NavLink } from 'react-router';
import { PiUserCircleFill } from "react-icons/pi";
import { AuthContext } from '../Provider/AuthProvider';
import icon from "../assets/icons8-user-100 (1).png"

const Navbar = () => {
  const {user, logOut} = use(AuthContext)
  const links = <>
    <li className='font-bold'><NavLink to={'/'}>Home</NavLink></li>
    <li className='font-bold'><NavLink to={'/myprofile'}>MyProfile</NavLink></li>
    <li className='font-bold'><NavLink to={'/about'}>About</NavLink></li>
    <li className='font-bold'><NavLink to={'/success'}>Success</NavLink></li>
  </>

  const handleLogOut=()=>{
    console.log('user try to logout')
    logOut().then(() => {
     alert('You Logged Out Successfully')
    }).catch((error) => {
      console.log(error)
    });
  }

  return (
    <div className="navbar bg-purple-600 shadow-sm mt-3 mx-auto">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
            {links}
          </ul>
        </div>
        <a className=" text-4xl font-bold">Glow<span className='text-amber-500'>Crate</span></a>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">
          {links}
        </ul>
      </div>
      <div className="navbar-end gap-3">
        <div className="relative group">
          <img className='w-10 rounded-full' src={`${user ? user.photoURL : icon}`} alt="" />
          {user && <div className="absolute top-full left-0 mt-1 px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300">{user.displayName}</div>}
        </div>
        {
          user ? <button onClick={handleLogOut} className='btn'>LogOut</button> :   <Link to={'/auth/login'} className="btn">Login</Link> 
        }
      </div>
    </div>
  );
};

export default Navbar;