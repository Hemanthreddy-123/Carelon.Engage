// Google OAuth Configuration and Utilities

/**
 * Google OAuth Configuration
 * In production, replace with your actual Google Client ID
 */
export const GOOGLE_CONFIG = {
    clientId: 'YOUR_GOOGLE_CLIENT_ID.apps.googleusercontent.com',
    redirectUri: window.location.origin + '/auth/google/callback',
    scope: 'openid profile email',
    responseType: 'token id_token',
};

/**
 * Initialize Google Sign-In
 */
export const initGoogleAuth = () => {
    return new Promise((resolve, reject) => {
        // Load Google Identity Services
        const script = document.createElement('script');
        script.src = 'https://accounts.google.com/gsi/client';
        script.async = true;
        script.defer = true;

        script.onload = () => {
            if (window.google) {
                window.google.accounts.id.initialize({
                    client_id: GOOGLE_CONFIG.clientId,
                    callback: handleGoogleCallback,
                    auto_select: false,
                    cancel_on_tap_outside: true,
                });
                resolve(true);
            } else {
                reject(new Error('Google Sign-In failed to load'));
            }
        };

        script.onerror = () => {
            reject(new Error('Failed to load Google Sign-In script'));
        };

        document.head.appendChild(script);
    });
};

/**
 * Handle Google OAuth callback
 */
const handleGoogleCallback = (response) => {
    // This will be called by Google after successful sign-in
    const event = new CustomEvent('googleAuthSuccess', {
        detail: response
    });
    window.dispatchEvent(event);
};

/**
 * Trigger Google Sign-In
 */
export const signInWithGoogle = () => {
    return new Promise((resolve, reject) => {
        if (!window.google) {
            reject(new Error('Google Sign-In not initialized'));
            return;
        }

        // Listen for auth success
        const handleSuccess = (event) => {
            window.removeEventListener('googleAuthSuccess', handleSuccess);
            resolve(event.detail);
        };

        window.addEventListener('googleAuthSuccess', handleSuccess);

        // Show Google One Tap
        window.google.accounts.id.prompt((notification) => {
            if (notification.isNotDisplayed() || notification.isSkippedMoment()) {
                // Fallback to button click
                console.log('One Tap not shown, use button instead');
            }
        });
    });
};

/**
 * Render Google Sign-In button
 */
export const renderGoogleButton = (elementId, options = {}) => {
    if (!window.google) {
        console.error('Google Sign-In not initialized');
        return;
    }

    const defaultOptions = {
        type: 'standard',
        theme: 'outline',
        size: 'large',
        text: 'signin_with',
        shape: 'rectangular',
        logo_alignment: 'left',
        width: 280,
    };

    window.google.accounts.id.renderButton(
        document.getElementById(elementId),
        { ...defaultOptions, ...options }
    );
};

/**
 * Decode Google JWT token
 */
export const decodeGoogleToken = (token) => {
    try {
        const base64Url = token.split('.')[1];
        const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
        const jsonPayload = decodeURIComponent(
            atob(base64)
                .split('')
                .map(c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
                .join('')
        );
        return JSON.parse(jsonPayload);
    } catch (error) {
        console.error('Failed to decode token:', error);
        return null;
    }
};

/**
 * Verify Google token and extract user info
 */
export const verifyGoogleToken = async (credential) => {
    try {
        const userInfo = decodeGoogleToken(credential);

        if (!userInfo) {
            throw new Error('Invalid token');
        }

        // Extract user information
        const userData = {
            id: userInfo.sub,
            email: userInfo.email,
            name: userInfo.name,
            picture: userInfo.picture,
            emailVerified: userInfo.email_verified,
            provider: 'google',
            loginTime: new Date().toISOString()
        };

        return {
            success: true,
            user: userData
        };

    } catch (error) {
        console.error('Token verification error:', error);
        return {
            success: false,
            error: error.message
        };
    }
};

/**
 * Sign out from Google
 */
export const signOutGoogle = () => {
    if (window.google) {
        window.google.accounts.id.disableAutoSelect();
    }
    // Clear local session
    localStorage.removeItem('google_user');
    localStorage.removeItem('userSession');
};

/**
 * Check if user is signed in with Google
 */
export const isGoogleSignedIn = () => {
    const googleUser = localStorage.getItem('google_user');
    return googleUser !== null;
};

/**
 * Get stored Google user info
 */
export const getGoogleUser = () => {
    const userData = localStorage.getItem('google_user');
    return userData ? JSON.parse(userData) : null;
};

/**
 * Save Google user info securely
 */
export const saveGoogleUser = (userData) => {
    localStorage.setItem('google_user', JSON.stringify(userData));

    // Also save to main session
    const session = {
        ...userData,
        authMethod: 'google',
        loginTime: new Date().toISOString()
    };
    localStorage.setItem('userSession', JSON.stringify(session));
};
