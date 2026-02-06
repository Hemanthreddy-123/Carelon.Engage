import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import { Search } from 'lucide-react';
import './Programs.css';

export default function Programs() {
    const [searchTerm, setSearchTerm] = useState('');
    const navigate = useNavigate();

    const programs = [
        {
            id: 'carelon',
            title: 'Carelon Global Solutions',
            category: 'Healthcare & Solutions',
            logo: (
                <div className="logo-carelon large">
                    <svg viewBox="0 0 100 100" className="knot-svg">
                        <circle cx="35" cy="35" r="20" stroke="#7C3AED" strokeWidth="12" fill="none" />
                        <circle cx="65" cy="35" r="20" stroke="#3B82F6" strokeWidth="12" fill="none" />
                        <circle cx="35" cy="65" r="20" stroke="#8B5CF6" strokeWidth="12" fill="none" />
                        <circle cx="65" cy="65" r="20" stroke="#10B981" strokeWidth="12" fill="none" />
                    </svg>
                </div>
            ),
            color: '#eef2ff', // Light Indigo
            accent: '#4f46e5'
        },
        {
            id: 'ops',
            title: 'Ops Support',
            category: 'Operations',
            logo: (
                <div className="logo-triangle large">
                    <div className="triangle-shape" style={{ borderBottomColor: '#7c3aed' }}></div>
                </div>
            ),
            color: '#faf5ff', // Light Purple
            accent: '#7c3aed'
        },
        {
            id: 'ccs',
            title: 'Contact Center Solutions',
            category: 'Customer Service',
            logo: <div className="text-logo large" style={{ color: '#db2777' }}>CCS</div>,
            color: '#fdf2f8', // Light Pink
            accent: '#db2777'
        },
        {
            id: 'ta',
            title: 'Talent Acquisition',
            category: 'Human Resources',
            logo: <div className="text-logo large" style={{ color: '#059669' }}>TA</div>,
            color: '#ecfdf5', // Light Emerald
            accent: '#059669'
        },
        {
            id: 'corp',
            title: 'Corporate Support',
            category: 'Administration',
            logo: (
                <div className="logo-chart large">
                    <div className="bar b1" style={{ background: '#2563eb' }}></div>
                    <div className="bar b2" style={{ background: '#2563eb' }}></div>
                    <div className="bar b3" style={{ background: '#2563eb' }}></div>
                </div>
            ),
            color: '#eff6ff', // Light Blue
            accent: '#2563eb'
        },
        {
            id: 'clinical-tower',
            title: 'Clinical Tower',
            category: 'Medical Services',
            logo: <div className="text-logo large" style={{ color: '#ef4444', fontSize: '32px' }}>+</div>,
            color: '#fef2f2', // Light Red
            accent: '#ef4444'
        },
        {
            id: 'carelon-services-plus',
            title: 'Carelon Services+',
            category: 'Premium Services',
            logo: <div className="text-logo large" style={{ color: '#8b5cf6', fontWeight: '800' }}>CS+</div>,
            color: '#f5f3ff', // Light Violet
            accent: '#8b5cf6'
        },
        {
            id: 'brg',
            title: 'Business Resource Group',
            category: 'Community',
            logo: (
                <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                    <circle cx="9" cy="7" r="4"></circle>
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                    <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                </svg>
            ),
            color: '#ecfdf5', // Light Emerald
            accent: '#10b981'
        },
    ];

    // Filter Logic
    const filteredPrograms = programs.filter(prog =>
        prog.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        prog.category.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleTileClick = (id) => {
        navigate(`/program/${id}`);
    };

    return (
        <Layout title="Programs">
            <div className="programs-page-container">
                {/* Search Bar */}
                <div className="prog-search-wrapper">
                    <Search className="search-icon" size={20} />
                    <input
                        type="text"
                        placeholder="Search programs, teams..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                {/* Modern Grid */}
                <div className="programs-grid">
                    {filteredPrograms.map(prog => (
                        <div
                            key={prog.id}
                            className="program-card"
                            onClick={() => handleTileClick(prog.id)}
                            style={{ borderColor: prog.color }}
                        >
                            <div className="card-visual" style={{ background: prog.color }}>
                                {prog.logo}
                            </div>
                            <div className="card-content">
                                <span className="prog-category" style={{ color: prog.accent }}>{prog.category}</span>
                                <h3 className="prog-title">{prog.title}</h3>
                                <div className="card-arrow" style={{ background: prog.accent }}>
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                                </div>
                            </div>
                        </div>
                    ))}

                    {/* Unique "Explore More" Card (Dynamic Placeholder) */}
                    {(!searchTerm || 'explore'.includes(searchTerm.toLowerCase())) && (
                        <div className="program-card explore-card" onClick={() => handleTileClick('explore')}>
                            <div className="card-visual" style={{ background: '#f8fafc' }}>
                                <div style={{ fontSize: '40px', fontWeight: '800', color: '#cbd5e1' }}>+</div>
                            </div>
                            <div className="card-content">
                                <span className="prog-category" style={{ color: '#64748b' }}>Discover</span>
                                <h3 className="prog-title">Explore More</h3>
                            </div>
                        </div>
                    )}
                </div>

                {filteredPrograms.length === 0 && searchTerm && (
                    <div className="no-results">
                        <p>No programs found matching "{searchTerm}"</p>
                    </div>
                )}
            </div>
        </Layout>
    );
}
