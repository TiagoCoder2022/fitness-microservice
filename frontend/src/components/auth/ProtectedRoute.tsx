import React, { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from 'react-oauth2-code-pkce';

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { token } = useContext(AuthContext);
  return token ? <>{children}</> : <Navigate to="/" replace />;
};

export default ProtectedRoute;