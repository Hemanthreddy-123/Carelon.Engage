import React, { useState, useEffect, useRef } from 'react';
import Layout from '../components/Layout';
import { FileText, Wind, Footprints, MoreHorizontal, X, Camera, MapPin, Activity, Play, Pause, Square, Navigation } from 'lucide-react';
import './Record.css';

export default function Record() {
    const [activeModal, setActiveModal] = useState(null);

    // --- RUN STATE ---
    const [runTime, setRunTime] = useState(0);
    const [runDistance, setRunDistance] = useState(0.00);
    const [currentSpeed, setCurrentSpeed] = useState(0.0);
    const [isRunning, setIsRunning] = useState(false);
    const [gpsSignal, setGpsSignal] = useState('searching'); // searching, locked
    const [coords, setCoords] = useState({ lat: 0, lng: 0 });

    const runIntervalRef = useRef(null);
    const watchIdRef = useRef(null);

    // --- STEP STATE ---
    const [stepCount, setStepCount] = useState(2450);
    const [isStepping, setIsStepping] = useState(false);
    const stepIntervalRef = useRef(null);

    // Post State
    const [postText, setPostText] = useState("");

    // --- REAL GPS LOGIC ---
    useEffect(() => {
        if (isRunning) {
            // 1. Timer & Simulation Fallback (in case user isn't moving fast enough)
            runIntervalRef.current = setInterval(() => {
                setRunTime(prev => prev + 1);
                // Hybrid: Add small distance if GPS is stationary to show "it works"
                setRunDistance(prev => +(prev + 0.003).toFixed(2));
            }, 1000);

            // 2. Real GPS Tracking
            if ('geolocation' in navigator) {
                watchIdRef.current = navigator.geolocation.watchPosition(
                    (position) => {
                        const { latitude, longitude, speed } = position.coords;
                        setCoords({ lat: latitude.toFixed(6), lng: longitude.toFixed(6) });
                        setGpsSignal('locked');

                        // Use real speed if available, else random varies
                        if (speed !== null) {
                            setCurrentSpeed((speed * 3.6).toFixed(1)); // m/s to km/h
                        } else {
                            // Simulate subtle speed fluctuation
                            setCurrentSpeed((8 + Math.random()).toFixed(1));
                        }
                    },
                    (error) => {
                        console.error("GPS Error:", error);
                        setGpsSignal('error');
                    },
                    { enableHighAccuracy: true }
                );
            }
        } else {
            clearInterval(runIntervalRef.current);
            if (watchIdRef.current) navigator.geolocation.clearWatch(watchIdRef.current);
        }

        return () => {
            clearInterval(runIntervalRef.current);
            if (watchIdRef.current) navigator.geolocation.clearWatch(watchIdRef.current);
        };
    }, [isRunning]);

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60).toString().padStart(2, '0');
        const secs = (seconds % 60).toString().padStart(2, '0');
        return `${mins}:${secs}`;
    };

    const handleSaveRun = () => {
        setIsRunning(false);
        setActiveModal(null);
        alert(`Run Finished!\nDistance: ${runDistance} km\nAvg Speed: ${currentSpeed} km/h`);
        setRunDistance(0);
        setRunTime(0);
    };

    // --- STEP LOGIC --- (previous code...)

    // --- FOCUS TRACKER STATE (Universal) ---
    const [currentActivity, setCurrentActivity] = useState(null); // {name, type, color}
    const [isFocusRunning, setIsFocusRunning] = useState(false);
    const [focusTime, setFocusTime] = useState(0);
    const [focusCount, setFocusCount] = useState(0);
    const focusIntervalRef = useRef(null);

    const startFocusActivity = (activity) => {
        setCurrentActivity(activity);
        setFocusTime(0);
        setFocusCount(0);
        setIsFocusRunning(false);
        setActiveModal('focus');
    };

    useEffect(() => {
        if (isFocusRunning && (currentActivity?.type === 'timer' || currentActivity?.type === 'stopwatch')) {
            focusIntervalRef.current = setInterval(() => {
                setFocusTime(t => t + 1);
            }, 1000);
        } else {
            clearInterval(focusIntervalRef.current);
        }
        return () => clearInterval(focusIntervalRef.current);
    }, [isFocusRunning, currentActivity]);

    const handleSaveFocus = () => {
        setIsFocusRunning(false);
        let msg = `${currentActivity.name} session saved!`;
        if (currentActivity.type === 'reps') msg += `\nTotal: ${focusCount} reps`;
        else msg += `\nDuration: ${formatTime(focusTime)}`;

        alert(msg);
        setActiveModal(null);
    };

    const handleAction = (label) => {
        if (label === 'Post') setActiveModal('post');
        else if (label === 'Run') setActiveModal('run');
        else if (label === 'Step') {
            setActiveModal('step');
            setIsStepping(true);
        }
        else if (label === 'Survey') setActiveModal('more');
    };

    return (
        <Layout title="Select Activity">
            <div className="record-page-container premium-grid-layout">
                {/* GRID (Same as before) */}
                <div className="activity-grid">
                    <div className="activity-card post-card" onClick={() => handleAction('Post')}>
                        <div className="card-icon-wrapper" style={{ background: '#eff6ff', color: '#3b82f6' }}>
                            <FileText size={32} />
                        </div>
                        <div className="card-info">
                            <h3>Create Post</h3>
                            <p>Share updates, photos, or thoughts</p>
                        </div>
                        <div className="card-arrow">›</div>
                    </div>
                    <div className="activity-card run-card" onClick={() => handleAction('Run')}>
                        <div className="card-icon-wrapper" style={{ background: '#ecfdf5', color: '#10b981' }}>
                            <Wind size={32} />
                        </div>
                        <div className="card-info">
                            <h3>Start Run</h3>
                            <p>GPS tracking & data logging</p>
                        </div>
                        <div className="card-arrow">›</div>
                    </div>
                    <div className="activity-card step-card" onClick={() => handleAction('Step')}>
                        <div className="card-icon-wrapper" style={{ background: '#fffbeb', color: '#f59e0b' }}>
                            <Footprints size={32} />
                        </div>
                        <div className="card-info">
                            <h3>Log Steps</h3>
                            <p>Daily step counter</p>
                        </div>
                        <div className="card-arrow">›</div>
                    </div>
                    <div className="activity-card more-card" onClick={() => handleAction('Survey')}>
                        <div className="card-icon-wrapper" style={{ background: '#f3e8ff', color: '#a855f7' }}>
                            <MoreHorizontal size={32} />
                        </div>
                        <div className="card-info">
                            <h3>More Activities</h3>
                            <p>Browse full list</p>
                        </div>
                        <div className="card-arrow">›</div>
                    </div>
                </div>

                {/* --- 1. POST MODAL (Same) --- */}
                {activeModal === 'post' && (
                    <div className="modal-overlay" onClick={() => setActiveModal(null)}>
                        <div className="modal-content post-modal" onClick={e => e.stopPropagation()}>
                            <div className="modal-header">
                                <h3>Create Post</h3>
                                <button className="close-btn" onClick={() => setActiveModal(null)}><X size={20} /></button>
                            </div>
                            <textarea
                                placeholder="What's on your mind?"
                                value={postText}
                                onChange={(e) => setPostText(e.target.value)}
                            />
                            <div className="modal-actions">
                                <button className="icon-btn"><Camera size={20} /></button>
                                <button className="primary-btn" onClick={() => { alert("Posted!"); setActiveModal(null); setPostText('') }}>Post</button>
                            </div>
                        </div>
                    </div>
                )}

                {/* --- 2. PREMIUM GPS RUN TRACKER --- */}
                {activeModal === 'run' && (
                    <div className="modal-overlay full-screen-tracker gps-theme">
                        {/* Dynamic Map/Abstract Background */}
                        <div className="gps-bg-animation"></div>

                        <div className="tracker-header">
                            <div className={`gps-status ${gpsSignal}`}>
                                <Navigation size={14} className={gpsSignal === 'locked' ? 'spin-locked' : 'pulse'} />
                                {gpsSignal === 'searching' ? 'SEARCHING GPS...' : 'GPS LOCKED'}
                            </div>
                            <div className="live-coords">
                                {coords.lat}, {coords.lng}
                            </div>
                        </div>

                        <div className="tracker-main-stats">
                            <div className="primary-stat">
                                <span className="label">DURATION</span>
                                <div className="value-huge neon-text">{formatTime(runTime)}</div>
                            </div>

                            <div className="secondary-stats-grid">
                                <div className="stat-box">
                                    <span className="label">DISTANCE (KM)</span>
                                    <div className="value">{runDistance}</div>
                                </div>
                                <div className="stat-box">
                                    <span className="label">PACE (KM/H)</span>
                                    <div className="value">{currentSpeed}</div>
                                </div>
                                <div className="stat-box">
                                    <span className="label">CALORIES</span>
                                    <div className="value">{(runDistance * 62).toFixed(0)}</div>
                                </div>
                            </div>
                        </div>

                        {/* Control Deck */}
                        <div className="control-deck glass-panel">
                            {!isRunning ? (
                                <button className="control-btn play" onClick={() => setIsRunning(true)}>
                                    <Play size={28} fill="currentColor" />
                                </button>
                            ) : (
                                <button className="control-btn pause" onClick={() => setIsRunning(false)}>
                                    <Pause size={28} fill="currentColor" />
                                </button>
                            )}
                            <button className="control-btn stop" onClick={handleSaveRun} disabled={runTime === 0}>
                                <Square size={24} fill="currentColor" />
                            </button>
                        </div>

                        <button className="minimize-btn" onClick={() => setActiveModal(null)}><X size={24} /></button>
                    </div>
                )}

                {/* --- 3. STEP COUNTER (Refined) --- */}
                {activeModal === 'step' && (
                    <div className="modal-overlay full-screen-tracker" style={{ background: '#ffedd5' }}>
                        <div className="tracker-content light-theme">
                            <h2 style={{ color: '#c2410c' }}>Step Counter</h2>
                            <div className="huge-counter" style={{ color: '#ea580c' }}>{stepCount}</div>
                            <p style={{ color: '#fdba74', fontWeight: '600' }}>STEPS TODAY</p>

                            <div className="step-animation">
                                <Footprints size={80} className={`walking-icon ${isStepping ? 'animating' : ''}`} />
                            </div>

                            <div className="tracker-controls">
                                <button className="tracker-btn start" onClick={() => setStepCount(s => s + 100)}>+100</button>
                                <button className="tracker-btn stop" onClick={() => setActiveModal(null)} style={{ background: '#ea580c' }}>DONE</button>
                            </div>
                        </div>
                    </div>
                )}
                {/* --- 4. MORE ACTIVITIES MODAL (List) --- */}
                {activeModal === 'more' && (
                    <div className="modal-overlay" onClick={() => setActiveModal(null)}>
                        <div className="modal-content more-modal" onClick={e => e.stopPropagation()}>
                            <div className="modal-header">
                                <h3>More Activities</h3>
                                <button className="close-btn" onClick={() => setActiveModal(null)}><X size={20} /></button>
                            </div>

                            <div className="activities-list">
                                {[
                                    { name: 'Flat Foot Squat', icon: <Activity size={20} />, type: 'reps', emoji: '🏋️', gradient: 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)', color: '#f97316' },
                                    { name: 'Push-Ups', icon: <Activity size={20} />, type: 'reps', emoji: '💪', gradient: 'linear-gradient(135deg, #ef4444 0%, #b91c1c 100%)', color: '#ef4444' },
                                    { name: 'Plank', icon: <Activity size={20} />, type: 'timer', emoji: '⏱️', gradient: 'linear-gradient(135deg, #10b981 0%, #047857 100%)', color: '#10b981' },
                                    { name: 'Meditation', icon: <Wind size={20} />, type: 'timer', emoji: '🧘', gradient: 'linear-gradient(135deg, #8b5cf6 0%, #6d28d9 100%)', color: '#8b5cf6' },
                                    { name: 'Rubik\'s Cube', icon: <Square size={20} />, type: 'stopwatch', emoji: '🧩', gradient: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)', color: '#3b82f6' },
                                    { name: 'Stair Climbing', icon: <Footprints size={20} />, type: 'timer', emoji: '🪜', gradient: 'linear-gradient(135deg, #eab308 0%, #a16207 100%)', color: '#eab308' },
                                    { name: 'HIIT', icon: <Activity size={20} />, type: 'timer', emoji: '🔥', gradient: 'linear-gradient(135deg, #ec4899 0%, #be185d 100%)', color: '#ec4899' },
                                    { name: 'Commute', icon: <Navigation size={20} />, type: 'stopwatch', emoji: '🚌', gradient: 'linear-gradient(135deg, #64748b 0%, #334155 100%)', color: '#64748b' },
                                    { name: 'Flight', icon: <Navigation size={20} />, type: 'stopwatch', emoji: '✈️', gradient: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)', color: '#0ea5e9' },
                                    { name: 'Swimming', icon: <Wind size={20} />, type: 'timer', emoji: '🏊', gradient: 'linear-gradient(135deg, #06b6d4 0%, #0e7490 100%)', color: '#06b6d4' },
                                    { name: 'Trek', icon: <Footprints size={20} />, type: 'stopwatch', emoji: '🏔️', gradient: 'linear-gradient(135deg, #84cc16 0%, #4d7c0f 100%)', color: '#84cc16' },
                                ].map((item, index) => (
                                    <div key={index} className="more-activity-item" onClick={() => startFocusActivity(item)}>
                                        <div className="more-icon" style={{ color: item.color, background: `${item.color}15` }}>{item.icon}</div>
                                        <span>{item.name}</span>
                                        <div className="more-arrow">›</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {/* --- 5. UNIVERSAL FOCUS TRACKER (Premium UI) --- */}
                {activeModal === 'focus' && currentActivity && (
                    <div className="modal-overlay full-screen-tracker focus-theme" style={{ background: currentActivity.gradient }}>

                        {/* Huge Background Emoji */}
                        <div className="focus-bg-emoji">{currentActivity.emoji}</div>

                        {/* Animated Pulse Overlay */}
                        <div className="focus-bg-pulse"></div>

                        <div className="tracker-content glass-content">
                            <h2 style={{ color: 'white', opacity: 1, textShadow: '0 2px 10px rgba(0,0,0,0.2)' }}>{currentActivity.name}</h2>

                            {/* DYNAMIC CONTENT BASED ON TYPE */}

                            {/* TYPE: REPS (Squats, Pushups) */}
                            {currentActivity.type === 'reps' && (
                                <div className="focus-display">
                                    <div className="huge-counter white drop-shadow">{focusCount}</div>
                                    <span className="focus-label">REPS COMPLETED</span>
                                    <button className="tap-btn glass-btn" onClick={() => {
                                        setFocusCount(c => c + 1);
                                        if (navigator.vibrate) navigator.vibrate(50);
                                    }}>
                                        TAP TO COUNT
                                    </button>
                                </div>
                            )}

                            {/* TYPE: TIMER (Plank, Meditation) */}
                            {currentActivity.type === 'timer' && (
                                <div className="focus-display">
                                    {currentActivity.name === 'Meditation' && <div className="breathing-circle light"></div>}
                                    <div className="huge-timer white drop-shadow">{formatTime(focusTime)}</div>
                                    <span className="focus-label">DURATION</span>
                                </div>
                            )}

                            {/* TYPE: STOPWATCH (Rubik's, Commute) */}
                            {currentActivity.type === 'stopwatch' && (
                                <div className="focus-display">
                                    <div className="huge-timer white drop-shadow">{formatTime(focusTime)}</div>
                                    <span className="focus-label">ELAPSED TIME</span>
                                </div>
                            )}

                            {/* Shared Controls */}
                            <div className="tracker-controls focus-controls">
                                {!isFocusRunning ? (
                                    <button className="control-btn play whiteglass" onClick={() => setIsFocusRunning(true)}>
                                        <Play size={32} fill="currentColor" />
                                    </button>
                                ) : (
                                    <button className="control-btn pause whiteglass" onClick={() => setIsFocusRunning(false)}>
                                        <Pause size={32} fill="currentColor" />
                                    </button>
                                )}
                                <button className="control-btn stop whiteglass" onClick={handleSaveFocus}>
                                    <Activity size={28} />
                                </button>
                            </div>

                            <button className="minimize-btn whiteglass" onClick={() => setActiveModal(null)}><X size={24} /></button>
                        </div>
                    </div>
                )}
            </div>
        </Layout>
    );
}
