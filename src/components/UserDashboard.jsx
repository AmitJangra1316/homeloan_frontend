// src/components/UserDashboard.jsx
import React from 'react';
import { IoDocumentTextOutline, IoWalletOutline, IoRocketOutline, IoPersonOutline } from 'react-icons/io5'; // IoPersonOutline added here

function UserDashboard() {
    const user = {
        name: 'Jane Doe',
        email: 'jane.doe@example.com',
        totalLoans: 2,
        totalLoanAmount: '$50,000',
        memberSince: '2023-01-10',
    };

    const myApplications = [
        { id: 'UL001', loanType: 'Personal Loan', amount: '$10,000', status: 'Approved', date: '2025-07-15' },
        { id: 'UL002', loanType: 'Home Loan', amount: '$40,000', status: 'Pending', date: '2025-08-25' },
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
            <h1 className="text-3xl font-bold text-gray-900 mb-8">Welcome Back, {user.name}!</h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                {/* User Profile Card */}
                <div className="bg-white rounded-xl shadow-lg p-6 flex flex-col items-center justify-center border border-gray-100 hover:shadow-xl transition-shadow duration-300">
                    <IoPersonOutline className="w-16 h-16 text-indigo-600 mb-3" /> {/* This icon will now be defined */}
                    <h3 className="text-xl font-semibold text-gray-900">{user.name}</h3>
                    <p className="text-gray-600 text-sm">{user.email}</p>
                    <p className="text-gray-500 text-xs mt-2">Member Since: {user.memberSince}</p>
                </div>

                {/* Total Loans Card */}
                <div className="bg-white rounded-xl shadow-lg p-6 flex flex-col items-center justify-center border border-gray-100 hover:shadow-xl transition-shadow duration-300">
                    <IoWalletOutline className="w-12 h-12 text-blue-500 mb-3" />
                    <h3 className="text-sm font-medium text-gray-500">Total Loans</h3>
                    <p className="text-4xl font-extrabold text-gray-900 mt-2">{user.totalLoans}</p>
                </div>

                {/* Total Loan Amount Card */}
                <div className="bg-white rounded-xl shadow-lg p-6 flex flex-col items-center justify-center border border-gray-100 hover:shadow-xl transition-shadow duration-300">
                    <IoDocumentTextOutline className="w-12 h-12 text-purple-500 mb-3" />
                    <h3 className="text-sm font-medium text-gray-500">Total Loan Amount</h3>
                    <p className="text-4xl font-extrabold text-gray-900 mt-2">{user.totalLoanAmount}</p>
                </div>
            </div>

            {/* Create New Request Section */}
            <div className="bg-indigo-600 text-white rounded-xl shadow-lg p-6 mb-8 flex items-center justify-between border border-indigo-700 hover:shadow-xl transition-shadow duration-300">
                <div>
                    <h3 className="text-2xl font-bold mb-2">Ready for a New Loan?</h3>
                    <p className="text-indigo-100">Quickly apply for a new loan request here.</p>
                </div>
                <button className="bg-white text-indigo-700 hover:bg-indigo-100 font-bold py-3 px-8 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 flex items-center">
                    <IoRocketOutline className="w-5 h-5 mr-2" />
                    Apply Now
                </button>
            </div>


            {/* My Loan Applications Table */}
            <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
                <h3 className="text-xl font-semibold text-gray-800 mb-6">My Loan Applications</h3>
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-100">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider rounded-tl-xl">Application ID</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Loan Type</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Amount</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Status</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider rounded-tr-xl">Date</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {myApplications.map((app) => (
                                <tr key={app.id} className="hover:bg-gray-50 transition-colors duration-150">
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{app.id}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{app.loanType}</td>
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

export default UserDashboard;
