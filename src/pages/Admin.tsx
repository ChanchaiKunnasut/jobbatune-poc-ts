// src/pages/Admin.tsx

import React, { useState, useEffect } from 'react';
import { getInitialCompanies, updateCompanyStatus } from '../services/dataServices';
import type { Company } from '../types';

const Admin: React.FC = () => {
    const [companies, setCompanies] = useState<Company[]>([]);

    useEffect(() => {
        setCompanies(getInitialCompanies());
    }, []);

    const handleToggleStatus = (id: number, currentStatus: Company['status']) => {
        const newStatus: Company['status'] = currentStatus === 'Pending' ? 'Verified' : 'Pending';
        
        // Update status in mock backend
        updateCompanyStatus(id, newStatus);
        
        // Refresh local state by fetching the updated list
        setCompanies(getInitialCompanies());
    };

    return (
        <div className="container">
            <h1>Internal Team: Company Verification (Admin PoC)</h1>
            <p>Use this page to approve or reject pending company registrations.</p>

            <table className="admin-table">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Company Name</th>
                        <th>Email</th>
                        <th>Status</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {companies.map(company => (
                        <tr key={company.id}>
                            <td>{company.id}</td>
                            <td>{company.companyName}</td>
                            <td>{company.email}</td>
                            <td>
                                <span className={company.status === 'Verified' ? 'status-verified' : 'status-pending'}>
                                    {company.status}
                                </span>
                            </td>
                            <td>
                                <button 
                                    className={`btn ${company.status === 'Pending' ? 'btn-primary' : 'btn-secondary'}`}
                                    onClick={() => handleToggleStatus(company.id, company.status)}
                                >
                                    {company.status === 'Pending' ? 'Approve' : 'Set Pending'}
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default Admin;