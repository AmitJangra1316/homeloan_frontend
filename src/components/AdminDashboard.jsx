// src/components/AdminDashboard.jsx
import React from 'react';
import { IoCheckmarkCircleOutline, IoAlertCircleOutline, IoCloseCircleOutline, IoWalletOutline } from 'react-icons/io5'; // Updated icons

function AdminDashboard() {
    const loanData = {
        totalLoans: 1234,
        approved: 987,
        pending: 200,
        rejected: 47,
    };

    const recentApplications = [
        { id: 'APP001', applicant: 'Alice Johnson', amount: '$5,000', status: 'Approved', date: '2025-08-25' },
        { id: 'APP002', applicant: 'Bob Williams', amount: '$15,000', status: 'Pending', date: '2025-08-24' },
        { id: 'APP003', applicant: 'Charlie Brown', amount: '$2,500', status: 'Rejected', date: '2025-08-23' },
        { id: 'APP004', applicant: 'Diana Prince', amount: '$10,000', status: 'Approved', date: '2025-08-22' },
        { id: 'APP005', applicant: 'Eve Adams', amount: '$7,500', status: 'Pending', date: '2025-08-21' },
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
        <div className="flex-1 p-6 bg-gray-50 rounded-tl-lg">
            <h1 className="text-3xl font-bold text-gray-900 mb-8">Admin Dashboard Overview</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {/* Card 1: Total Loans */}
                <div className="bg-white rounded-xl shadow-lg p-6 flex items-center justify-between border border-gray-100 hover:shadow-xl transition-shadow duration-300">
                    <div>
                        <h3 className="text-sm font-medium text-gray-500">Total Loans</h3>
                        <p className="text-4xl font-extrabold text-gray-900 mt-2">{loanData.totalLoans}</p>
                    </div>
                    <IoWalletOutline className="w-12 h-12 text-indigo-500 opacity-60" />
                </div>

                {/* Card 2: Approved Loans */}
                <div className="bg-white rounded-xl shadow-lg p-6 flex items-center justify-between border border-gray-100 hover:shadow-xl transition-shadow duration-300">
                    <div>
                        <h3 className="text-sm font-medium text-gray-500">Approved Loans</h3>
                        <p className="text-4xl font-extrabold text-gray-900 mt-2">{loanData.approved}</p>
                    </div>
                    <IoCheckmarkCircleOutline className="w-12 h-12 text-green-500 opacity-60" />
                </div>

                {/* Card 3: Pending Loans */}
                <div className="bg-white rounded-xl shadow-lg p-6 flex items-center justify-between border border-gray-100 hover:shadow-xl transition-shadow duration-300">
                    <div>
                        <h3 className="text-sm font-medium text-gray-500">Pending Loans</h3>
                        <p className="text-4xl font-extrabold text-gray-900 mt-2">{loanData.pending}</p>
                    </div>
                    <IoAlertCircleOutline className="w-12 h-12 text-yellow-500 opacity-60" />
                </div>

                {/* Card 4: Rejected Loans */}
                <div className="bg-white rounded-xl shadow-lg p-6 flex items-center justify-between border border-gray-100 hover:shadow-xl transition-shadow duration-300">
                    <div>
                        <h3 className="text-sm font-medium text-gray-500">Rejected Loans</h3>
                        <p className="text-4xl font-extrabold text-gray-900 mt-2">{loanData.rejected}</p>
                    </div>
                    <IoCloseCircleOutline className="w-12 h-12 text-red-500 opacity-60" />
                </div>
            </div>

            {/* Recent Loan Applications Table */}
            <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
                <h3 className="text-xl font-semibold text-gray-800 mb-6">Recent Loan Applications</h3>
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider rounded-tl-xl">Application ID</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Applicant</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider rounded-tr-xl">Date</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {recentApplications.map((app) => (
                                <tr key={app.id} className="hover:bg-gray-50 transition-colors duration-150">
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{app.id}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{app.applicant}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{app.amount}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                                        <span className={`px-2.5 py-0.5 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusClasses(app.status)}`}>
                                            {app.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{app.date}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

export default AdminDashboard;
