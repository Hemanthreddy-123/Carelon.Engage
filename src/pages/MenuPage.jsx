import React from 'react';
import Layout from '../components/Layout';
import { Settings, HelpCircle, Shield, LogOut, Bell, User, MessageCircle } from 'lucide-react';
import './MenuPage.css';

export default function MenuPage() {

    const menuItems = [
        { icon: <User size={20} />, label: 'Account Settings', action: () => alert('Opening Account Settings...') },
        { icon: <Bell size={20} />, label: 'Notifications', action: () => alert('Opening Notifications...') },
        { icon: <Shield size={20} />, label: 'Privacy & Security', action: () => alert('Opening Privacy Settings...') },
        { icon: <HelpCircle size={20} />, label: 'Help & Support', action: () => alert('Opening Help Center...') },
        { icon: <MessageCircle size={20} />, label: 'Give Feedback', action: () => alert('Opening Feedback Form...') },
    ];

    const handleLogout = () => {
        if (confirm("Are you sure you want to logout?")) {
            window.location.href = '/login';
        }
    };

    return (
        <Layout title="Menu">
            <div className="menu-page-container">
                <div className="menu-group">
                    {menuItems.map((item, index) => (
                        <div key={index} className="menu-link-item" onClick={item.action}>
                            <div className="link-icon">
                                {item.icon}
                            </div>
                            <span className="link-label">{item.label}</span>
                            <div className="link-arrow">›</div>
                        </div>
                    ))}
                </div>

                <div className="menu-group logout-group">
                    <div className="menu-link-item logout" onClick={handleLogout}>
                        <div className="link-icon">
                            <LogOut size={20} />
                        </div>
                        <span className="link-label">Logout</span>
                    </div>
                </div>

                <p className="app-version">Version 2.4.0</p>
            </div>
        </Layout>
    );
}
