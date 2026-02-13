import React from 'react';
import { useAuth } from '../auth/useAuth';

export default function Profile() {
    const { user } = useAuth();
    return (
        <div>
            <h2>Profile</h2>
            <p>Email: {user?.email}</p>
        </div>
    );
}
