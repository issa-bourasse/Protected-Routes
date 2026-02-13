import React from 'react';
import { Link } from 'react-router';
import { useAuth } from '../auth/useAuth';

export default function Home() {
  const { isAuthenticated, logout } = useAuth();

  return (
    <div>
      <h1>Home Page</h1>
      <p>Welcome to the Mini SaaS App.</p>
      
      {isAuthenticated ? (
        <div>
          <p>You are logged in.</p>
          <Link to="/dashboard">Go to Dashboard</Link>
          <button onClick={logout} style={{marginLeft: '10px'}}>Logout</button>
        </div>
      ) : (
        <div>
            <Link to="/login" style={{marginRight: '10px'}}>Login</Link>
            <Link to="/register">Register</Link>
        </div>
      )}
    </div>
  );
}
