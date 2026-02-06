import React, { useState } from 'react';
import { User, Bell } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Header({ activeTab, onTabChange, showTabs = true }) {
    const navigate = useNavigate();
    const [showNotifications, setShowNotifications] = useState(false);

    return (
        <header className="w-full bg-gradient-to-r from-indigo-700 via-indigo-800 to-purple-900 text-white flex-shrink-0 shadow-lg">
            <div className="w-full px-8 lg:px-12 py-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    {/* Company Logo - Full Circle */}
                    <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-lg">
                        <svg width="40" height="40" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <g transform="translate(35, 35)">
                                <path d="M 13 -25 L 0 -18 A 18 18 0 0 0 -18 0 L -25 13 L -32 0 A 32 32 0 0 1 0 -32 Z" fill="#4C1D95" />
                            </g>
                            <g transform="translate(65, 35) rotate(90)">
                                <path d="M 13 -25 L 0 -18 A 18 18 0 0 0 -18 0 L -25 13 L -32 0 A 32 32 0 0 1 0 -32 Z" fill="#38BDF8" />
                            </g>
                            <g transform="translate(65, 65) rotate(180)">
                                <path d="M 13 -25 L 0 -18 A 18 18 0 0 0 -18 0 L -25 13 L -32 0 A 32 32 0 0 1 0 -32 Z" fill="#2DD4BF" />
                            </g>
                            <g transform="translate(35, 65) rotate(270)">
                                <path d="M 13 -25 L 0 -18 A 18 18 0 0 0 -18 0 L -25 13 L -32 0 A 32 32 0 0 1 0 -32 Z" fill="#8B5CF6" />
                            </g>
                        </svg>
                    </div>
                    {/* Company Name */}
                    <div>
                        <h1 className="text-xl font-bold tracking-tight">Carelon.Engage</h1>
                        <p className="text-xs text-white/70 font-medium">Employee Portal</p>
                    </div>
                </div>
                <div className="flex items-center gap-4 relative">
                    <button
                        onClick={() => navigate('/menu')}
                        className="p-2.5 hover:bg-white/10 rounded-full transition-all hover:scale-105 active:scale-95 cursor-pointer z-10"
                        title="Profile"
                    >
                        <User size={22} />
                    </button>
                    <button
                        onClick={() => setShowNotifications(!showNotifications)}
                        className="p-2.5 hover:bg-white/10 rounded-full transition-all hover:scale-105 active:scale-95 relative cursor-pointer z-10"
                        title="Notifications"
                    >
                        <Bell size={22} />
                        {/* Notification Badge */}
                        <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                    </button>

                    {/* Notification Dropdown */}
                    {showNotifications && (
                        <div className="absolute top-14 right-0 w-80 bg-white rounded-xl shadow-2xl border border-gray-200 overflow-hidden z-50 animate-fadeIn">
                            <div className="bg-gradient-to-r from-indigo-600 to-purple-700 text-white px-4 py-3">
                                <h3 className="font-bold text-base">Notifications</h3>
                            </div>
                            <div className="max-h-96 overflow-y-auto">
                                <div className="p-4 hover:bg-gray-50 border-b border-gray-100 cursor-pointer transition-colors">
                                    <p className="text-sm font-semibold text-gray-900">New activity posted</p>
                                    <p className="text-xs text-gray-500 mt-1">Amielyn Caponpon shared a post</p>
                                    <p className="text-xs text-gray-400 mt-1">2 hours ago</p>
                                </div>
                                <div className="p-4 hover:bg-gray-50 border-b border-gray-100 cursor-pointer transition-colors">
                                    <p className="text-sm font-semibold text-gray-900">Quiz reminder</p>
                                    <p className="text-xs text-gray-500 mt-1">New quiz available - Test your knowledge!</p>
                                    <p className="text-xs text-gray-400 mt-1">5 hours ago</p>
                                </div>
                                <div className="p-4 hover:bg-gray-50 cursor-pointer transition-colors">
                                    <p className="text-sm font-semibold text-gray-900">Welcome to Carelon.Engage</p>
                                    <p className="text-xs text-gray-500 mt-1">Start exploring your employee portal</p>
                                    <p className="text-xs text-gray-400 mt-1">1 day ago</p>
                                </div>
                            </div>
                            <div className="bg-gray-50 px-4 py-3 text-center border-t border-gray-200">
                                <button className="text-sm font-semibold text-indigo-600 hover:text-indigo-700">View All Notifications</button>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Tabs - Full Width (Optional) */}
            {showTabs && (
                <div className="w-full border-t border-white/10">
                    <div className="w-full px-8 lg:px-12 grid grid-cols-3 gap-0">
                        {['Following', 'My Activities', 'Featured'].map(tab => (
                            <button
                                key={tab}
                                onClick={() => onTabChange(tab)}
                                className={`py-4 text-sm font-semibold transition-all relative ${activeTab === tab
                                    ? 'text-white bg-white/10'
                                    : 'text-white/60 hover:text-white/90 hover:bg-white/5'
                                    }`}
                            >
                                {tab}
                                {activeTab === tab && (
                                    <div className="absolute bottom-0 left-0 right-0 h-1 bg-white"></div>
                                )}
                            </button>
                        ))}
                    </div>
                </div>
            )}
        </header>
    );
}
