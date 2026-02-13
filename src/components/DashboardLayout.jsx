import React from 'react';
import { Outlet, Link } from 'react-router';
import { useAuth } from '../auth/useAuth';

export default function DashboardLayout() {
    const { logout, user } = useAuth();

    return (
        <div>
            <header style={{borderBottom: '1px solid #ccc', padding: '10px', marginBottom: '20px'}}>
                <h3>Dashboard</h3>
                <nav>
                    <Link to="/dashboard" style={{marginRight: '10px'}}>Overview</Link>
                    <Link to="/dashboard/profile" style={{marginRight: '10px'}}>Profile</Link>
                    <Link to="/dashboard/billing" style={{marginRight: '10px'}}>Billing</Link>
                    <Link to="/settings" style={{marginRight: '10px'}}>Settings</Link>
                    <button onClick={logout}>Logout</button>
                </nav>
                {user && <p>Welcome, {user.email}</p>}
            </header>
            <main>
                <Outlet />
            </main>
        </div>
    );
}
