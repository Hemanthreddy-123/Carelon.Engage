import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Moon, Sun, Loader2, RefreshCw, Fingerprint, Shield, Chrome, CheckCircle } from 'lucide-react';
import { countries, getSavedCountry, saveCountryPreference } from '../utils/countries';
import { validatePhoneNumber, checkRateLimit, recordLoginAttempt, resetLoginAttempts, getDeviceInfo } from '../utils/validation';
import { isPasskeySupported, registerPasskey, authenticateWithPasskey, hasPasskey } from '../utils/passkey';
import { ADMIN_CONFIG, DEMO_MODE } from '../utils/adminConfig';
import { useToast } from '../components/Toast';
import './Login.css';

export default function Login() {
    const navigate = useNavigate();
    const { showToast, ToastContainer } = useToast();
    const mobileInputRef = useRef(null);
    const googleButtonRef = useRef(null);

    // State management
    const [darkMode, setDarkMode] = useState(() => {
        return localStorage.getItem('darkMode') === 'true';
    });
    const [isOpen, setIsOpen] = useState(false);
    const [selectedCountry, setSelectedCountry] = useState(getSavedCountry());
    const [search, setSearch] = useState("");
    const [mobile, setMobile] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    // OTP state
    const [otpSent, setOtpSent] = useState(false);
    const [otp, setOtp] = useState(["", "", "", "", "", ""]);
    const [otpTimer, setOtpTimer] = useState(0);
    const [canResend, setCanResend] = useState(false);
    const otpRefs = useRef([]);

    // Passkey state
    const [showPasskeySetup, setShowPasskeySetup] = useState(false);
    const [passkeySupported, setPasskeySupported] = useState(false);
    const [hasRegisteredPasskey, setHasRegisteredPasskey] = useState(false);
    const [userName, setUserName] = useState("");

    // Google Auth state
    const [googleAuthReady, setGoogleAuthReady] = useState(false);

    // Initialize Google Auth - DISABLED (prevents initGoogleAuth error)
    useEffect(() => {
        // Google OAuth temporarily disabled to prevent errors
        // To enable: Uncomment code below after adding real Client ID

        /* DISABLED
        initGoogleAuth()
            .then(() => {
                setGoogleAuthReady(true);
                // Render Google button if ref is available
                if (googleButtonRef.current) {
                    renderGoogleButton('google-signin-button', {
                        theme: darkMode ? 'filled_black' : 'outline',
                        size: 'large',
                        width: 280,
                    });
                }
            })
            .catch(err => {
                console.error('Google Auth init failed:', err);
            });
        */


        /* DISABLED - Google Auth listener
        // Listen for Google auth success
        const handleGoogleAuth = async (event) => {
            setLoading(true);
            const result = await verifyGoogleToken(event.detail.credential);

            if (result.success) {
                saveGoogleUser(result.user);
                showToast(`Welcome ${result.user.name}!`, 'success');
                setTimeout(() => {
                    navigate('/home');
                }, 1000);
            } else {
                setLoading(false);
                showToast('Google sign-in failed. Please try again.', 'error');
            }
        };

        window.addEventListener('googleAuthSuccess', handleGoogleAuth);
        return () => window.removeEventListener('googleAuthSuccess', handleGoogleAuth);
        */
    }, [darkMode, navigate, showToast]);

    // Check passkey support
    useEffect(() => {
        setPasskeySupported(isPasskeySupported());
        setHasRegisteredPasskey(hasPasskey());
    }, []);

    // Apply dark mode
    useEffect(() => {
        if (darkMode) {
            document.documentElement.classList.add('dark-mode');
        } else {
            document.documentElement.classList.remove('dark-mode');
        }
        localStorage.setItem('darkMode', darkMode);
    }, [darkMode]);

    // OTP timer
    useEffect(() => {
        if (otpTimer > 0) {
            const timer = setTimeout(() => setOtpTimer(otpTimer - 1), 1000);
            return () => clearTimeout(timer);
        } else if (otpTimer === 0 && otpSent) {
            setCanResend(true);
        }
    }, [otpTimer, otpSent]);

    // Autofocus on mobile input
    useEffect(() => {
        if (!otpSent && !showPasskeySetup && mobileInputRef.current) {
            mobileInputRef.current.focus();
        }
    }, [otpSent, showPasskeySetup]);

    const filteredCountries = countries.filter(c =>
        c.name.toLowerCase().includes(search.toLowerCase()) ||
        c.dial.includes(search)
    );

    const handleCountrySelect = (country) => {
        setSelectedCountry(country);
        setIsOpen(false);
        setSearch("");
        saveCountryPreference(country.code);
        showToast(`Country changed to ${country.name}`, 'info', 2000);
    };

    const handleMobileChange = (e) => {
        const value = e.target.value.replace(/\D/g, '');
        setMobile(value);
        setError("");
    };

    const handleSendOTP = async (e) => {
        e.preventDefault();

        // Check rate limiting
        const rateLimit = checkRateLimit();
        if (!rateLimit.allowed) {
            showToast(`Too many attempts. Please try again in ${rateLimit.remainingTime} minutes`, 'error', 5000);
            return;
        }

        // Validate phone number
        const validation = validatePhoneNumber(mobile, selectedCountry.dial);
        if (!validation.valid) {
            setError(validation.message);
            showToast(validation.message, 'error');
            return;
        }

        setLoading(true);
        setError("");

        // Get device info for security logging
        const deviceInfo = getDeviceInfo();
        console.log('Login attempt from:', deviceInfo);

        // Simulate OTP sending
        setTimeout(() => {
            setLoading(false);
            setOtpSent(true);
            setOtpTimer(60);
            setCanResend(false);
            recordLoginAttempt();
            // Toast removed as per user request - message is shown statically in subtitle

            setTimeout(() => {
                if (otpRefs.current[0]) {
                    otpRefs.current[0].focus();
                }
            }, 100);
        }, 1500);
    };

    const handleOtpChange = (index, value) => {
        if (!/^\d*$/.test(value)) return;

        const newOtp = [...otp];
        newOtp[index] = value.slice(-1);
        setOtp(newOtp);

        if (value && index < 5) {
            otpRefs.current[index + 1]?.focus();
        }

        if (index === 5 && value && newOtp.every(digit => digit)) {
            handleVerifyOTP(newOtp.join(''));
        }
    };

    const handleOtpKeyDown = (index, e) => {
        if (e.key === 'Backspace' && !otp[index] && index > 0) {
            otpRefs.current[index - 1]?.focus();
        }
        if (e.key === 'Enter' && otp.every(digit => digit)) {
            handleVerifyOTP(otp.join(''));
        }
    };

    const handleVerifyOTP = async (otpValue) => {
        setLoading(true);

        setTimeout(() => {
            if (otpValue.length === 6) {
                resetLoginAttempts();

                // Check if user should set up passkey
                if (passkeySupported && !hasRegisteredPasskey) {
                    setLoading(false);
                    setShowPasskeySetup(true);
                    showToast('✅ OTP verified! Set up passkey for secure login', 'success');
                } else if (hasRegisteredPasskey) {
                    // User has passkey, complete login
                    completeLogin();
                } else {
                    // No passkey support, complete login
                    completeLogin();
                }
            } else {
                setLoading(false);
                showToast('Invalid OTP. Please try again.', 'error');
                setOtp(["", "", "", "", "", ""]);
                otpRefs.current[0]?.focus();
            }
        }, 1500);
    };

    const handleSetupPasskey = async () => {
        if (!userName.trim()) {
            showToast('Please enter your name', 'error');
            return;
        }

        setLoading(true);
        try {
            const userId = `user_${Date.now()}`;
            const phoneNumber = `${selectedCountry.dial}${mobile}`;

            await registerPasskey(userId, userName, phoneNumber);

            setHasRegisteredPasskey(true);
            showToast('🎉 Passkey registered successfully!', 'success');

            setTimeout(() => {
                completeLogin();
            }, 1000);

        } catch (error) {
            setLoading(false);
            showToast(error.message || 'Failed to register passkey', 'error');
        }
    };

    const handleSkipPasskey = () => {
        completeLogin();
    };

    const handlePasskeyLogin = async () => {
        setLoading(true);
        try {
            await authenticateWithPasskey();
            showToast('✅ Passkey authentication successful!', 'success');
            setTimeout(() => {
                completeLogin();
            }, 1000);
        } catch (error) {
            setLoading(false);
            showToast(error.message || 'Passkey authentication failed', 'error');
        }
    };

    const completeLogin = () => {
        const session = {
            phone: `${selectedCountry.dial}${mobile}`,
            country: selectedCountry.name,
            loginTime: new Date().toISOString(),
            deviceInfo: getDeviceInfo(),
            hasPasskey: hasRegisteredPasskey,
            authMethod: 'phone+otp' + (hasRegisteredPasskey ? '+passkey' : '')
        };
        localStorage.setItem('userSession', JSON.stringify(session));

        showToast('🎉 Login successful! Redirecting...', 'success');
        setTimeout(() => {
            navigate('/home');
        }, 1000);
    };

    const handleResendOTP = () => {
        if (!canResend) return;

        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            setOtpTimer(60);
            setCanResend(false);
            setOtp(["", "", "", "", "", ""]);
            showToast('OTP resent successfully', 'success');
            otpRefs.current[0]?.focus();
        }, 1000);
    };

    const handleBack = () => {
        setOtpSent(false);
        setShowPasskeySetup(false);
        setOtp(["", "", "", "", "", ""]);
        setOtpTimer(0);
        setCanResend(false);
        setError("");
        setUserName("");
    };

    const isFormValid = mobile.length >= 7;
    const isOtpValid = otp.every(digit => digit);

    return (
        <div className="login-page">
            <ToastContainer />

            <button
                className="dark-mode-toggle"
                onClick={() => setDarkMode(!darkMode)}
                aria-label="Toggle dark mode"
            >
                {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            <div className="login-split-layout fade-in">
                {/* LEFT SIDE: HERO SECTION */}
                <div className="login-hero">
                    <div className="hero-content">
                        <div className="hero-logo">
                            <svg width="60" height="60" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M50 0 L100 50 L50 100 L0 50 Z" fill="white" fillOpacity="0.2" />
                                <circle cx="50" cy="50" r="25" fill="white" />
                            </svg>
                            <h1>Carelon.Engage</h1>
                        </div>
                        <div className="hero-text-slider">
                            <h2>Experience the <span className="highlight">Future of Work</span></h2>
                            <p>Connect, Collaborate, and Thrive with our premium employee engagement platform.</p>
                        </div>
                        <div className="hero-features">
                            <div className="feature-pill">🚀 Fast & Secure</div>
                            <div className="feature-pill">🌍 Global Access</div>
                            <div className="feature-pill">💎 Premium Experience</div>
                        </div>
                        <div className="hero-footer">
                            <p>© 2026 Carelon.Engage</p>
                        </div>
                    </div>
                    {/* Animated Circles BG */}
                    <div className="hero-bg-shapes">
                        <div className="shape shape-1"></div>
                        <div className="shape shape-2"></div>
                        <div className="shape shape-3"></div>
                    </div>
                </div>

                {/* RIGHT SIDE: LOGIN FORM */}
                <div className="login-form-container">
                    <div className="card login-card">
                        <div className="logo-container-mobile">
                            <svg width="50" height="50" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <g transform="translate(35, 35)"><path d="M 13 -25 L 0 -18 A 18 18 0 0 0 -18 0 L -25 13 L -32 0 A 32 32 0 0 1 0 -32 Z" fill="#4C1D95" /></g>
                                <g transform="translate(65, 35) rotate(90)"><path d="M 13 -25 L 0 -18 A 18 18 0 0 0 -18 0 L -25 13 L -32 0 A 32 32 0 0 1 0 -32 Z" fill="#38BDF8" /></g>
                            </svg>
                        </div>

                        <h2 className="welcome-text">
                            {showPasskeySetup ? 'Secure Account' :
                                otpSent ? 'Verify It\'s You' :
                                    'Welcome Back'}
                        </h2>
                        <p className="subtitle">
                            {showPasskeySetup ? 'Set up your passkey' :
                                otpSent ? `Enter code sent to ${selectedCountry.dial} ${mobile}` :
                                    'Please login to your account'}
                        </p>

                        {!otpSent && !showPasskeySetup ? (
                            <>
                                {/* Quick Passkey Login */}
                                {hasRegisteredPasskey && (
                                    <button
                                        className="passkey-quick-login"
                                        onClick={handlePasskeyLogin}
                                        disabled={loading}
                                    >
                                        <Fingerprint size={24} />
                                        <div>
                                            <div className="passkey-title">Sign in with Passkey</div>
                                            <div className="passkey-subtitle">Use biometric or device security</div>
                                        </div>
                                    </button>
                                )}

                                {/* Google Sign-In */}
                                {
                                    googleAuthReady && (
                                        <div className="google-signin-container">
                                            <div id="google-signin-button" ref={googleButtonRef}></div>
                                        </div>
                                    )
                                }

                                {
                                    (hasRegisteredPasskey || googleAuthReady) && (
                                        <div className="divider">
                                            <span>OR LOGIN WITH PHONE</span>
                                        </div>
                                    )
                                }

                                {/* Phone Number Form */}
                                <form onSubmit={handleSendOTP}>
                                    <div className="input-row">
                                        <div className="input-group country-wrapper">
                                            <div
                                                className={`country-trigger ${isOpen ? 'active' : ''}`}
                                                onClick={() => setIsOpen(!isOpen)}
                                                role="button"
                                                aria-label="Select country code"
                                                tabIndex={0}
                                                onKeyDown={(e) => e.key === 'Enter' && setIsOpen(!isOpen)}
                                            >
                                                <span className={`fi fi-${selectedCountry.code}`}></span>
                                                <span className="dial-code">{selectedCountry.dial}</span>
                                                <span className="arrow-down"></span>
                                            </div>
                                            <label className="floating-label">Code</label>

                                            {isOpen && (
                                                <div className="dropdown-menu">
                                                    <div className="search-box">
                                                        <Search size={14} />
                                                        <input
                                                            type="text"
                                                            placeholder="Search country..."
                                                            value={search}
                                                            onChange={(e) => setSearch(e.target.value)}
                                                            autoFocus
                                                            onClick={(e) => e.stopPropagation()}
                                                            aria-label="Search countries"
                                                        />
                                                    </div>
                                                    <ul className="country-list">
                                                        {filteredCountries.map(c => (
                                                            <li
                                                                key={c.code}
                                                                onClick={() => handleCountrySelect(c)}
                                                                role="option"
                                                                aria-selected={c.code === selectedCountry.code}
                                                            >
                                                                <span className={`fi fi-${c.code}`}></span>
                                                                <span className="c-name">{c.name}</span>
                                                                <span className="c-dial">{c.dial}</span>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            )}
                                        </div>

                                        <div className="input-group mobile-wrapper">
                                            <input
                                                ref={mobileInputRef}
                                                type="tel"
                                                value={mobile}
                                                onChange={handleMobileChange}
                                                required
                                                placeholder=" "
                                                inputMode="numeric"
                                                aria-label="Mobile number"
                                                aria-invalid={!!error}
                                                aria-describedby={error ? "mobile-error" : undefined}
                                            />
                                            <label>Mobile Number</label>
                                            <div className="focus-line"></div>
                                        </div>
                                    </div>

                                    {error && <div id="mobile-error" className="error-message">{error}</div>}

                                    <button
                                        type="submit"
                                        className="btn-primary"
                                        disabled={loading || !isFormValid}
                                        aria-label="Send OTP"
                                    >
                                        {loading ? (
                                            <>
                                                <Loader2 className="spinner" size={20} />
                                                SENDING...
                                            </>
                                        ) : 'Get OTP Code'}
                                    </button>
                                </form>
                            </>
                        ) : showPasskeySetup ? (
                            /* Passkey Setup Screen */
                            <div className="passkey-setup">
                                <div className="passkey-icon-large">
                                    <Fingerprint size={64} />
                                </div>

                                <div className="passkey-benefits">
                                    <div className="benefit-item">
                                        <Shield size={20} />
                                        <span>More secure than passwords</span>
                                    </div>
                                    <div className="benefit-item">
                                        <Fingerprint size={20} />
                                        <span>Use biometric or device PIN</span>
                                    </div>
                                    <div className="benefit-item">
                                        <Chrome size={20} />
                                        <span>Works across devices</span>
                                    </div>
                                </div>

                                <div className="input-group name-input">
                                    <input
                                        type="text"
                                        value={userName}
                                        onChange={(e) => setUserName(e.target.value)}
                                        placeholder=" "
                                        autoFocus
                                    />
                                    <label>Your Name</label>
                                    <div className="focus-line"></div>
                                </div>

                                <button
                                    className="btn-primary"
                                    onClick={handleSetupPasskey}
                                    disabled={loading || !userName.trim()}
                                >
                                    {loading ? (
                                        <>
                                            <Loader2 className="spinner" size={20} />
                                            SETTING UP...
                                        </>
                                    ) : (
                                        <>
                                            <Fingerprint size={20} />
                                            Enable Passkey
                                        </>
                                    )}
                                </button>

                                <button className="skip-btn" onClick={handleSkipPasskey}>
                                    Skip for now
                                </button>
                            </div>
                        ) : (
                            /* OTP Verification Form */
                            <div className="otp-section">
                                {/* Persistent Success Banner */}
                                <div className="otp-sent-banner">
                                    <div className="banner-icon">
                                        <CheckCircle size={20} color="#10b981" />
                                    </div>
                                    <div className="banner-text">
                                        <span className="banner-title">OTP Sent Successfully</span>
                                        <span className="banner-subtitle">Sent to {selectedCountry.dial} {mobile}</span>
                                    </div>
                                </div>

                                <div className="otp-inputs">
                                    {otp.map((digit, index) => (
                                        <input
                                            key={index}
                                            ref={el => otpRefs.current[index] = el}
                                            type="text"
                                            inputMode="numeric"
                                            maxLength={1}
                                            value={digit}
                                            onChange={(e) => handleOtpChange(index, e.target.value)}
                                            onKeyDown={(e) => handleOtpKeyDown(index, e)}
                                            className="otp-input"
                                            aria-label={`OTP digit ${index + 1}`}
                                        />
                                    ))}
                                </div>

                                <div className="otp-timer">
                                    {otpTimer > 0 ? (
                                        <span>Resend in {otpTimer}s</span>
                                    ) : (
                                        <button
                                            className="resend-btn"
                                            onClick={handleResendOTP}
                                            disabled={loading}
                                        >
                                            <RefreshCw size={16} />
                                            Resend
                                        </button>
                                    )}
                                </div>

                                <button
                                    className="btn-primary"
                                    onClick={() => handleVerifyOTP(otp.join(''))}
                                    disabled={loading || !isOtpValid}
                                    aria-label="Verify OTP"
                                >
                                    {loading ? (
                                        <>
                                            <Loader2 className="spinner" size={20} />
                                            VERIFYING...
                                        </>
                                    ) : 'Verify & Login'}
                                </button>

                                <button className="back-btn" onClick={handleBack}>
                                    Change Number
                                </button>
                            </div>
                        )}

                        <div className="security-badge">
                            <Shield size={16} />
                            <span>Enterprise Secured • End-to-End Encryption</span>
                        </div >
                    </div >
                </div >
            </div >
        </div >
    );
}
