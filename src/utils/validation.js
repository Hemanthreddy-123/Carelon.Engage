// Phone number validation by country
const phoneValidation = {
    '+1': { min: 10, max: 10 },      // US/Canada
    '+44': { min: 10, max: 10 },     // UK
    '+91': { min: 10, max: 10 },     // India
    '+86': { min: 11, max: 11 },     // China
    '+81': { min: 10, max: 10 },     // Japan
    '+49': { min: 10, max: 11 },     // Germany
    '+33': { min: 9, max: 9 },       // France
    '+61': { min: 9, max: 9 },       // Australia
    '+7': { min: 10, max: 10 },      // Russia
    '+55': { min: 10, max: 11 },     // Brazil
    default: { min: 7, max: 15 }
};

export const validatePhoneNumber = (phone, dialCode) => {
    if (!phone) return { valid: false, message: 'Phone number is required' };

    const validation = phoneValidation[dialCode] || phoneValidation.default;
    const phoneLength = phone.length;

    if (phoneLength < validation.min) {
        return {
            valid: false,
            message: `Phone number must be at least ${validation.min} digits`
        };
    }

    if (phoneLength > validation.max) {
        return {
            valid: false,
            message: `Phone number cannot exceed ${validation.max} digits`
        };
    }

    return { valid: true, message: '' };
};

// Rate limiting for login attempts
const RATE_LIMIT_KEY = 'login_attempts';
const MAX_ATTEMPTS = 5;
const LOCKOUT_TIME = 15 * 60 * 1000; // 15 minutes

export const checkRateLimit = () => {
    const data = localStorage.getItem(RATE_LIMIT_KEY);
    if (!data) return { allowed: true, remainingTime: 0 };

    const { attempts, lastAttempt } = JSON.parse(data);
    const now = Date.now();
    const timeSinceLastAttempt = now - lastAttempt;

    // Reset if lockout time has passed
    if (timeSinceLastAttempt > LOCKOUT_TIME) {
        localStorage.removeItem(RATE_LIMIT_KEY);
        return { allowed: true, remainingTime: 0 };
    }

    // Check if locked out
    if (attempts >= MAX_ATTEMPTS) {
        const remainingTime = Math.ceil((LOCKOUT_TIME - timeSinceLastAttempt) / 1000 / 60);
        return { allowed: false, remainingTime };
    }

    return { allowed: true, remainingTime: 0 };
};

export const recordLoginAttempt = () => {
    const data = localStorage.getItem(RATE_LIMIT_KEY);
    const now = Date.now();

    if (!data) {
        localStorage.setItem(RATE_LIMIT_KEY, JSON.stringify({
            attempts: 1,
            lastAttempt: now
        }));
        return;
    }

    const { attempts } = JSON.parse(data);
    localStorage.setItem(RATE_LIMIT_KEY, JSON.stringify({
        attempts: attempts + 1,
        lastAttempt: now
    }));
};

export const resetLoginAttempts = () => {
    localStorage.removeItem(RATE_LIMIT_KEY);
};

// Device and browser detection
export const getDeviceInfo = () => {
    const ua = navigator.userAgent;
    let browser = 'Unknown';
    let os = 'Unknown';

    // Detect browser
    if (ua.includes('Chrome')) browser = 'Chrome';
    else if (ua.includes('Firefox')) browser = 'Firefox';
    else if (ua.includes('Safari')) browser = 'Safari';
    else if (ua.includes('Edge')) browser = 'Edge';

    // Detect OS
    if (ua.includes('Windows')) os = 'Windows';
    else if (ua.includes('Mac')) os = 'macOS';
    else if (ua.includes('Linux')) os = 'Linux';
    else if (ua.includes('Android')) os = 'Android';
    else if (ua.includes('iOS')) os = 'iOS';

    return { browser, os, userAgent: ua };
};
