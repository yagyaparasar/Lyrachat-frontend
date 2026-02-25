# LyraChat Authentication Setup

This guide explains how to set up user authentication with the backend.

## Backend Setup

### 1. Install Dependencies

The backend already has the required dependencies installed:

- `bcryptjs` for password hashing
- `jsonwebtoken` for JWT token generation
- `mongoose` for MongoDB database

### 2. Configure Environment Variables

Create a `backend/.env` file based on `backend/.env.example`:

```bash
cd backend
cp .env.example .env
```

Then edit `backend/.env` and set:

```env
# MongoDB Connection (update with your MongoDB URI)
MONGO_URI=mongodb://localhost:27017

# JWT Secrets (IMPORTANT: Change these in production!)
ACCESS_TOKEN_SECRET=your-secret-access-token-key-change-this-in-production
REFRESH_TOKEN_SECRET=your-secret-refresh-token-key-change-this-in-production

# JWT Expiry
ACCESS_TOKEN_EXPIRY=15m
REFRESH_TOKEN_EXPIRY=7d

# Server Configuration
PORT=8000
NODE_ENV=development

# Google Gemini API Key (for AI features)
GEMINI_API_KEY=your-gemini-api-key-here
```

**Security Note:** For production, generate secure random strings for the JWT secrets:

```bash
# Generate secure random strings (Node.js)
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

### 3. Start MongoDB

Make sure MongoDB is running locally or update `MONGO_URI` to point to your MongoDB instance (e.g., MongoDB Atlas).

```bash
# If using local MongoDB
mongod
```

### 4. Start Backend Server

```bash
cd backend
npm run dev
```

The backend will run on `http://localhost:8000`.

## Frontend Setup

The frontend is already configured to call the backend API.

### Environment Variables

The root `.env` file should contain:

```env
VITE_API_URL=http://localhost:8000
VITE_SOCKET_URL=http://localhost:8000
```

These are already set in the project.

### Start Frontend

```bash
npm run dev
```

The frontend will run on `http://localhost:5173` (or the next available port).

## API Endpoints

The following authentication endpoints are available:

### Sign Up

- **Endpoint:** `POST /api/users/signup`
- **Body:**
  ```json
  {
    "username": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }
  ```
- **Response:**
  ```json
  {
    "statusCode": 201,
    "data": null,
    "message": "User registered successfully"
  }
  ```

### Login

- **Endpoint:** `POST /api/users/login`
- **Body:**
  ```json
  {
    "email": "john@example.com",
    "password": "password123"
  }
  ```
- **Response:**
  ```json
  {
    "statusCode": 200,
    "data": {
      "userData": {
        "_id": "...",
        "username": "John Doe",
        "email": "john@example.com",
        "status": "offline"
      },
      "accessToken": "eyJhbGc...",
      "refreshToken": "eyJhbGc..."
    },
    "message": "Login successful"
  }
  ```

The backend also sets `accessToken` and `refreshToken` as httpOnly cookies for security.

### Logout

- **Endpoint:** `POST /api/users/logout`
- **Headers:** Requires authentication (implement auth middleware for this endpoint)
- **Response:**
  ```json
  {
    "statusCode": 200,
    "data": null,
    "message": "User logged out successfully"
  }
  ```

## User Model Schema

The User model includes:

- `username` (string, required, 3-100 characters)
- `email` (string, required, unique, 5-100 characters)
- `password` (string, required, min 6 characters) - automatically hashed before saving
- `status` (enum: "online", "offline", "banned")
- `profilePic` (string, optional)
- `rooms` (array of Room IDs)
- `refreshTokens` (array of refresh token strings)

## Authentication Flow

1. **Sign Up:**

   - User fills signup form
   - Frontend sends POST to `/api/users/signup`
   - Backend hashes password and creates user in MongoDB
   - After successful signup, user is automatically logged in

2. **Login:**

   - User fills login form
   - Frontend sends POST to `/api/users/login`
   - Backend verifies password using bcrypt
   - Backend generates access & refresh tokens
   - Tokens are sent in response body and set as httpOnly cookies
   - Frontend stores accessToken in localStorage for API calls
   - Socket connection is established with Bearer token in headers

3. **Logout:**
   - User clicks logout
   - Frontend clears localStorage token
   - Socket connection is disconnected
   - User is redirected to landing page

## Security Features

- ✅ Password hashing with bcryptjs (10 salt rounds)
- ✅ JWT tokens for authentication
- ✅ httpOnly cookies for refresh tokens
- ✅ Access tokens stored in localStorage (short-lived)
- ✅ Refresh tokens stored in database (can be revoked)
- ✅ Input validation on both frontend and backend
- ✅ Unique email constraint in database
- ✅ Password minimum length requirement

## Next Steps

To enhance security further, consider:

1. **Add Auth Middleware:** Protect routes that require authentication
2. **Implement Token Refresh:** Add endpoint to refresh access tokens using refresh tokens
3. **Rate Limiting:** Add rate limiting to prevent brute force attacks
4. **Email Verification:** Send verification emails on signup
5. **Password Reset:** Implement forgot password flow
6. **HTTPS:** Use HTTPS in production
7. **Environment-based CORS:** Restrict CORS to specific origins in production
