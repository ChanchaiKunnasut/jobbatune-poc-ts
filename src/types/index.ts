// src/types/index.ts

export interface Candidate {
    id: number;
    name: string;
    title: string;
    email: string;
    location: string;
    keySkills: string;
    resumeFileName: string;
    dateUploaded: string;
}

export interface Company {
    id: number;
    companyName: string;
    email: string;
    status: 'Pending' | 'Verified'; // Strictly defined status
}

export interface ProfileData {
    name: string;
    title: string;
    email: string;
    location: string;
    keySkills: string;
}