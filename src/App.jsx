// src/App.jsx
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import AdminPage from './pages/AdminPage';
import UserPage from './pages/UserPage';
import React, { useState, useEffect } from 'react';

function App() {
    // This state determines which set of routes and sidebar to display
    const [userRole, setUserRole] = useState('admin'); // Set 'admin' or 'user' here for testing

    // The root path "/" redirects based on this userRole
    return (
        <Router>
            <Routes>
                <Route
                    path="/"
                    element={
                        userRole === 'admin' ? (
                            <Navigate to="/admin/dashboard" replace />
                        ) : (
                            <Navigate to="/user/profile" replace />
                        )
                    }
                />
                {/* Admin routes render the AdminPage, which includes the admin sidebar */}
                <Route path="/admin/*" element={<AdminPage />} />
                {/* User routes render the UserPage, which includes the user sidebar */}
                <Route path="/user/*" element={<UserPage />} />
                <Route path="*" element={<h1 className="flex items-center justify-center h-screen text-4xl text-gray-700">404 - Page Not Found</h1>} />
            </Routes>
        </Router>
    );
}

export default App;
