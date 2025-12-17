"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { userService, User } from '@/lib/firebase-services';

interface UserContextType {
  users: User[];
  loading: boolean;
  error: string | null;
  addUser: (user: Omit<User, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  updateUser: (id: string, user: Partial<User>) => Promise<void>;
  deleteUser: (id: string) => Promise<void>;
  getUserById: (id: string) => User | undefined;
  refreshUsers: () => Promise<void>;
  debugFirebaseConnection: () => Promise<void>;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: ReactNode }) {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Load users from Firebase on mount
  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      setLoading(true);
      setError(null);
      console.log('🔄 UserContext: Loading users from Firebase...');
      
      const usersData = await userService.getAllUsers();
      console.log('🔄 UserContext: Raw Firebase data:', usersData);
      
      // Convert Firebase Timestamps to strings for frontend compatibility
      const convertedUsers = usersData.map(user => ({
        ...user,
        createdAt: user.createdAt ? user.createdAt.toDate().toISOString() : new Date().toISOString(),
        updatedAt: user.updatedAt ? user.updatedAt.toDate().toISOString() : new Date().toISOString()
      }));
      
      console.log('✅ UserContext: Loaded users from Firebase:', convertedUsers);
      setUsers(convertedUsers);
    } catch (err) {
      console.error('❌ UserContext: Error loading users:', err);
      console.error('❌ UserContext: Error details:', {
        message: err.message,
        code: err.code,
        stack: err.stack
      });
      setError('Failed to load users');
      
      // Fallback to localStorage if Firebase fails
      console.log('🔄 UserContext: Falling back to localStorage...');
      const savedUsers = localStorage.getItem('usersList');
      if (savedUsers) {
        try {
          const parsedUsers = JSON.parse(savedUsers);
          console.log('✅ UserContext: Loaded from localStorage:', parsedUsers);
          setUsers(parsedUsers);
        } catch (parseError) {
          console.error('❌ UserContext: Error parsing localStorage users:', parseError);
        }
      } else {
        console.log('ℹ️ UserContext: No users found in localStorage');
      }
    } finally {
      setLoading(false);
    }
  };

  const addUser = async (userData: Omit<User, 'id' | 'createdAt' | 'updatedAt'>) => {
    try {
      setError(null);
      console.log('🔄 UserContext: Adding user to Firebase:', userData);
      
      const userId = await userService.createUser(userData);
      console.log('✅ UserContext: User created with ID:', userId);
      
      // Refresh users from Firebase
      console.log('🔄 UserContext: Refreshing users list...');
      await loadUsers();
      console.log('✅ UserContext: Users refreshed after add');
    } catch (err) {
      console.error('❌ UserContext: Error adding user:', err);
      console.error('❌ UserContext: Error details:', {
        message: err.message,
        code: err.code,
        stack: err.stack
      });
      setError('Failed to add user');
      throw err;
    }
  };

  const updateUser = async (id: string, userData: Partial<User>) => {
    try {
      setError(null);
      console.log('🔄 UserContext: Updating user in Firebase:', id, userData);
      
      await userService.updateUser(id, userData);
      console.log('✅ UserContext: User updated successfully');
      
      // Refresh users from Firebase
      console.log('🔄 UserContext: Refreshing users list...');
      await loadUsers();
      console.log('✅ UserContext: Users refreshed after update');
    } catch (err) {
      console.error('❌ UserContext: Error updating user:', err);
      console.error('❌ UserContext: Error details:', {
        message: err.message,
        code: err.code,
        stack: err.stack
      });
      setError('Failed to update user');
      throw err;
    }
  };

  const deleteUser = async (id: string) => {
    try {
      setError(null);
      console.log('🔄 UserContext: Deleting user from Firebase:', id);
      
      await userService.deleteUser(id);
      console.log('✅ UserContext: User deleted successfully');
      
      // Refresh users from Firebase
      console.log('🔄 UserContext: Refreshing users list...');
      await loadUsers();
      console.log('✅ UserContext: Users refreshed after delete');
    } catch (err) {
      console.error('❌ UserContext: Error deleting user:', err);
      console.error('❌ UserContext: Error details:', {
        message: err.message,
        code: err.code,
        stack: err.stack
      });
      setError('Failed to delete user');
      throw err;
    }
  };

  const getUserById = (id: string) => {
    return users.find(user => user.id === id);
  };

  const refreshUsers = async () => {
    await loadUsers();
  };

  const debugFirebaseConnection = async () => {
    console.log('🔍 UserContext: Debugging Firebase connection...');
    try {
      console.log('🔍 UserContext: Testing Firebase connection...');
      const testUsers = await userService.getAllUsers();
      console.log('✅ UserContext: Firebase connection successful!');
      console.log('🔍 UserContext: Retrieved users:', testUsers);
      console.log('🔍 UserContext: Number of users:', testUsers.length);
      
      // Test creating a test user
      console.log('🔍 UserContext: Testing user creation...');
      const testUserData = {
        firstName: 'Test',
        lastName: 'User',
        email: `test-${Date.now()}@example.com`,
        phone: '1234567890',
        address: 'Test Address',
        role: 'user' as const
      };
      
      const testUserId = await userService.createUser(testUserData);
      console.log('✅ UserContext: Test user created with ID:', testUserId);
      
      // Clean up test user
      console.log('🔍 UserContext: Cleaning up test user...');
      await userService.deleteUser(testUserId);
      console.log('✅ UserContext: Test user deleted successfully');
      
      console.log('✅ UserContext: All Firebase operations working correctly!');
    } catch (error) {
      console.error('❌ UserContext: Firebase connection test failed:', error);
      console.error('❌ UserContext: Error details:', {
        message: error.message,
        code: error.code,
        stack: error.stack
      });
    }
  };

  const value = {
    users,
    loading,
    error,
    addUser,
    updateUser,
    deleteUser,
    getUserById,
    refreshUsers,
    debugFirebaseConnection
  };

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  );
}

export function useUsers() {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUsers must be used within a UserProvider');
  }
  return context;
}
