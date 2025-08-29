// src/components/LoanApplicationDetails.jsx
import React from 'react';
import { useParams } from 'react-router-dom'; // To get ID from URL

function LoanApplicationDetails() {
    const { id } = useParams(); // Get the application ID from the URL

    // Placeholder data - in a real app, you'd fetch this based on `id`
    const loanRequest = {
        id: id || 'APP006', // Use ID from URL or default
        name: 'Frank Miller',
        email: 'frank.m@example.com',
        loanType: 'Home Loan',
        amount: '$200,000',
        term: '30 years',
        purpose: 'Purchase new home',
        income: '$80,000',
        creditScore: 780,
        status: 'Pending',
        documents: ['ID Proof (PDF)', 'Salary Slips (PDF)', 'Property Documents (PDF)'],
        notes: 'Applicant has a stable job history and good credit.',
    };

    return (
        <div className="flex-1 p-6 bg-gray-50 rounded-tl-lg">
            <h1 className="text-3xl font-bold text-gray-900 mb-8">Application Details: {loanRequest.id}</h1>
            <div className="bg-white rounded-xl shadow-lg p-8 mb-6 border border-gray-100">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-gray-700">
                    <div>
                        <p className="text-sm font-medium text-gray-500">Applicant Name:</p>
                        <p className="font-semibold text-lg">{loanRequest.name}</p>
                    </div>
                    <div>
                        <p className="text-sm font-medium text-gray-500">Email:</p>
                        <p className="font-semibold text-lg">{loanRequest.email}</p>
                    </div>
                    <div>
                        <p className="text-sm font-medium text-gray-500">Loan Amount:</p>
                        <p className="font-semibold text-xl text-indigo-700">{loanRequest.amount}</p>
                    </div>
                    <div>
                        <p className="text-sm font-medium text-gray-500">Loan Type:</p>
                        <p className="font-semibold text-lg">{loanRequest.loanType}</p>
                    </div>
                    <div>
                        <p className="text-sm font-medium text-gray-500">Loan Term:</p>
                        <p className="font-semibold text-lg">{loanRequest.term}</p>
                    </div>
                    <div>
                        <p className="text-sm font-medium text-gray-500">Purpose:</p>
                        <p className="font-semibold text-lg">{loanRequest.purpose}</p>
                    </div>
                    <div>
                        <p className="text-sm font-medium text-gray-500">Income:</p>
                        <p className="font-semibold text-lg">{loanRequest.income}</p>
                    </div>
                    <div>
                        <p className="text-sm font-medium text-gray-500">Credit Score:</p>
                        <p className="font-semibold text-lg">{loanRequest.creditScore}</p>
                    </div>
                    <div>
                        <p className="text-sm font-medium text-gray-500">Current Status:</p>
                        <p className="font-semibold text-lg">
                            <span className="px-3 py-1 inline-flex text-base leading-5 font-semibold rounded-full bg-yellow-100 text-yellow-800 shadow-sm">
                                {loanRequest.status}
                            </span>
                        </p>
                    </div>
                </div>

                <div className="mt-8 border-t border-gray-200 pt-6">
                    <h4 className="text-xl font-semibold text-gray-800 mb-4">Supporting Documents</h4>
                    <ul className="list-disc list-inside space-y-2 text-gray-700">
                        {loanRequest.documents.map((doc, index) => (
                            <li key={index} className="flex items-center">
                                <span className="text-indigo-600 mr-2">🔗</span> {doc}
                                <button className="ml-4 text-sm text-indigo-500 hover:text-indigo-700 transition-colors duration-150">View</button>
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="mt-8 border-t border-gray-200 pt-6">
                    <h4 className="text-xl font-semibold text-gray-800 mb-4">Admin Notes</h4>
                    <p className="text-gray-700 italic">{loanRequest.notes}</p>
                </div>
            </div>

            <div className="flex space-x-4 mt-8">
                <button className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-8 rounded-full shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105">Approve Application</button>
                <button className="bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-8 rounded-full shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105">Reject Application</button>
            </div>
        </div>
    );
}

export default LoanApplicationDetails;
