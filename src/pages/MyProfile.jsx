import React, { useContext, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { AuthContext } from '../Provider/AuthProvider';
import Navbar from '../components/Navbar';
import { getAuth, signOut, updateProfile } from 'firebase/auth';

const auth = getAuth();

const MyProfile = () => {
  const { user, setUser } = useContext(AuthContext);
  const [editMode, setEditMode] = useState(false);
  const [name, setName] = useState(user?.displayName || '');
  const [photoURL, setPhotoURL] = useState(user?.photoURL || '');

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await updateProfile(auth.currentUser, {
        displayName: name,
        photoURL: photoURL
      });

      // Update the user in context
      setUser({ ...user, displayName: name, photoURL: photoURL });

      alert('Profile updated successfully!');
      setEditMode(false);
    } catch (error) {
      console.error("Error updating profile:", error);
      alert('Failed to update profile.');
    }
  };

  const handleLogout = () => {
    signOut(auth)
      .then(() => {
        setUser(null);  // Clear the user from context
        alert('Logged out successfully');
      })
      .catch((error) => {
        console.error('Error logging out:', error);
        alert('Failed to log out.');
      });
  };

  return (
    <div>
      <Helmet>
        <title>My Profile</title>
      </Helmet>
      <Navbar />

      <div className='max-w-md mx-auto mt-10 p-6 bg-base-100 shadow rounded'>
        <h2 className='text-2xl font-bold text-center mb-4'>My Profile</h2>

        {editMode ? (
          <form onSubmit={handleUpdate} className='space-y-4'>
            <div>
              <label className='font-bold'>Name</label>
              <input
                type='text'
                value={name}
                onChange={(e) => setName(e.target.value)}
                className='input w-full'
                required
              />
            </div>
            <div>
              <label className='font-bold'>Photo URL</label>
              <input
                type='text'
                value={photoURL}
                onChange={(e) => setPhotoURL(e.target.value)}
                className='input w-full'
                required
              />
            </div>
            <button type='submit' className='btn btn-primary w-full'>Save Changes</button>
            <button type='button' onClick={() => setEditMode(false)} className='btn btn-ghost w-full'>Cancel</button>
          </form>
        ) : (
          <div className='text-center'>
            <img src={user?.photoURL} alt='Profile' className='w-24 h-24 mx-auto rounded-full mb-4' />
            <h3 className='text-xl font-semibold'>{user?.displayName}</h3>
            <p className='text-sm text-gray-500'>{user?.email}</p>
            <button onClick={() => setEditMode(true)} className='btn btn-secondary mt-4'>Edit Profile</button>
          </div>
        )}

        {/* Logout Button */}
        <button onClick={handleLogout} className='btn btn-danger w-full mt-6'>
          Logout
        </button>
      </div>
    </div>
  );
};

export default MyProfile;
