import React, { useState } from 'react';
import Layout from '../components/Layout';
import { Search } from 'lucide-react';
import './SearchPage.css';

export default function SearchPage() {
    const [searchTerm, setSearchTerm] = useState('');
    const [view, setView] = useState('all'); // all, people, posts, programs

    const trendingTopics = ['Development', 'HR Events', 'Leadership', 'Design System', 'Remote Work'];

    // Mock Data
    const data = {
        people: [
            { name: 'Aaron Barrios', role: 'Developer', avatar: 'AB' },
            { name: 'John Doe', role: 'Product Manager', avatar: 'JD' },
            { name: 'Amielyn Caponpon', role: 'HR Manager', avatar: 'AC' }
        ],
        posts: [
            { title: 'Q1 Achievements', author: 'Amielyn', type: 'post' },
            { title: 'New Design System Launch', author: 'Design Team', type: 'post' }
        ],
        programs: [
            { title: 'Carelon Global Solutions', category: 'Healthcare', color: '#4f46e5' },
            { title: 'Talent Acquisition', category: 'HR', color: '#059669' }
        ]
    };

    const filter = (list) => list.filter(item => (item.name || item.title).toLowerCase().includes(searchTerm.toLowerCase()));

    return (
        <Layout title="Search">
            <div className="search-page-container premium-search">

                {/* Search Input Hero */}
                <div className="search-hero">
                    <div className="search-bar-wrapper">
                        <Search className="search-icon-large" size={24} />
                        <input
                            type="text"
                            placeholder="Search everything..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            autoFocus
                        />
                    </div>
                </div>

                {/* Trending Pills */}
                {!searchTerm && (
                    <div className="trending-section">
                        <h4>Trending Searches</h4>
                        <div className="pills-row">
                            {trendingTopics.map(topic => (
                                <button key={topic} onClick={() => setSearchTerm(topic)} className="trend-pill">
                                    {topic}
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                {/* Results Section */}
                <div className="search-results">
                    {/* People Results */}
                    {(view === 'all' || view === 'people') && filter(data.people).length > 0 && (
                        <div className="section-block">
                            <h3 className="section-title">People</h3>
                            {filter(data.people).map((p, i) => (
                                <div key={i} className="result-card person-card" onClick={() => alert(`Visiting ${p.name}`)}>
                                    <div className="result-avatar">{p.avatar}</div>
                                    <div className="result-info">
                                        <h5>{p.name}</h5>
                                        <span>{p.role}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* Programs Results */}
                    {(view === 'all' || view === 'programs') && filter(data.programs).length > 0 && (
                        <div className="section-block">
                            <h3 className="section-title">Programs</h3>
                            {filter(data.programs).map((p, i) => (
                                <div key={i} className="result-card program-card-mini" style={{ borderLeft: `4px solid ${p.color}` }} onClick={() => alert(`Opening ${p.title}`)}>
                                    <div className="result-info">
                                        <h5>{p.title}</h5>
                                        <span className="cat-badge" style={{ color: p.color }}>{p.category}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* Posts Results */}
                    {(view === 'all' || view === 'posts') && filter(data.posts).length > 0 && (
                        <div className="section-block">
                            <h3 className="section-title">Posts</h3>
                            {filter(data.posts).map((p, i) => (
                                <div key={i} className="result-card post-card-mini" onClick={() => alert(`Reading ${p.title}`)}>
                                    <div className="result-info">
                                        <h5>{p.title}</h5>
                                        <span>Posted by {p.author}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {searchTerm && filter(data.people).length === 0 && filter(data.programs).length === 0 && filter(data.posts).length === 0 && (
                    <div className="no-results-state">
                        <p>No results found for "{searchTerm}"</p>
                    </div>
                )}

            </div>
        </Layout>
    );
}
