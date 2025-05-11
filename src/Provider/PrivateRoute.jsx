import React, { useContext } from 'react';
import { AuthContext } from './AuthProvider';
import { Navigate, useLocation } from 'react-router';
import Loading from '../pages/Loading';

const PrivateRoute = ({ children }) => {
  const { user, loading } = useContext(AuthContext);  // useContext instead of use
  const location = useLocation();

  if (loading) {
    return <Loading />;  // Show loading spinner while checking authentication state
  }

  if (user && user.email) {
    return children;  // If user is authenticated, render the protected route
  }

  return <Navigate to="/auth/login" state={{ from: location.pathname }} />;  // Redirect to login if not authenticated
};

export default PrivateRoute;
