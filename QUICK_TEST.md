# Quick Test Guide

## Prerequisites

1. MongoDB running locally OR MongoDB Atlas URI set in `backend/.env`
2. Backend environment variables configured in `backend/.env`

## Start Servers

### Terminal 1 - Backend

```powershell
cd backend
npm run dev
```

Expected output:

```
Successfully connected to MongoDB 😊
⚙️ Server started on port: 8000
```

### Terminal 2 - Frontend

```powershell
npm run dev
```

Expected output:

```
VITE v5.x.x ready in xxx ms
➜ Local: http://localhost:5173/
```

## Test Flow

### 1. Test Sign Up

1. Open http://localhost:5173
2. Click "Get Started"
3. Click "Sign up"
4. Fill in:
   - Name: Test User
   - Email: test@example.com
   - Password: password123
   - Confirm Password: password123
5. Click "Create Account"
6. ✅ Should automatically log you in and show chat

### 2. Test Logout & Login

1. Click hamburger menu or profile
2. Click "Logout"
3. ✅ Should return to landing page
4. Click "Get Started"
5. Click "Sign in" (should already be on login)
6. Fill in:
   - Email: test@example.com
   - Password: password123
7. Click "Sign in"
8. ✅ Should show chat interface

### 3. Verify Token Storage

1. Open DevTools (F12)
2. Application → Local Storage → http://localhost:5173
3. ✅ Should see `accessToken` key with JWT value

### 4. Test Chat Functionality

1. After logging in, send a test message
2. ✅ Message should appear in chat
3. Open another browser/incognito window
4. Sign up/login with different account
5. ✅ Both users should see messages

### 5. Test Error Cases

**Duplicate Email:**

1. Try to sign up with test@example.com again
2. ✅ Should show "User already exists" error

**Wrong Password:**

1. Try to login with wrong password
2. ✅ Should show "Invalid email or password" error

**Weak Password:**

1. Try to sign up with password < 6 characters
2. ✅ Should show "Password must be at least 6 characters"

## Troubleshooting

### Backend won't start

- ❌ "MONGO_URI environment variable is required"
  - ✅ Create `backend/.env` from `backend/.env.example`
  - ✅ Set `MONGO_URI=mongodb://localhost:27017`

### MongoDB connection failed

- ❌ "MongoDB connection error"
  - ✅ Start MongoDB: `mongod`
  - ✅ Or use MongoDB Atlas and update MONGO_URI

### Frontend can't reach backend

- ❌ Network errors in browser console
  - ✅ Verify backend is running on port 8000
  - ✅ Check `.env` has `VITE_API_URL=http://localhost:8000`
  - ✅ Restart frontend dev server after changing .env

### Login/Signup not working

- ❌ "Could not load the default credentials"
  - ✅ Set JWT secrets in `backend/.env`:
    ```
    ACCESS_TOKEN_SECRET=your-secret-key-here
    REFRESH_TOKEN_SECRET=another-secret-key-here
    ```

### Socket not connecting

- ❌ Socket errors in console
  - ✅ Verify `VITE_SOCKET_URL=http://localhost:8000` in root `.env`
  - ✅ Check backend logs for socket connection messages

## Success Indicators

✅ Backend console shows:

```
Successfully connected to MongoDB 😊
⚙️ Server started on port: 8000
a user connected [socket-id]
```

✅ Frontend console shows:

```
Socket connecting (from App)...
```

✅ Browser DevTools → Application → Local Storage shows:

```
accessToken: eyJhbGc...
```

✅ Chat interface loads and messages can be sent/received

## Quick MongoDB Check

```powershell
# Connect to MongoDB shell
mongosh

# Switch to lyrachat database
use lyrachat

# Check if user was created
db.users.find().pretty()

# Should show your test user (password will be hashed)
```

## Need Help?

1. Check backend terminal for error messages
2. Check browser console (F12) for frontend errors
3. Verify all environment variables are set
4. See `AUTH_SETUP.md` for detailed setup
5. See `IMPLEMENTATION_SUMMARY.md` for architecture details
