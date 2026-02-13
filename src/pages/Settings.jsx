import React from 'react';
import { useAuth } from '../auth/useAuth';
import { Link } from 'react-router';

export default function Settings() {
    const { logout } = useAuth();
    return (
        <div>
            <h1>Settings</h1>
            <p>App settings.</p>
            <Link to="/dashboard">Back to Dashboard</Link>
            <br />
            <button onClick={logout} style={{marginTop: '10px'}}>Logout</button>
        </div>
    );
}
