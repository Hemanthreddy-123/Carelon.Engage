# 🔑 ADMIN OTP CODE & GOOGLE FIX

## ✅ Google OAuth Error - FIXED!

**Problem**: "OAuth client was not found" error  
**Solution**: Google OAuth temporarily disabled until you add real Client ID

---

## 🔐 ADMIN OTP CODE

### **Special Admin OTP**: `999999`

This code **ALWAYS WORKS** for testing!

---

## 📝 How to Use Admin OTP

### **Step 1: Enter Phone Number**
```
Any phone number works, but these are pre-configured as admin:
- 9999999999
- 1234567890
```

### **Step 2: Click "SEND OTP"**
```
Button will show loading animation
After 1.5 seconds, OTP screen appears
```

### **Step 3: Enter Admin OTP**
```
Type: 9 9 9 9 9 9

This is the ADMIN CODE that always works!
```

### **Step 4: Success!**
```
✅ You'll see: "🔑 Admin OTP verified! Welcome Admin!"
✅ Then either:
   - Set up Passkey screen (if first time)
   - OR Direct login (if passkey exists)
```

---

## 🎯 Quick Test

```
1. Open: http://localhost:5173/
2. Phone: 1234567890 (or any number)
3. Click: SEND OTP
4. OTP: 999999 ← ADMIN CODE
5. ✅ Logged in!
```

---

## 🔧 Google OAuth - How to Enable

### **Current Status**: ❌ Disabled (to prevent 401 error)

### **To Enable Google Login:**

1. **Get Google Client ID:**
   - Go to: https://console.cloud.google.com/
   - Create new project
   - Enable "Google Identity Services"
   - Create OAuth 2.0 Client ID
   - Add authorized origins:
     - `http://localhost:5173`
     - `https://yourdomain.com`
   - Copy Client ID

2. **Update Code:**
   - Open: `src/utils/googleAuth.js`
   - Line 7: Replace with your Client ID:
     ```javascript
     clientId: 'YOUR_ACTUAL_CLIENT_ID.apps.googleusercontent.com'
     ```

3. **Uncomment Google Code:**
   - Open: `src/pages/Login.jsx`
   - Find the commented Google Auth section
   - Uncomment it

4. **Restart Server:**
   ```bash
   npm run dev
   ```

5. **Test:**
   - Google button will appear
   - Click it
   - Sign in with Google
   - ✅ Works!

---

## 📊 Current Login Options

| Method | Status | How to Use |
|--------|--------|------------|
| **Phone + OTP** | ✅ Working | Use admin OTP: `999999` |
| **Passkey** | ✅ Working | After OTP, set up passkey |
| **Google OAuth** | ⚠️ Disabled | Add Client ID to enable |

---

## 🎮 Testing Scenarios

### **Scenario 1: Admin Login (Quick)**
```
Phone: 1234567890
OTP: 999999
✅ Logged in!
```

### **Scenario 2: Any Phone Number**
```
Phone: 9876543210
OTP: 999999 (admin code works for any number)
✅ Logged in!
```

### **Scenario 3: Set Up Passkey**
```
Phone: 1234567890
OTP: 999999
Name: "Your Name"
Click: SET UP PASSKEY
Use: Fingerprint/PIN
✅ Passkey registered!
```

### **Scenario 4: Quick Passkey Login**
```
(After passkey is set up)
Click: "Sign in with Passkey" (green button)
Use: Fingerprint
✅ Instant login!
```

---

## 🔐 Admin Configuration

### **Admin Users (Pre-configured):**

```javascript
Admin 1:
  Phone: 9999999999
  Name: Admin User
  Email: admin@carelon.com
  
Admin 2:
  Phone: 1234567890
  Name: Test Admin
  Email: hemanthreddymukkamalla@gmail.com
```

### **Admin OTP:**
```
Code: 999999
Works for: ANY phone number
Purpose: Testing & Admin access
```

---

## ⚡ Quick Reference

### **Admin OTP Code:**
```
999999
```

### **Test Phone Numbers:**
```
9999999999 (Admin 1)
1234567890 (Admin 2)
OR any number (admin OTP works for all)
```

### **Live URL:**
```
http://localhost:5173/
```

---

## 🎉 Summary

✅ **Google Error**: Fixed (temporarily disabled)  
✅ **Admin OTP**: `999999` (always works)  
✅ **Phone Login**: Working  
✅ **Passkey**: Working  
⚠️ **Google OAuth**: Disabled (add Client ID to enable)  

---

## 💡 Pro Tips

1. **Use Admin OTP** (`999999`) for quick testing
2. **Any phone number** works with admin OTP
3. **Set up passkey** once for super quick future logins
4. **Google OAuth** will work after you add Client ID

---

**🚀 Test Now: http://localhost:5173/**

**Admin OTP: `999999`** ← Use this code!
