import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
    Home, User, Settings, BarChart3, HelpCircle, LogOut,
    Bell, Search, Moon, Sun, Menu, X, Zap, Plus, MoreHorizontal, BarChart2, Users
} from 'lucide-react';
import './Layout.css';

export default function Layout({ children, title = "Dashboard" }) {
    const navigate = useNavigate();
    const location = useLocation();

    // ... existing hooks ...

    const [darkMode, setDarkMode] = useState(() => localStorage.getItem('darkMode') === 'true');
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [userSession, setUserSession] = useState(null);

    useEffect(() => {
        const session = localStorage.getItem('userSession');
        if (!session) navigate('/login');
        else setUserSession(JSON.parse(session));
    }, [navigate]);

    useEffect(() => {
        if (darkMode) document.documentElement.classList.add('dark-mode');
        else document.documentElement.classList.remove('dark-mode');
        localStorage.setItem('darkMode', darkMode);
    }, [darkMode]);

    const handleLogout = () => {
        localStorage.removeItem('userSession');
        navigate('/login');
    };

    const menuItems = [
        { icon: Users, label: 'Following', path: '/following' }, // Was Dashboard
        { icon: BarChart3, label: 'My Activities', path: '/my-activities' },
        { icon: Zap, label: 'Featured', path: '/featured' },
        { icon: Plus, label: 'Record', path: '/record' },
        { icon: Settings, label: 'Programs', path: '/programs' },
        { icon: Search, label: 'Search', path: '/search' },
        { icon: User, label: 'Profile', path: '/profile' },
    ];

    return (
        <div className="layout-container">
            {/* Sidebar */}
            <aside className={`sidebar ${sidebarOpen ? 'open' : 'closed'}`}>
                <div className="sidebar-header">
                    <div className="logo-section">
                        {/* 8K SVG Logo Recreation */}
                        <div className="logo-icon-svg">
                            <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <circle cx="35" cy="35" r="20" stroke="#7C3AED" strokeWidth="12" />
                                <circle cx="65" cy="35" r="20" stroke="#3B82F6" strokeWidth="12" />
                                <circle cx="35" cy="65" r="20" stroke="#8B5CF6" strokeWidth="12" />
                                <circle cx="65" cy="65" r="20" stroke="#10B981" strokeWidth="12" />
                                <path d="M50 35L50 65M35 50L65 50" stroke="white" strokeWidth="8" strokeLinecap="round" />
                            </svg>
                        </div>
                        {sidebarOpen && (
                            <span className="logo-text">
                                Carelon<span className="logo-dot">.</span>Engage
                            </span>
                        )}
                    </div>
                </div>

                <nav className="sidebar-nav">
                    {menuItems.map((item, index) => (
                        <button
                            key={index}
                            className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
                            onClick={() => navigate(item.path)}
                        >
                            <item.icon size={20} />
                            {sidebarOpen && <span>{item.label}</span>}
                        </button>
                    ))}
                </nav>

                <div className="sidebar-footer">
                    <button className="nav-item logout-btn" onClick={handleLogout}>
                        <LogOut size={20} />
                        {sidebarOpen && <span>Logout</span>}
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="main-content">
                <header className="top-navbar">
                    <div className="navbar-left">
                        {/* Sidebar Toggle removed for cleaner desktop look as requested */}
                        <h1 className="page-title">{title}</h1>
                    </div>

                    <div className="navbar-right">
                        <button className="icon-btn theme-toggle" onClick={() => setDarkMode(!darkMode)} title="Toggle Dark Mode">
                            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
                        </button>
                    </div>
                </header>

                <div className="content-area">
                    {children}
                </div>
            </main>
            {/* Bottom Navigation (Mobile Only) */}
            <div className="bottom-nav">
                <button
                    className={`nav-btn ${location.pathname === '/following' || location.pathname === '/home' ? 'active' : ''}`}
                    onClick={() => navigate('/following')}
                >
                    <Home size={24} />
                    <span>Home</span>
                </button>
                <button
                    className={`nav-btn ${location.pathname === '/programs' ? 'active' : ''}`}
                    onClick={() => navigate('/programs')}
                >
                    <BarChart2 size={24} />
                    <span>Programs</span>
                </button>

                {/* Standard Record Button - Centered in flow but simple style */}
                <button
                    className={`nav-btn ${location.pathname === '/record' ? 'active' : ''}`}
                    onClick={() => navigate('/record')}
                >
                    <Plus size={24} />
                    <span>Record</span>
                </button>

                <button
                    className={`nav-btn ${location.pathname === '/search' ? 'active' : ''}`}
                    onClick={() => navigate('/search')}
                >
                    <Search size={24} />
                    <span>Search</span>
                </button>
                <button
                    className={`nav-btn ${location.pathname === '/menu' ? 'active' : ''}`}
                    onClick={() => navigate('/menu')}
                >
                    <MoreHorizontal size={24} />
                    <span>Menu</span>
                </button>
            </div>
        </div>
    );
}
