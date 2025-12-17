"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { adminUserService, AdminUser } from '@/lib/firebase-services';

interface AdminUserContextType {
  adminUsers: AdminUser[];
  loading: boolean;
  error: string | null;
  addAdminUser: (adminUser: Omit<AdminUser, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  updateAdminUser: (id: string, adminUser: Partial<AdminUser>) => Promise<void>;
  deleteAdminUser: (id: string) => Promise<void>;
  getAdminUserById: (id: string) => AdminUser | undefined;
  refreshAdminUsers: () => Promise<void>;
}

const AdminUserContext = createContext<AdminUserContextType | undefined>(undefined);

export function AdminUserProvider({ children }: { children: ReactNode }) {
  const [adminUsers, setAdminUsers] = useState<AdminUser[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Load admin users from Firebase on mount
  useEffect(() => {
    loadAdminUsers();
  }, []);

  const loadAdminUsers = async () => {
    try {
      setLoading(true);
      setError(null);
      console.log('🔄 Loading admin users from Firebase...');
      
      const adminUsersData = await adminUserService.getAllAdminUsers();
      console.log('✅ Firebase response:', adminUsersData);
      
      // Convert Firebase Timestamps to strings for frontend compatibility
      const convertedAdminUsers = adminUsersData.map(adminUser => ({
        ...adminUser,
        createdAt: adminUser.createdAt ? adminUser.createdAt.toDate().toISOString() : new Date().toISOString(),
        updatedAt: adminUser.updatedAt ? adminUser.updatedAt.toDate().toISOString() : new Date().toISOString(),
        lastLogin: adminUser.lastLogin ? adminUser.lastLogin.toDate().toISOString() : undefined
      })) as any;
      
      console.log('✅ Converted admin users:', convertedAdminUsers);
      setAdminUsers(convertedAdminUsers);
    } catch (err) {
      console.error('❌ Error loading admin users:', err);
      setError('Failed to load admin users');
      
      // Fallback to localStorage if Firebase fails
      console.log('🔄 Falling back to localStorage...');
      const savedAdminUsers = localStorage.getItem('adminUsersList');
      if (savedAdminUsers) {
        try {
          const parsedAdminUsers = JSON.parse(savedAdminUsers);
          console.log('✅ Loaded from localStorage:', parsedAdminUsers);
          setAdminUsers(parsedAdminUsers);
        } catch (parseError) {
          console.error('❌ Error parsing localStorage admin users:', parseError);
        }
      } else {
        console.log('ℹ️ No admin users found in localStorage');
      }
    } finally {
      setLoading(false);
    }
  };

  const addAdminUser = async (adminUserData: Omit<AdminUser, 'id' | 'createdAt' | 'updatedAt'>) => {
    try {
      setError(null);
      console.log('🔄 Adding admin user to Firebase:', adminUserData);
      
      const adminUserId = await adminUserService.createAdminUser(adminUserData);
      console.log('✅ Admin user created with ID:', adminUserId);
      
      // Refresh admin users from Firebase
      console.log('🔄 Refreshing admin users list...');
      await loadAdminUsers();
      console.log('✅ Admin users refreshed after add');
    } catch (err) {
      console.error('❌ Error adding admin user:', err);
      setError('Failed to add admin user');
      throw err;
    }
  };

  const updateAdminUser = async (id: string, adminUserData: Partial<AdminUser>) => {
    try {
      setError(null);
      console.log('Updating admin user in Firebase:', id, adminUserData);
      await adminUserService.updateAdminUser(id, adminUserData);
      console.log('Admin user updated successfully');
      // Refresh admin users from Firebase
      await loadAdminUsers();
      console.log('Admin users refreshed after update');
    } catch (err) {
      console.error('Error updating admin user:', err);
      setError('Failed to update admin user');
      throw err;
    }
  };

  const deleteAdminUser = async (id: string) => {
    try {
      setError(null);
      console.log('Deleting admin user from Firebase:', id);
      await adminUserService.deleteAdminUser(id);
      console.log('Admin user deleted successfully');
      // Refresh admin users from Firebase
      await loadAdminUsers();
      console.log('Admin users refreshed after delete');
    } catch (err) {
      console.error('Error deleting admin user:', err);
      setError('Failed to delete admin user');
      throw err;
    }
  };

  const getAdminUserById = (id: string) => {
    return adminUsers.find(adminUser => adminUser.id === id);
  };

  const refreshAdminUsers = async () => {
    await loadAdminUsers();
  };

  const value = {
    adminUsers,
    loading,
    error,
    addAdminUser,
    updateAdminUser,
    deleteAdminUser,
    getAdminUserById,
    refreshAdminUsers
  };

  return (
    <AdminUserContext.Provider value={value}>
      {children}
    </AdminUserContext.Provider>
  );
}

export function useAdminUsers() {
  const context = useContext(AdminUserContext);
  if (context === undefined) {
    throw new Error('useAdminUsers must be used within an AdminUserProvider');
  }
  return context;
}
