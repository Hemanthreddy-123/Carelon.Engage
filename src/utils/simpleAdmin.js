// Simple Admin OTP Override
// Add this at the top of your handleVerifyOTP function

// ADMIN OTP CODE: 999999
// This code always works for testing!

export const ADMIN_OTP = '999999';

export const isAdminOTP = (otp) => {
    return otp === ADMIN_OTP;
};
