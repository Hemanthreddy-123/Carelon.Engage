import React, { useState, useRef } from 'react';
import Layout from '../components/Layout';
import { Camera, Edit2, Smartphone, Fingerprint, ChevronRight, Key, Download, Trash2, Headphones, Shield, User, Save, X } from 'lucide-react';
import './Profile.css';

export default function Profile() {
    // 1. State for Editing
    const [isEditing, setIsEditing] = useState(false);

    // 2. User Data State
    const [userData, setUserData] = useState({
        fullName: 'John Doe',
        email: 'john.doe@example.com',
        phone: '+91 98765 43210',
        location: 'California, USA',
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200'
    });

    // 3. Image Upload Ref
    const fileInputRef = useRef(null);

    // Handlers
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setUserData(prev => ({ ...prev, [name]: value }));
    };

    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setUserData(prev => ({ ...prev, avatar: reader.result }));
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSave = () => {
        // Here you would typically send data to backend
        alert("Profile Updated Successfully!");
        setIsEditing(false);
    };

    const handleCancel = () => {
        // Reset or just close? For now just close, data persists in state unless we reload
        // Ideally we revert to original state if we had a backup. 
        // Simple toggle for now as per "Allow user to edit... Cancel closes"
        setIsEditing(false);
    };

    return (
        <Layout title="My Profile">
            <div className="profile-container">

                {/* Header Card */}
                <div className="profile-header-card">
                    <div className="header-left">
                        <div className="avatar-wrapper" onClick={() => isEditing && fileInputRef.current.click()} style={{ cursor: isEditing ? 'pointer' : 'default' }}>
                            <img src={userData.avatar} alt="Profile" />
                            <div className="camera-icon">
                                <Camera size={14} color="white" />
                            </div>
                            <input type="file" ref={fileInputRef} style={{ display: 'none' }} accept="image/*" onChange={handleImageUpload} />
                        </div>
                        <div className="user-details">
                            <h1>
                                {isEditing ? <input type="text" name="fullName" value={userData.fullName} onChange={handleInputChange} className="edit-input-header" /> : userData.fullName}
                                <span className="premium-badge">Premium Member</span>
                            </h1>
                            <p className="location-text">{userData.location}</p>
                            <p className="phone-text">{userData.phone.split(' ')[0]}</p>
                        </div>
                    </div>

                    {isEditing ? (
                        <div className="edit-actions">
                            <button className="cancel-btn" onClick={handleCancel}><X size={16} /> Cancel</button>
                            <button className="save-btn" onClick={handleSave}><Save size={16} /> Save</button>
                        </div>
                    ) : (
                        <button className="edit-profile-btn" onClick={() => setIsEditing(true)}>
                            <Edit2 size={16} /> Edit Profile
                        </button>
                    )}
                </div>

                <div className="profile-grid">
                    {/* Personal Information */}
                    <div className="info-card">
                        <div className="card-header-row">
                            <h2>Personal Information</h2>
                            <User size={20} className="header-icon" />
                        </div>
                        <div className="info-field-group">
                            <label>Full Name</label>
                            <div className="info-display-box">
                                {isEditing ? <input type="text" name="fullName" value={userData.fullName} onChange={handleInputChange} className="edit-input-field" /> : <span>{userData.fullName}</span>}
                                <ChevronRight size={18} className="chevron" />
                            </div>
                        </div>
                        <div className="info-field-group">
                            <label>Email Address</label>
                            <div className="info-display-box">
                                {isEditing ? <input type="email" name="email" value={userData.email} onChange={handleInputChange} className="edit-input-field" /> : <span>{userData.email}</span>}
                                <ChevronRight size={18} className="chevron" />
                            </div>
                        </div>
                        <div className="info-field-group">
                            <label>Phone Number</label>
                            <div className="info-display-box">
                                {isEditing ? <input type="tel" name="phone" value={userData.phone} onChange={handleInputChange} className="edit-input-field" /> : <span>{userData.phone}</span>}
                                <ChevronRight size={18} className="chevron" />
                            </div>
                        </div>
                    </div>

                    {/* Security & Login */}
                    <div className="security-card">
                        <div className="card-header-row">
                            <h2>Security & Login</h2>
                            <Shield size={20} className="header-icon" />
                        </div>
                        <div className="security-item">
                            <div className="sec-icon-circle green"><Smartphone size={20} /></div>
                            <div className="sec-details">
                                <h3>Two-Factor Authentication</h3>
                                <p>Enabled via Phone</p>
                            </div>
                            <div className="status-badge-active"><span className="dot">●</span> Active</div>
                        </div>
                        <div className="security-item">
                            <div className="sec-icon-circle purple"><Fingerprint size={20} /></div>
                            <div className="sec-details">
                                <h3>Passkey Login</h3>
                                <p>Biometric authentication</p>
                            </div>
                            <button className="configure-btn">Configure</button>
                        </div>
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="actions-card">
                    <h2>Quick Actions</h2>
                    <div className="quick-actions-grid">
                        <div className="action-box blue" onClick={() => alert("Password reset link sent!")}>
                            <div className="action-icon"><Key size={20} /></div>
                            <span>Change Password</span>
                        </div>
                        <div className="action-box green" onClick={() => alert("Downloading data...")}>
                            <div className="action-icon"><Download size={20} /></div>
                            <span>Download Data</span>
                        </div>
                        <div className="action-box purple" onClick={() => confirm("Delete account?")}>
                            <div className="action-icon"><Trash2 size={20} /></div>
                            <span>Delete Account</span>
                        </div>
                        <div className="action-box orange" onClick={() => alert("Support contacted.")}>
                            <div className="action-icon"><Headphones size={20} /></div>
                            <span>Contact Support</span>
                        </div>
                    </div>
                </div>

            </div>
        </Layout>
    );
}
