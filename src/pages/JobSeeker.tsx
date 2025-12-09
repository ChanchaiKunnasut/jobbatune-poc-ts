// src/pages/JobSeeker.tsx

import React, { useState } from 'react';
import { saveCandidate } from '../services/dataServices';
import type { ProfileData } from '../types';

const JobSeeker: React.FC = () => {
    const [profile, setProfile] = useState<ProfileData>({
        name: '',
        title: '',
        email: '',
        location: '',
        keySkills: '',
    });
    const [resumeFile, setResumeFile] = useState<File | null>(null);
    const [message, setMessage] = useState('');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setProfile(prev => ({ ...prev, [name]: value }));
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            setResumeFile(e.target.files[0]);
        } else {
            setResumeFile(null);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!resumeFile || !profile.name || !profile.email) {
            setMessage('Please fill all required fields and upload a resume.');
            return;
        }

        try {
            // Save profile data to mock backend
            saveCandidate(profile, resumeFile.name);

            // Clear form and show success
            setProfile({ name: '', title: '', email: '', location: '', keySkills: '' });
            setResumeFile(null);
            setMessage(`Success! Resume for ${profile.name} uploaded and profile saved.`);
            // Reset file input manually
            (document.getElementById('resumeFile') as HTMLInputElement).value = '';
        } catch (error) {
            setMessage('Error saving profile.');
        }
    };

    return (
        <div className="container">
            <h1>Job Seeker Onboarding</h1>
            <p>Step 1: Upload Resume & Basic Profile Info</p>

            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="resumeFile">Upload Resume (PDF/DOCX):</label>
                    <input type="file" id="resumeFile" accept=".pdf,.doc,.docx" onChange={handleFileChange} required />
                </div>

                <div className="form-group">
                    <label htmlFor="name">Full Name:</label>
                    <input type="text" id="name" name="name" value={profile.name} onChange={handleChange} required />
                </div>

                <div className="form-group">
                    <label htmlFor="title">Current/Target Title:</label>
                    <input type="text" id="title" name="title" value={profile.title} onChange={handleChange} />
                </div>

                <div className="form-group">
                    <label htmlFor="email">Email:</label>
                    <input type="text" id="email" name="email" value={profile.email} onChange={handleChange} required />
                </div>

                <div className="form-group">
                    <label htmlFor="location">Preferred Location:</label>
                    <input type="text" id="location" name="location" value={profile.location} onChange={handleChange} />
                </div>

                <div className="form-group">
                    <label htmlFor="keySkills">Key Skills (Comma Separated):</label>
                    <textarea id="keySkills" name="keySkills" rows={3} value={profile.keySkills} onChange={handleChange}></textarea>
                </div>

                <button type="submit" className="btn btn-primary">Submit Profile</button>
            </form>

            {message && <p style={{ color: message.includes('Success') ? 'green' : 'red', marginTop: '15px' }}>{message}</p>}
        </div>
    );
};

export default JobSeeker;