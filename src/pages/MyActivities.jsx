import React, { useState } from 'react';
import Layout from '../components/Layout';
import { Trophy, Calendar, ThumbsUp, MessageSquare, Share2, CheckCircle, Clock, Filter, ChevronRight, Activity } from 'lucide-react';
import './MyActivities.css';

export default function MyActivities() {
    const [filter, setFilter] = useState('All');

    // Interaction States
    const [likes, setLikes] = useState({ 1: 12, 2: 24, 3: 2, 4: 45 });
    const [likedState, setLikedState] = useState({}); // Stores if user LIKED it
    const [activeCommentId, setActiveCommentId] = useState(null);
    const [comments, setComments] = useState({
        1: [{ user: 'Manager', text: 'Excellent work!', time: '10m' }],
        2: [],
        4: [{ user: 'HR', text: 'Good to see you there!', time: '1h' }]
    });
    const [newComment, setNewComment] = useState("");

    const activities = [
        {
            id: 1, type: 'quiz', title: 'Weekly Trivia Challenge',
            user: 'Asha Atti', action: 'scored', score: '100 Points',
            status: 'Winner', date: 'Just now', time: '11:42 AM',
            footerMsg: 'You nailed it! Perfect score.',
            color: '#f59e0b'
        },
        {
            id: 2, type: 'run', title: 'Morning Run',
            user: 'Asha Atti', action: 'completed', score: '5.2 km',
            status: 'Personal Best', date: 'Today', time: '07:15 AM',
            footerMsg: 'Great pace! Keep it up.',
            color: '#ec4899' // Pink for run
        },
        {
            id: 3, type: 'quiz', title: 'Tech Safety Audit',
            user: 'Asha Atti', action: 'passed with', score: '30 Points',
            status: 'Completed', date: 'Yesterday', time: '06:30 PM',
            footerMsg: 'Certification updated.',
            color: '#3b82f6'
        },
        {
            id: 4, type: 'event', title: 'Global Townhall',
            user: 'Asha Atti', action: 'checked in at', score: '+50 Points',
            status: 'Verified', date: '20 Oct', time: '09:00 AM',
            footerMsg: 'Thanks for joining live!',
            color: '#10b981'
        }
    ];

    const filteredActivities = filter === 'All' ? activities : activities.filter(a => a.type === filter.toLowerCase());

    const handleLike = (id) => {
        const isLiked = likedState[id];
        setLikedState(prev => ({ ...prev, [id]: !isLiked }));
        setLikes(prev => ({ ...prev, [id]: isLiked ? prev[id] - 1 : prev[id] + 1 }));
    };

    const handleShare = (activity) => {
        if (navigator.share) {
            navigator.share({
                title: activity.title,
                text: `I just ${activity.action} ${activity.title}!`,
                url: window.location.href
            }).catch(console.error);
        } else {
            alert(`Link for ${activity.title} copied!`);
        }
    };

    const handlePostComment = (id) => {
        if (!newComment.trim()) return;
        const newC = { user: 'You', text: newComment, time: 'Just now' };
        setComments(prev => ({ ...prev, [id]: [...(prev[id] || []), newC] }));
        setNewComment("");
    };

    return (
        <Layout title="My Activities">
            <div className="my-activities-container fancy-scroll">
                {/* Header Stats */}
                <div className="stats-overview">
                    <div className="stat-card total-points">
                        <div className="stat-icon"><Trophy size={24} /></div>
                        <div>
                            <h3>1,250</h3>
                            <p>Total Points</p>
                        </div>
                    </div>
                    <div className="stat-card activities-count">
                        <div className="stat-icon"><Activity size={24} /></div>
                        <div>
                            <h3>42</h3>
                            <p>Activities</p>
                        </div>
                    </div>
                </div>

                <div className="dashboard-content">
                    <div className="dashboard-header">
                        <h2>Timeline</h2>
                        <div className="filter-pills">
                            {['All', 'Quiz', 'Event', 'Run'].map(f => (
                                <button
                                    key={f}
                                    className={`pill-btn ${filter === f ? 'active' : ''}`}
                                    onClick={() => setFilter(f)}
                                >
                                    {f}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="timeline-feed">
                        {filteredActivities.map((activity, index) => (
                            <div key={activity.id} className="timeline-item">
                                {/* Time Column */}
                                <div className="time-col">
                                    <span className="date-label">{activity.date}</span>
                                    <span className="time-label">{activity.time}</span>
                                </div>

                                {/* Line & Dot */}
                                <div className="timeline-connector">
                                    <div className="connector-line"></div>
                                    <div className="connector-dot" style={{ borderColor: activity.color }}>
                                        {activity.type === 'quiz' && <Trophy size={14} color={activity.color} />}
                                        {activity.type === 'event' && <Calendar size={14} color={activity.color} />}
                                        {activity.type === 'run' && <Activity size={14} color={activity.color} />}
                                    </div>
                                </div>

                                {/* Activity Card */}
                                <div className="timeline-card">
                                    <div className="card-top-row">
                                        <div className="card-title-group">
                                            <span className="activity-tag" style={{ background: `${activity.color}15`, color: activity.color }}>
                                                {activity.type.toUpperCase()}
                                            </span>
                                            <h3>{activity.title}</h3>
                                        </div>
                                        <button className="more-dots" onClick={() => alert("Options: Details, Remove")}>
                                            <ChevronRight size={16} />
                                        </button>
                                    </div>

                                    <div className="card-main-info">
                                        <p>
                                            <span className="highlight-action">{activity.action}</span>
                                            <span className="highlight-score" style={{ color: activity.color }}>{activity.score}</span>
                                        </p>
                                        <div className="status-chip" style={{ background: activity.color, color: 'white' }}>
                                            {activity.status}
                                        </div>
                                    </div>

                                    <div className="card-footer-msg">
                                        "{activity.footerMsg}"
                                    </div>

                                    <div className="card-actions-divider"></div>

                                    <div className="card-bottom-actions">
                                        <div className="left-actions">
                                            <button
                                                className={`feed-action-btn ${likedState[activity.id] ? 'liked-active' : ''}`}
                                                onClick={() => handleLike(activity.id)}
                                            >
                                                <ThumbsUp size={16} fill={likedState[activity.id] ? "currentColor" : "none"} />
                                                <span>{likes[activity.id]}</span>
                                            </button>
                                            <button
                                                className="feed-action-btn"
                                                onClick={() => setActiveCommentId(activity.id)}
                                            >
                                                <MessageSquare size={16} />
                                                <span>{(comments[activity.id] || []).length}</span>
                                            </button>
                                        </div>
                                        <button className="share-icon-btn" onClick={() => handleShare(activity)}>
                                            <Share2 size={16} />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* --- COMMENTS MODAL --- */}
                {activeCommentId && (
                    <div className="modal-overlay" onClick={() => setActiveCommentId(null)}>
                        <div className="modal-content comments-modal" onClick={e => e.stopPropagation()}>
                            <div className="modal-header">
                                <h3>Activity Comments</h3>
                                <button className="close-btn" onClick={() => setActiveCommentId(null)}>×</button>
                            </div>
                            <div className="comments-list">
                                {(comments[activeCommentId] || []).length === 0 ? (
                                    <p className="no-comments">No updates yet.</p>
                                ) : (
                                    (comments[activeCommentId] || []).map((c, i) => (
                                        <div key={i} className="comment-item">
                                            <strong>{c.user}</strong>
                                            <p>{c.text}</p>
                                            <span>{c.time}</span>
                                        </div>
                                    ))
                                )}
                            </div>
                            <div className="comment-input-area">
                                <input
                                    type="text" placeholder="Add a note..."
                                    value={newComment}
                                    onChange={(e) => setNewComment(e.target.value)}
                                    onKeyPress={(e) => e.key === 'Enter' && handlePostComment(activeCommentId)}
                                />
                                <button onClick={() => handlePostComment(activeCommentId)}>Post</button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </Layout>
    );
}
