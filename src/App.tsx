// src/App.tsx

import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import JobSeeker from './pages/JobSeeker';
import Employer from './pages/Employer';
import Admin from './pages/Admin';

const NavBar: React.FC = () => (
  <nav style={{ marginBottom: '20px', padding: '10px', backgroundColor: '#edecfe', borderRadius: '4px' }}>
    <Link to="/" style={{ margin: '0 15px', textDecoration: 'none', color: '#4342f5' }}>Home</Link>
    <Link to="/seeker" style={{ margin: '0 15px', textDecoration: 'none', color: '#4342f5' }}>Job Seeker (Upload)</Link>
    <Link to="/employer" style={{ margin: '0 15px', textDecoration: 'none', color: '#4342f5' }}>Employer (Search)</Link>
    <Link to="/admin" style={{ margin: '0 15px', textDecoration: 'none', color: '#4342f5' }}>Admin (Verification)</Link>
  </nav>
);

const Home: React.FC = () => (
  <div className="container" style={{ textAlign: 'center' }}>
    <h1>Jobbatune PoC Dashboard</h1>
    <p>This is the Proof of Concept covering the core flows: Job Seeker Upload, Employer Search, and Admin Verification.</p>
    <p>Please use the navigation bar above to test the features.</p>
  </div>
);

function App() {
  return (
    <Router>
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/seeker" element={<JobSeeker />} />
        <Route path="/employer" element={<Employer />} />
        <Route path="/admin" element={<Admin />} />
      </Routes>
    </Router>
  );
}

export default App;