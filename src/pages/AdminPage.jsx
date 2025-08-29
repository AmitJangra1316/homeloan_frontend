// src/pages/AdminPage.jsx
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Sidebar from '../components/Sidebar'; // AdminPage imports the Sidebar
import AdminDashboard from '../components/AdminDashboard';
import UsersList from '../components/UsersList';
import LoanApplicationDetails from '../components/LoanApplicationDetails';

function AdminPage() {
    return (
        <div className="flex h-screen bg-gray-100 font-inter overflow-hidden">
            <Sidebar role="admin" /> {/* Passes 'admin' role to Sidebar */}
            <div className="flex flex-col flex-1 overflow-x-hidden overflow-y-auto">
                <main className="flex-1">
                    <Routes>
                        <Route path="dashboard" element={<AdminDashboard />} />
                        <Route path="users" element={<UsersList />} />
                        <Route path="requests" element={<LoanApplicationDetails />} />
                        <Route path="requests/:id" element={<LoanApplicationDetails />} />
                        <Route path="*" element={<AdminDashboard />} />
                    </Routes>
                </main>
            </div>
        </div>
    );
}

export default AdminPage;
