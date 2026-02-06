// WebAuthn / Passkey Implementation for Secure Authentication

/**
 * Check if browser supports WebAuthn/Passkeys
 */
export const isPasskeySupported = () => {
    return window.PublicKeyCredential !== undefined &&
        navigator.credentials !== undefined;
};

/**
 * Generate a random challenge for authentication
 */
const generateChallenge = () => {
    const array = new Uint8Array(32);
    crypto.getRandomValues(array);
    return array;
};

/**
 * Convert ArrayBuffer to Base64
 */
const arrayBufferToBase64 = (buffer) => {
    const bytes = new Uint8Array(buffer);
    let binary = '';
    for (let i = 0; i < bytes.byteLength; i++) {
        binary += String.fromCharCode(bytes[i]);
    }
    return btoa(binary);
};

/**
 * Convert Base64 to ArrayBuffer
 */
const base64ToArrayBuffer = (base64) => {
    const binary = atob(base64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
        bytes[i] = binary.charCodeAt(i);
    }
    return bytes.buffer;
};

/**
 * Register a new passkey (after OTP verification)
 */
export const registerPasskey = async (userId, userName, phoneNumber) => {
    if (!isPasskeySupported()) {
        throw new Error('Passkeys are not supported in this browser');
    }

    try {
        const challenge = generateChallenge();

        // Create credential options
        const publicKeyCredentialCreationOptions = {
            challenge: challenge,
            rp: {
                name: "Carelon.Engage",
                id: window.location.hostname,
            },
            user: {
                id: new TextEncoder().encode(userId),
                name: phoneNumber,
                displayName: userName || phoneNumber,
            },
            pubKeyCredParams: [
                { alg: -7, type: "public-key" },  // ES256
                { alg: -257, type: "public-key" } // RS256
            ],
            authenticatorSelection: {
                authenticatorAttachment: "platform", // Use device biometrics
                requireResidentKey: true,
                residentKey: "required",
                userVerification: "required"
            },
            timeout: 60000,
            attestation: "direct"
        };

        // Create the credential
        const credential = await navigator.credentials.create({
            publicKey: publicKeyCredentialCreationOptions
        });

        // Store credential info securely
        const credentialData = {
            id: credential.id,
            rawId: arrayBufferToBase64(credential.rawId),
            type: credential.type,
            response: {
                attestationObject: arrayBufferToBase64(credential.response.attestationObject),
                clientDataJSON: arrayBufferToBase64(credential.response.clientDataJSON)
            },
            userId: userId,
            phoneNumber: phoneNumber,
            createdAt: new Date().toISOString()
        };

        // Save to localStorage (in production, send to backend)
        localStorage.setItem('passkey_credential', JSON.stringify(credentialData));
        localStorage.setItem('passkey_enabled', 'true');

        return {
            success: true,
            credentialId: credential.id,
            message: 'Passkey registered successfully'
        };

    } catch (error) {
        console.error('Passkey registration error:', error);
        throw new Error(error.message || 'Failed to register passkey');
    }
};

/**
 * Authenticate using passkey
 */
export const authenticateWithPasskey = async () => {
    if (!isPasskeySupported()) {
        throw new Error('Passkeys are not supported in this browser');
    }

    try {
        const challenge = generateChallenge();

        // Get stored credential
        const storedCred = localStorage.getItem('passkey_credential');
        if (!storedCred) {
            throw new Error('No passkey found. Please register first.');
        }

        const credData = JSON.parse(storedCred);

        // Create authentication options
        const publicKeyCredentialRequestOptions = {
            challenge: challenge,
            allowCredentials: [{
                id: base64ToArrayBuffer(credData.rawId),
                type: 'public-key',
                transports: ['internal']
            }],
            timeout: 60000,
            userVerification: "required",
            rpId: window.location.hostname
        };

        // Get the credential
        const assertion = await navigator.credentials.get({
            publicKey: publicKeyCredentialRequestOptions
        });

        // Verify the assertion (in production, send to backend for verification)
        const authData = {
            id: assertion.id,
            rawId: arrayBufferToBase64(assertion.rawId),
            type: assertion.type,
            response: {
                authenticatorData: arrayBufferToBase64(assertion.response.authenticatorData),
                clientDataJSON: arrayBufferToBase64(assertion.response.clientDataJSON),
                signature: arrayBufferToBase64(assertion.response.signature),
                userHandle: assertion.response.userHandle ?
                    arrayBufferToBase64(assertion.response.userHandle) : null
            },
            verifiedAt: new Date().toISOString()
        };

        return {
            success: true,
            authData: authData,
            message: 'Authentication successful'
        };

    } catch (error) {
        console.error('Passkey authentication error:', error);
        throw new Error(error.message || 'Failed to authenticate with passkey');
    }
};

/**
 * Check if user has passkey registered
 */
export const hasPasskey = () => {
    return localStorage.getItem('passkey_enabled') === 'true';
};

/**
 * Remove passkey
 */
export const removePasskey = () => {
    localStorage.removeItem('passkey_credential');
    localStorage.removeItem('passkey_enabled');
};

/**
 * Generate secure encryption key for data
 */
export const generateEncryptionKey = async () => {
    const key = await crypto.subtle.generateKey(
        {
            name: "AES-GCM",
            length: 256
        },
        true,
        ["encrypt", "decrypt"]
    );
    return key;
};

/**
 * Encrypt sensitive data
 */
export const encryptData = async (data, key) => {
    const encoder = new TextEncoder();
    const encodedData = encoder.encode(JSON.stringify(data));

    const iv = crypto.getRandomValues(new Uint8Array(12));

    const encryptedData = await crypto.subtle.encrypt(
        {
            name: "AES-GCM",
            iv: iv
        },
        key,
        encodedData
    );

    return {
        encrypted: arrayBufferToBase64(encryptedData),
        iv: arrayBufferToBase64(iv)
    };
};

/**
 * Decrypt sensitive data
 */
export const decryptData = async (encryptedData, iv, key) => {
    const decryptedData = await crypto.subtle.decrypt(
        {
            name: "AES-GCM",
            iv: base64ToArrayBuffer(iv)
        },
        key,
        base64ToArrayBuffer(encryptedData)
    );

    const decoder = new TextDecoder();
    return JSON.parse(decoder.decode(decryptedData));
};
