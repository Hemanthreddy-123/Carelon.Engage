// Admin Configuration
export const ADMIN_CONFIG = {
    // Admin OTP - Special code that always works
    adminOTP: '999999',

    // Admin credentials
    adminUsers: [
        {
            phone: '9999999999',
            name: 'Admin User',
            email: 'admin@carelon.com',
            role: 'admin'
        },
        {
            phone: '1234567890',
            name: 'Test Admin',
            email: 'hemanthreddymukkamalla@gmail.com',
            role: 'admin'
        }
    ],

    // Check if phone number is admin
    isAdminPhone: (phone) => {
        return ADMIN_CONFIG.adminUsers.some(admin =>
            admin.phone === phone.replace(/\D/g, '')
        );
    },

    // Get admin by phone
    getAdminByPhone: (phone) => {
        return ADMIN_CONFIG.adminUsers.find(admin =>
            admin.phone === phone.replace(/\D/g, '')
        );
    },

    // Verify admin OTP
    verifyAdminOTP: (otp) => {
        return otp === ADMIN_CONFIG.adminOTP;
    }
};

// Demo mode - Skip Google OAuth if not configured
export const DEMO_MODE = {
    enabled: true,
    skipGoogleAuth: true,
    allowAnyOTP: false, // Set to true to accept any OTP in demo
    adminOTPOnly: true  // Only admin OTP works
};
