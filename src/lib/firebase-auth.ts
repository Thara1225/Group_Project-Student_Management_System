import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged,
  User as FirebaseUser,
  updateProfile
} from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { auth, db } from './firebase';
import { userService, User } from './firebase-services';

export interface AuthUser {
  uid: string;
  email: string | null;
  displayName: string | null;
  role: 'user' | 'admin';
}

// Sign up with email and password
export const signUp = async (
  email: string, 
  password: string, 
  firstName: string, 
  lastName: string,
  role: 'user' | 'admin' = 'user'
): Promise<AuthUser> => {
  try {
    // Create user with Firebase Auth
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    // Update display name
    await updateProfile(user, {
      displayName: `${firstName} ${lastName}`
    });

    // Create user document in Firestore
    const userData: Omit<User, 'id' | 'createdAt' | 'updatedAt'> = {
      email,
      firstName,
      lastName,
      role
    };

    const userId = await userService.createUser(userData);

    // Store user data in localStorage for quick access
    const authUser: AuthUser = {
      uid: user.uid,
      email: user.email,
      displayName: user.displayName,
      role
    };

    localStorage.setItem('currentUser', JSON.stringify(authUser));
    localStorage.setItem('userAuthenticated', 'true');

    return authUser;
  } catch (error) {
    console.error('Error signing up:', error);
    throw error;
  }
};

// Sign in with email and password
export const signIn = async (email: string, password: string): Promise<AuthUser> => {
  try {
    // Sign in with Firebase Auth
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    // Get user data from Firestore
    const userDoc = await userService.getUserByEmail(email);
    if (!userDoc) {
      throw new Error('User data not found');
    }

    // Store user data in localStorage for quick access
    const authUser: AuthUser = {
      uid: user.uid,
      email: user.email,
      displayName: user.displayName,
      role: userDoc.role
    };

    localStorage.setItem('currentUser', JSON.stringify(authUser));
    localStorage.setItem('userAuthenticated', 'true');

    return authUser;
  } catch (error) {
    console.error('Error signing in:', error);
    throw error;
  }
};

// Sign out
export const signOutUser = async (): Promise<void> => {
  try {
    await signOut(auth);
    localStorage.removeItem('currentUser');
    localStorage.removeItem('userAuthenticated');
    localStorage.removeItem('currentAdmin');
    localStorage.removeItem('adminAuthenticated');
  } catch (error) {
    console.error('Error signing out:', error);
    throw error;
  }
};

// Get current user
export const getCurrentUser = (): AuthUser | null => {
  try {
    const userData = localStorage.getItem('currentUser');
    if (userData) {
      return JSON.parse(userData);
    }
    return null;
  } catch (error) {
    console.error('Error getting current user:', error);
    return null;
  }
};

// Check if user is authenticated
export const isAuthenticated = (): boolean => {
  return localStorage.getItem('userAuthenticated') === 'true';
};

// Check if user is admin
export const isAdmin = (): boolean => {
  const user = getCurrentUser();
  return user?.role === 'admin';
};

// Auth state change listener
export const onAuthStateChange = (callback: (user: AuthUser | null) => void) => {
  return onAuthStateChanged(auth, async (firebaseUser: FirebaseUser | null) => {
    if (firebaseUser) {
      try {
        // Get user data from Firestore
        const userDoc = await userService.getUserByEmail(firebaseUser.email!);
        if (userDoc) {
          const authUser: AuthUser = {
            uid: firebaseUser.uid,
            email: firebaseUser.email,
            displayName: firebaseUser.displayName,
            role: userDoc.role
          };
          callback(authUser);
        } else {
          callback(null);
        }
      } catch (error) {
        console.error('Error getting user data:', error);
        callback(null);
      }
    } else {
      callback(null);
    }
  });
};
