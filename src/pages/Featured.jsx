import React, { useState } from 'react';
import Layout from '../components/Layout';
import { MoreHorizontal, Heart, MessageCircle, Share2, Bookmark, PlayCircle } from 'lucide-react';
import './Featured.css';

export default function Featured() {
    const [likedPosts, setLikedPosts] = useState({});
    const [bookmarkedPosts, setBookmarkedPosts] = useState({});
    const [showCommentsModal, setShowCommentsModal] = useState(null); // Story ID
    const [comments, setComments] = useState({
        1: [{ user: 'Sarah M.', text: 'This is exactly what we needed!', time: '10m' }],
        2: [],
        3: [{ user: 'DevTeam', text: 'Can\'t wait for the beta!', time: '1h' }]
    });
    const [newComment, setNewComment] = useState("");

    const toggleLike = (id) => {
        setLikedPosts(prev => ({ ...prev, [id]: !prev[id] }));
    };

    const toggleBookmark = (id) => {
        setBookmarkedPosts(prev => ({ ...prev, [id]: !prev[id] }));
        // Optional: Show toast
    };

    const handleShare = (story) => {
        if (navigator.share) {
            navigator.share({
                title: story.title,
                text: story.description,
                url: window.location.href,
            }).catch(console.error);
        } else {
            alert(`Shared "${story.title}" to clipboard!`);
        }
    };

    const handlePostComment = (id) => {
        if (!newComment.trim()) return;
        const commentObj = {
            user: 'You',
            text: newComment,
            time: 'Just now'
        };
        setComments(prev => ({
            ...prev,
            [id]: [...(prev[id] || []), commentObj]
        }));
        setNewComment("");
    };

    const stories = [
        {
            id: 1,
            type: 'hero',
            author: 'Carelon Global Solutions PH',
            role: 'CareConvo Podcast',
            time: 'Just now',
            avatar: 'CP',
            avatarColor: 'purple',
            image: 'https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&q=80&w=1200',
            tag: 'WORKFORCE OF THE FUTURE',
            title: 'Embracing Hybrid Work: The New Normal',
            description: 'Explore how we are redefining productivity and collaboration in a post-pandemic world with our new flexible policies.'
        },
        {
            id: 2,
            type: 'standard',
            author: 'Leadership Team',
            role: 'Monthly Update',
            time: '2 hours ago',
            avatar: 'LT',
            avatarColor: 'violet',
            image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800',
            title: 'Q1 Achievements & Milestones',
            tag: 'LEADERSHIP'
        },
        {
            id: 3,
            type: 'standard',
            author: 'Tech Innovators',
            role: 'Engineering',
            time: '5 hours ago',
            avatar: 'TI',
            avatarColor: 'blue',
            image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=800',
            title: 'AI in Healthcare: What\'s Next?',
            tag: 'INNOVATION',
            overlay: true // Special overlay style
        },
        {
            id: 4,
            type: 'video',
            author: 'Wellness Center',
            role: 'Health Tips',
            time: '1 day ago',
            avatar: 'WC',
            avatarColor: 'green',
            image: 'https://images.unsplash.com/photo-1544367563-12123d896889?auto=format&fit=crop&q=80&w=800',
            title: '5 Minute Desk Yoga',
            tag: 'WELLNESS'
        }
    ];

    return (
        <Layout title="Featured">
            <div className="featured-container fancy-scroll">
                <div className="stories-grid">
                    {stories.map((story) => (
                        <div
                            key={story.id}
                            className={`story-card ${story.type}-card`}
                            style={{ backgroundImage: `url(${story.image})` }}
                        >
                            <div className="story-overlay"></div>

                            {/* Header (Avatar & Name) */}
                            <div className="story-header">
                                <div className={`story-avatar ${story.avatarColor}`}>{story.avatar}</div>
                                <div className="story-meta">
                                    <h4>{story.author}</h4>
                                    <span>{story.time}</span>
                                </div>
                                <button className="story-menu-btn" onClick={() => alert("Menu options: Hide, Report")}><MoreHorizontal size={20} /></button>
                            </div>

                            {/* Center Content (For Video/Hero) */}
                            {story.type === 'video' && (
                                <div className="play-icon-wrapper" onClick={() => alert("Playing Full Video...")}>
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
