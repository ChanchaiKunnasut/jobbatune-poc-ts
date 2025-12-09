// src/services/dataService.ts

import type { Candidate, Company, ProfileData } from '../types'

const CANDIDATE_KEY = 'jobbatuneCandidates';
const COMPANY_KEY = 'jobbatuneCompanies';

// --- Candidate Functions ---

export const saveCandidate = (profileData: ProfileData, resumeFileName: string): Candidate => {
    const candidates: Candidate[] = JSON.parse(localStorage.getItem(CANDIDATE_KEY) || '[]');

    const newCandidate: Candidate = {
        id: Date.now(),
        ...profileData,
        resumeFileName,
        dateUploaded: new Date().toLocaleDateString(),
    };

    candidates.push(newCandidate);
    localStorage.setItem(CANDIDATE_KEY, JSON.stringify(candidates));
    return newCandidate;
};

export const getAllCandidates = (): Candidate[] => {
    return JSON.parse(localStorage.getItem(CANDIDATE_KEY) || '[]');
};

// --- Company Functions (Mock Data) ---

const mockCompanies: Company[] = [
    { id: 1, companyName: 'Acme Solutions', email: 'hr@acme.com', status: 'Pending' },
    { id: 2, companyName: 'Global Tech', email: 'jobs@globaltech.net', status: 'Verified' },
    { id: 3, companyName: 'Innovative Corp', email: 'info@innovative.org', status: 'Pending' },
];

export const getInitialCompanies = (): Company[] => {
    let companies: Company[] | null = JSON.parse(localStorage.getItem(COMPANY_KEY)!);

    if (!companies) {
        companies = mockCompanies;
        localStorage.setItem(COMPANY_KEY, JSON.stringify(companies));
    }
    return companies;
};

export const updateCompanyStatus = (id: number, newStatus: Company['status']): Company | null => {
    const companies = getInitialCompanies();
    const companyIndex = companies.findIndex(c => c.id === id);

    if (companyIndex > -1) {
        companies[companyIndex].status = newStatus;
        localStorage.setItem(COMPANY_KEY, JSON.stringify(companies));
        return companies[companyIndex];
    }
    return null;
};