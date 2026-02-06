import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import Layout from '../components/Layout';
import { MoreHorizontal, Heart, MessageCircle, Share2, Bookmark, PlayCircle } from 'lucide-react';
import './Home.css';

export default function Home() {
    const location = useLocation();
    const isFeatured = location.pathname.includes('featured');

    // We treat 'Following' just like 'Featured' now visually.

    const [likedPosts, setLikedPosts] = useState({});
    const [bookmarkedPosts, setBookmarkedPosts] = useState({});
    const [showCommentsModal, setShowCommentsModal] = useState(null); // Story ID
    const [comments, setComments] = useState({
        1: [{ user: 'Team Lead', text: 'Great progress everyone!', time: '20m' }],
        2: [],
        3: [{ user: 'HR', text: 'Love the energy!', time: '2h' }]
    });
    const [newComment, setNewComment] = useState("");

    const toggleLike = (id) => {
        setLikedPosts(prev => ({ ...prev, [id]: !prev[id] }));
    };

    const toggleBookmark = (id) => {
        setBookmarkedPosts(prev => ({ ...prev, [id]: !prev[id] }));
    };

    const handleShare = (story) => {
        if (navigator.share) {
            navigator.share({ title: story.title, text: story.description, url: window.location.href }).catch(console.error);
        } else {
            alert("Sharable link copied!");
        }
    };

    const handlePostComment = (id) => {
        if (!newComment.trim()) return;
        setComments(prev => ({ ...prev, [id]: [...(prev[id] || []), { user: 'You', text: newComment, time: 'Just now' }] }));
        setNewComment("");
    };

    const stories = [
        {
            id: 1,
            type: 'hero',
            author: 'Amielyn Caponpon',
            role: 'Product Manager',
            time: '2 hours ago',
            avatar: 'AC',
            avatarColor: 'purple',
            image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1200', // Team collaboration
            tag: 'ACHIEVEMENT',
            title: 'Q1 Goals Crushed: Team Celebration!',
            description: 'We exceeded our quarterly targets by 20%. Huge thanks to the engineering and design teams for their tireless efforts.'
        },
        {
            id: 2,
            type: 'standard',
            author: 'John Doe',
            role: 'Senior Dev',
            time: '5 hours ago',
            avatar: 'JD',
            avatarColor: 'blue',
            image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=800', // Co-working / Coffee
            title: 'Brainstorming Session ☕',
            tag: 'WORK',
            description: 'Planning the next big feature.'
        },
        {
            id: 3,
            type: 'video',
            author: 'Sarah Smith',
            role: 'Design',
            time: '1 day ago',
            avatar: 'SS',
            avatarColor: 'green',
            image: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&q=80&w=800', // Gym/Workout
            title: 'Morning Gym Grind 💪',
            tag: 'FITNESS'
        },
        {
            id: 4,
            type: 'standard',
            author: 'Michael B.',
            role: 'Operations',
            time: 'Yesterday',
            avatar: 'MB',
            avatarColor: 'violet',
            image: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=800', // Modern Office
            title: 'New Office Setup',
            tag: 'LIFESTYLE',
            description: 'Loving the new standing desks!'
        }
    ];

    return (
        <Layout title={isFeatured ? "Featured" : "Following"}>
            <div className="feed-container fancy-scroll"> {/* Reusing 'feed-container' class but styled like featured */}
                <div className="stories-grid">
                    {stories.map((story) => (
                        <div
                            key={story.id}
                            className={`story-card ${story.type}-card`}
                            style={{ backgroundImage: `url(${story.image})` }}
                        >
                            <div className="story-overlay"></div>

                            {/* Header */}
                            <div className="story-header">
                                <div className={`story-avatar ${story.avatarColor}`}>{story.avatar}</div>
                                <div className="story-meta">
                                    <h4>{story.author}</h4>
                                    <span>{story.time}</span>
                                </div>
                                <button className="story-menu-btn"><MoreHorizontal size={20} /></button>
                            </div>

                            {/* Center Content */}
                            {story.type === 'video' && (
                                <div className="play-icon-wrapper">
                                    <PlayCircle size={64} fill="rgba(255,255,255,0.2)" />
                                </div>
                            )}

                            {/* Bottom Content */}
                            <div className="story-content">
                                <div className="story-tags">
                                    <span className="tag-badge">{story.tag || 'UPDATE'}</span>
                                </div>
                                <h2 className="story-title">{story.title}</h2>
                                {story.description && <p className="story-desc">{story.description}</p>}

                                {/* Action Bar */}
                                <div className="story-actions blur-bar">
                                    <button
                                        className={`action-btn ${likedPosts[story.id] ? 'liked' : ''}`}
                                        onClick={() => toggleLike(story.id)}
                                    >
                                        <Heart size={20} fill={likedPosts[story.id] ? "#ef4444" : "none"} />
                                    </button>
                                    <button className="action-btn" onClick={() => setShowCommentsModal(story.id)}>
                                        <MessageCircle size={20} />
                                        {comments[story.id]?.length > 0 && <span className="action-badge">{comments[story.id].length}</span>}
                                    </button>
                                    <button className="action-btn" onClick={() => handleShare(story)}>
                                        <Share2 size={20} />
                                    </button>
                                    <div className="spacer"></div>
                                    <button
                                        className={`action-btn ${bookmarkedPosts[story.id] ? 'bookmarked' : ''}`}
                                        onClick={() => toggleBookmark(story.id)}
                                    >
                                        <Bookmark size={20} fill={bookmarkedPosts[story.id] ? "white" : "none"} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Comments Modal */}
                {showCommentsModal && (
                    <div className="modal-overlay" onClick={() => setShowCommentsModal(null)}>
                        <div className="modal-content comments-modal" onClick={e => e.stopPropagation()}>
                            <div className="modal-header">
                                <h3>Comments</h3>
                                <button className="close-btn" onClick={() => setShowCommentsModal(null)}>×</button>
                            </div>
                            <div className="comments-list">
                                {(comments[showCommentsModal] || []).length === 0 ? (
                                    <p className="no-comments">No comments yet. Be the first!</p>
                                ) : (
                                    (comments[showCommentsModal] || []).map((c, i) => (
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
                                    type="text"
                                    placeholder="Write a comment..."
                                    value={newComment}
                                    onChange={(e) => setNewComment(e.target.value)}
                                    onKeyPress={(e) => e.key === 'Enter' && handlePostComment(showCommentsModal)}
                                />
                                <button onClick={() => handlePostComment(showCommentsModal)}>Send</button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </Layout>
    );
}
