// src/pages/UserPage.jsx
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Sidebar from '../components/Sidebar'; // UserPage imports the Sidebar
import UserDashboard from '../components/UserDashboard';

function UserPage() {
    return (
        <div className="flex h-screen bg-gray-100 font-inter overflow-hidden">
            <Sidebar role="user" /> {/* Passes 'user' role to Sidebar */}
            <div className="flex flex-col flex-1 overflow-x-hidden overflow-y-auto">
                <main className="flex-1">
                    <Routes>
                        <Route path="profile" element={<UserDashboard />} />
                        <Route path="applications" element={<UserDashboard />} />
                        <Route path="*" element={<UserDashboard />} />
                    </Routes>
                </main>
            </div>
        </div>
    );
}

export default UserPage;
