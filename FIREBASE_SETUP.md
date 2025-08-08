# Firebase Setup Instructions

This project now includes Firebase Authentication with Google Sign-In. Follow these steps to set up Firebase:

## 1. Create a Firebase Project

1. Go to the [Firebase Console](https://console.firebase.google.com/)
2. Click "Create a project" or "Add project"
3. Enter a project name (e.g., "hotel-management-system")
4. Follow the setup wizard (you can disable Google Analytics if not needed)

## 2. Enable Authentication

1. In your Firebase project console, click on "Authentication" in the left sidebar
2. Click on the "Get started" button
3. Go to the "Sign-in method" tab
4. Click on "Google" from the providers list
5. Toggle the "Enable" switch to enable Google sign-in
6. Enter your project's support email
7. Click "Save"

## 3. Get Your Firebase Configuration

1. In your Firebase project console, click on the gear icon ⚙️ (Project settings)
2. Scroll down to the "Your apps" section
3. Click on the "</>" (Web) icon to add a web app
4. Enter an app nickname (e.g., "hotel-management-web")
5. Click "Register app"
6. Copy the Firebase configuration object

## 4. Update Your Configuration

1. Open `src/firebase/config.js` in your project
2. Replace the placeholder values with your actual Firebase configuration:

```javascript
const firebaseConfig = {
  apiKey: "your-actual-api-key",
  authDomain: "your-project-id.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project-id.appspot.com",
  messagingSenderId: "your-messaging-sender-id",
  appId: "your-app-id",
  measurementId: "your-measurement-id" // Optional
};
```

## 5. Add Authorized Domains (for production)

1. In Firebase Authentication settings
2. Go to the "Settings" tab
3. Scroll down to "Authorized domains"
4. Add your production domain (e.g., yourdomain.com)
5. For development, localhost is already authorized by default

## 6. Test the Integration

1. Start your development server: `npm run dev`
2. Go to the login page
3. Click "Sign in with Google"
4. Complete the Google authentication flow
5. You should be redirected back to your application as an authenticated user

## Features Implemented

✅ Google Sign-In integration  
✅ Firebase Authentication  
✅ Automatic sign-in state persistence  
✅ Sign out functionality  
✅ User display in navbar  
✅ Seamless integration with existing authentication  

## Troubleshooting

- **Error: "This domain is not authorized"**: Add your domain to Firebase authorized domains
- **Error: "API key not valid"**: Check that you've correctly copied the Firebase config
- **Google Sign-In popup blocked**: Ensure popups are allowed for your domain
- **Authentication not persisting**: Check that localStorage is working in your browser

## Security Notes

- Never commit your Firebase configuration with sensitive keys to public repositories
- Consider using environment variables for production deployments
- Firebase automatically handles secure authentication flows
- The authentication state is managed both in Firebase and your Redux store
