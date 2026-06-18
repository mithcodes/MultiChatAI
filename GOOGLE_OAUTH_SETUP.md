# Google OAuth Setup Guide

This guide explains how to set up Google Sign-In for your application.

## Frontend Setup

### 1. Get Google Client ID

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable the Google Identity API 
4. Create an OAuth 2.0 Web Application credential:
   - Application type: Web application
   - Authorized JavaScript origins: Add `http://localhost:5175` (and your production domain)
   - Authorized redirect URIs: Add `http://localhost:5175` (and your production domain)
5. Copy your **Google Client ID**

### 2. Add to Frontend .env

Create or update `.env` file in the project root:

```env
VITE_GOOGLE_CLIENT_ID=YOUR_GOOGLE_CLIENT_ID_HERE.apps.googleusercontent.com
VITE_API_URL=http://localhost:8000
```

## Backend Setup

### 1. Install Dependencies

```bash
cd server
npm install
```

### 2. How It Works

- The frontend sends the Google credential token to the `/auth/google` endpoint
- The backend verifies the token using Google's public keys (`google-auth-library`)
- If the user doesn't exist, a new account is created automatically
- Returns a JWT token for authenticated requests

### 3. Environment Variables (Optional)

No additional environment variables are required for Google OAuth to work. The verification is done using Google's public key infrastructure.

## Testing Google Sign-In

1. Start the backend server:
   ```bash
   cd server
   npm run dev
   ```

2. Start the frontend:
   ```bash
   npm run dev
   ```

3. Open http://localhost:5175
4. Click the "Continue with Google" button
5. Sign in with your Google account

## Troubleshooting

### "Google Sign-In script not loading"
- Ensure `VITE_GOOGLE_CLIENT_ID` is set in `.env`
- Check browser console for errors
- Verify the Client ID is correct

### "Invalid token" error from backend
- Check that your Client ID is correct
- Ensure the domain is authorized in Google Cloud Console
- The token expires after ~1 hour, try signing in again

### "Could not extract email from Google token"
- This is rare, but ensure your Google account has an email address
- Try with a different Google account

## Production Deployment

1. Add your production domain to Google Cloud Console:
   - Authorized JavaScript origins: `https://yourdomain.com`
   - Authorized redirect URIs: `https://yourdomain.com`

2. Update `.env` on production server:
   ```env
   VITE_GOOGLE_CLIENT_ID=your_production_client_id
   VITE_API_URL=https://api.yourdomain.com
   ```

3. No additional backend configuration needed - Google OAuth is stateless

## Security Notes

- Tokens are verified using Google's public key infrastructure
- No Google API key needs to be stored on the backend
- User sessions are managed via JWT tokens
- Passwords for Google users are stored as placeholders and cannot be used for traditional login
