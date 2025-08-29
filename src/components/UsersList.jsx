// src/components/UsersList.jsx
import React from 'react';
import { Link } from 'react-router-dom';

function UsersList() {
    const customers = [
        { id: 'APP001', name: 'Alice Johnson', email: 'alice.j@example.com', loanAmount: '$5,000', status: 'Approved', applicationDate: '2025-08-20' },
        { id: 'APP002', name: 'Bob Williams', email: 'bob.w@example.com', loanAmount: '$15,000', status: 'Pending', applicationDate: '2025-08-21' },
        { id: 'APP003', name: 'Charlie Brown', email: 'charlie.b@example.com', loanAmount: '$2,500', status: 'Rejected', applicationDate: '2025-08-22' },
        { id: 'APP004', name: 'Diana Prince', email: 'diana.p@example.com', loanAmount: '$10,000', status: 'Approved', applicationDate: '2025-08-23' },
        { id: 'APP005', name: 'Eve Adams', email: 'eve.a@example.com', loanAmount: '$7,500', status: 'Pending', applicationDate: '2025-08-24' },
        { id: 'APP006', name: 'Frank Miller', email: 'frank.m@example.com', loanAmount: '$20,000', status: 'Approved', applicationDate: '2025-08-25' },
    ];

    const getStatusClasses = (status) => {
        switch (status) {
            case 'Approved':
                return 'bg-green-100 text-green-800';
            case 'Pending':
                return 'bg-yellow-100 text-yellow-800';
            case 'Rejected':
                return 'bg-red-100 text-red-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };

    return (
        <div className="flex-1 p-6 bg-gray-50">
            <h3 className="text-3xl font-bold text-gray-900 mb-6 mt-4">All Loan Customers</h3>
            <div className="overflow-x-auto rounded-xl shadow-lg border border-gray-200"> {/* Enhanced styling */}
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-100"> {/* Lighter header background */}
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider rounded-tl-xl">Application ID</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Name</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Email</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Loan Amount</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Status</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider rounded-tr-xl">Application Date</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider rounded-tr-xl">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {customers.map((customer) => (
                            <tr key={customer.id} className="hover:bg-gray-50 transition-colors duration-150">
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{customer.id}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{customer.name}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{customer.email}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{customer.loanAmount}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm">
                                    <span className={`px-2.5 py-0.5 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusClasses(customer.status)}`}>
                                        {customer.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{customer.applicationDate}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-right font-medium">
                                    <Link to={`/admin/requests/${customer.id}`} className="text-indigo-600 hover:text-indigo-900 transition-colors duration-150">View Details</Link>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default UsersList;
