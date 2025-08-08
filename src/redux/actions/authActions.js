import * as types from './types';
import { signOut, onAuthStateChanged } from 'firebase/auth';
import { auth } from '../../firebase/config';

// Mock authentication - in a real app, you'd call an API
export const login = (username, password) => {
  return async (dispatch) => {
    dispatch({ type: types.LOGIN_REQUEST });
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Simple validation - in a real app, you'd validate against a backend
    if (username === 'admin' && password === 'password') {
      const user = {
        id: 1,
        username: 'admin',
        email: 'admin@hotel.com',
        role: 'admin'
      };
      
      // Store in localStorage for persistence
      localStorage.setItem('user', JSON.stringify(user));
      
      dispatch({
        type: types.LOGIN_SUCCESS,
        payload: user,
      });
      
      return user;
    } else {
      const error = 'Invalid username or password';
      dispatch({
        type: types.LOGIN_FAILURE,
        payload: error,
      });
      throw new Error(error);
    }
  };
};

// Set user (for Firebase authentication)
export const setUser = (user) => {
  // Store in localStorage for persistence
  localStorage.setItem('user', JSON.stringify(user));
  
  return {
    type: types.LOGIN_SUCCESS,
    payload: user,
  };
};

// Set error
export const setError = (error) => {
  return {
    type: types.LOGIN_FAILURE,
    payload: error,
  };
};

// Logout (handles both Firebase and regular logout)
export const logout = () => {
  return async (dispatch) => {
    try {
      // Sign out from Firebase if user is signed in with Firebase
      if (auth.currentUser) {
        await signOut(auth);
      }
      localStorage.removeItem('user');
      dispatch({ type: types.LOGOUT });
    } catch (error) {
      console.error('Error signing out:', error);
      // Still logout locally even if Firebase signout fails
      localStorage.removeItem('user');
      dispatch({ type: types.LOGOUT });
    }
  };
};

// Check if user is already logged in (from localStorage or Firebase)
export const checkAuthStatus = () => {
  return (dispatch) => {
    // Check localStorage first
    const user = localStorage.getItem('user');
    if (user) {
      dispatch({
        type: types.LOGIN_SUCCESS,
        payload: JSON.parse(user),
      });
    }
    
    // Set up Firebase auth state listener
    onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser && !user) {
        // User is signed in with Firebase but not in localStorage
        const userData = {
          uid: firebaseUser.uid,
          displayName: firebaseUser.displayName,
          email: firebaseUser.email,
          photoURL: firebaseUser.photoURL,
          isAuthenticated: true
        };
        dispatch(setUser(userData));
      } else if (!firebaseUser && user) {
        // User is signed out from Firebase but still in localStorage
        dispatch(logout());
      }
    });
  };
};
