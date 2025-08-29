// src/components/Sidebar.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import {
    IoHomeOutline,       // For Dashboard
    IoPeopleOutline,     // For All Customers / My Profile
    IoDocumentTextOutline, // For New Requests / My Loan Applications
    IoLogOutOutline,     // For Logout
    IoPersonOutline,     // Used in User's My Profile (if needed, but IoPeopleOutline is more generic for 'Users')
    IoMailOutline        // Used in User's My Loan Applications (if needed)
} from 'react-icons/io5'; // Import all necessary icons from react-icons

function Sidebar({ role }) { // Accept the 'role' prop
    return (
        // The main container for the sidebar, ensuring it's always block-level for medium screens and up,
        // and has the desired background, width, shadow, and rounded corners.
        <div className="hidden h-screen bg-gray-900 md:block min-h-screen w-64 shadow-lg rounded-r-lg">
            {/* Logo/Title Section */}
            <div className="py-4 text-2xl uppercase text-center tracking-widest bg-green-700 border-b-2 border-green-600 mb-8 rounded-tr-lg">
                <Link to="/" className="text-white font-bold">LoanEase</Link>
            </div>
  
            {/* Navigation Section */}
            <nav className="text-sm text-gray-300">
                <ul className="flex flex-col space-y-2"> {/* Add space between list items */}
                    {role === 'admin' && (
                        <>
                            {/* Admin Links */}
                            <li className="px-4 py-2 hover:bg-gray-700 rounded-md mx-2 transition-colors duration-200">
                                <Link className="flex items-center text-white" to="/admin/dashboard">
                                    <IoHomeOutline className="w-5 h-5 mr-3" /> {/* Dashboard icon */}
                                    Dashboard
                                </Link>
                            </li>
                            <li className="px-4 py-2 hover:bg-gray-700 rounded-md mx-2 transition-colors duration-200">
                                <Link className="flex items-center text-white" to="/admin/users">
                                    <IoPeopleOutline className="w-5 h-5 mr-3" /> {/* All Customers icon */}
                                    All Customers
                                </Link>
                            </li>
                            <li className="px-4 py-2 hover:bg-gray-700 rounded-md mx-2 transition-colors duration-200">
                                <Link className="flex items-center text-white" to="/admin/requests">
                                    <IoDocumentTextOutline className="w-5 h-5 mr-3" /> {/* New Requests icon */}
                                    New Requests
                                </Link>
                            </li>
                        </>
                    )}
                    {role === 'user' && (
                        <>
                            {/* User Links */}
                            <li className="px-4 py-2 hover:bg-gray-700 rounded-md mx-2 transition-colors duration-200">
                                <Link className="flex items-center text-white" to="/user/profile">
                                    <IoPersonOutline className="w-5 h-5 mr-3" /> {/* My Profile icon */}
                                    My Profile
                                </Link>
                            </li>
                            <li className="px-4 py-2 hover:bg-gray-700 rounded-md mx-2 transition-colors duration-200">
                                <Link className="flex items-center text-white" to="/user/applications">
                                    <IoMailOutline className="w-5 h-5 mr-3" /> {/* My Loan Applications icon */}
                                    My Loan Applications
                                </Link>
                            </li>
                        </>
                    )}
                    {/* Logout Link - common for both roles, placed at the bottom */}
                    <li className="px-4 py-2 hover:bg-gray-700 rounded-md mx-2 transition-colors duration-200 mt-8">
                        <Link className="flex items-center text-white" to="/logout">
                            <IoLogOutOutline className="w-5 h-5 mr-3" /> {/* Logout icon */}
                            Logout
                        </Link>
                    </li>
                </ul>
            </nav>
        </div>
    );
}

export default Sidebar;
