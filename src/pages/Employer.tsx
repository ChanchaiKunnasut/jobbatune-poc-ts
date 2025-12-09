// src/pages/Employer.tsx

import React, { useState, useEffect } from 'react';
import { getAllCandidates } from '../services/dataServices';
import type { Candidate } from '../types';

interface CandidateCardProps {
    candidate: Candidate;
}

const CandidateCard: React.FC<CandidateCardProps> = ({ candidate }) => (
    <div className="card">
        <h3>{candidate.name} - ({candidate.title})</h3>
        <p><strong>Location:</strong> {candidate.location}</p>
        <p><strong>Skills:</strong> {candidate.keySkills}</p>
        <p><em>Uploaded: {candidate.dateUploaded}</em></p>
        <button className="btn btn-secondary" onClick={() => alert(`PoC: Resume file would be downloaded here: ${candidate.resumeFileName}`)}>
            View Resume ({candidate.resumeFileName})
        </button>
    </div>
);

const Employer: React.FC = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [allCandidates, setAllCandidates] = useState<Candidate[]>([]);
    const [filteredCandidates, setFilteredCandidates] = useState<Candidate[]>([]);

    useEffect(() => {
        const data = getAllCandidates();
        setAllCandidates(data);
        setFilteredCandidates(data);
    }, []);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();

        const term = searchTerm.toLowerCase();

        if (!term) {
            setFilteredCandidates(allCandidates);
            return;
        }

        const results = allCandidates.filter(candidate =>
            candidate.title.toLowerCase().includes(term) ||
            candidate.keySkills.toLowerCase().includes(term) ||
            candidate.name.toLowerCase().includes(term)
        );

        setFilteredCandidates(results);
    };

    return (
        <div className="container">
            <h1>Employer Candidate Search (PoC)</h1>
            <p>Use the search box to find candidates by Title, Skill, or Name.</p>

            <form onSubmit={handleSearch} style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
                <input
                    type="text"
                    placeholder="Search by Title or Skill (e.g., React or Finance)"
                    value={searchTerm}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchTerm(e.target.value)}
                    style={{ flexGrow: 1 }}
                />
                <button type="submit" className="btn btn-primary">Search</button>
            </form>

            <h2>Search Results ({filteredCandidates.length} found)</h2>
            {filteredCandidates.length > 0 ? (
                filteredCandidates.map(candidate => (
                    <CandidateCard key={candidate.id} candidate={candidate} />
                ))
            ) : (
                <p>No candidates match your search. Try uploading some profiles first via the Job Seeker link.</p>
            )}
        </div>
    );
};

export default Employer;