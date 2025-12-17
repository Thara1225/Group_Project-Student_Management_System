"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useCart } from "@/context/CartContext";
import { useCartUI } from "@/context/CartUIContext";
import { useAdminUsers } from "@/context/AdminUserContext";
import { useUsers } from "@/context/UserContext";
import { useProducts } from "@/context/ProductContext";
import { useReviews } from "@/context/ReviewContext";
import { useOrders } from "@/context/OrderContext";
import { useReportGeneration } from "@/hooks/useReportGeneration";
import { getDefaultPermissionsForRole } from "@/lib/firebase-services";
import { reportService } from "@/lib/report-service";

export default function SystemManagementPage() {
  const { totalCount } = useCart();
  const { open } = useCartUI();
  const { adminUsers, loading: adminUsersLoading, addAdminUser, updateAdminUser, deleteAdminUser } = useAdminUsers();
  const { users } = useUsers();
  const { products } = useProducts();
  const { reviews } = useReviews();
  const { orders } = useOrders();
  const { state: reportState, generateSystemReport } = useReportGeneration();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [hasPermission, setHasPermission] = useState(false);
  const [currentAdmin, setCurrentAdmin] = useState<any>(null);
  const [systemStats, setSystemStats] = useState({
    totalUsers: 0,
    totalProducts: 0,
    totalOrders: 0,
    totalReviews: 0,
    systemUptime: '99.9%',
    lastBackup: new Date().toISOString()
  });
  const [showAdminForm, setShowAdminForm] = useState(false);
  const [editingAdmin, setEditingAdmin] = useState<any>(null);
  const [adminFormData, setAdminFormData] = useState({
    adminID: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'admin',
    permissions: getDefaultPermissionsForRole('admin')
  });

  // Check authentication and permissions on component mount
  useEffect(() => {
    const checkAuth = () => {
      const adminAuth = localStorage.getItem('adminAuthenticated');
      if (adminAuth === 'true') {
        setIsAuthenticated(true);
        // Load current admin info and check permissions
        const currentAdminData = localStorage.getItem('currentAdmin');
        if (currentAdminData) {
          const admin = JSON.parse(currentAdminData);
          setCurrentAdmin(admin);
          // Check if admin has system permission
          if (admin.permissions && admin.permissions.system) {
            setHasPermission(true);
            loadSystemStats();
          } else {
            setHasPermission(false);
          }
        }
      } else {
        window.location.href = '/admin';
      }
      setIsLoading(false);
    };
    checkAuth();
  }, []);

  // Load system stats when admin users are loaded
  useEffect(() => {
    console.log('Admin users changed:', adminUsers);
    console.log('Has permission:', hasPermission);
    console.log('Admin users loading:', adminUsersLoading);
    if (hasPermission && adminUsers.length > 0) {
      loadSystemStats();
    }
  }, [adminUsers, hasPermission]);

  // Test Firebase connection
  const testFirebaseConnection = async () => {
    try {
      console.log('🧪 Testing Firebase connection...');
      const testData = {
        adminID: 'test',
        email: 'test@example.com',
        password: 'test123',
        role: 'admin' as const,
        permissions: {
          products: true,
          users: true,
          reviews: true,
          system: true
        }
      };
      
      const result = await addAdminUser(testData);
      console.log('✅ Firebase test successful:', result);
      alert('Firebase connection test successful! Check console for details.');
    } catch (error) {
      console.error('❌ Firebase test failed:', error);
      alert('Firebase connection test failed. Check console for details.');
    }
  };

  // Direct Firebase test (bypassing context)
  const testFirebaseDirectly = async () => {
    try {
      console.log('🧪 Testing Firebase directly...');
      const { adminUserService } = await import('@/lib/firebase-services');
      
      const testData = {
        adminID: 'directtest',
        email: 'directtest@example.com',
        password: 'direct123',
        role: 'admin' as const,
        permissions: {
          products: true,
          users: true,
          reviews: true,
          system: true
        }
      };
      
      console.log('🧪 Creating admin user directly...');
      const adminId = await adminUserService.createAdminUser(testData);
      console.log('✅ Direct Firebase test successful, ID:', adminId);
      
      console.log('🧪 Getting admin users directly...');
      const adminUsers = await adminUserService.getAllAdminUsers();
      console.log('✅ Retrieved admin users:', adminUsers);
      
      alert(`Direct Firebase test successful! Created user with ID: ${adminId}. Check console for details.`);
    } catch (error) {
      console.error('❌ Direct Firebase test failed:', error);
      alert(`Direct Firebase test failed: ${error.message}. Check console for details.`);
    }
  };

  // Reload system stats when context data changes
  useEffect(() => {
    if (hasPermission) {
      loadSystemStats();
    }
  }, [users.length, products.length, reviews.length, orders.length, hasPermission]);

  const loadSystemStats = () => {
    setSystemStats({
      totalUsers: users.length,
      totalProducts: products.length,
      totalOrders: orders.length,
      totalReviews: reviews.length,
      systemUptime: '99.9%',
      lastBackup: new Date().toISOString()
    });
  };


  const handleAdminInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    
    if (name.startsWith('permissions.')) {
      const permissionKey = name.split('.')[1];
      setAdminFormData(prev => ({
        ...prev,
        permissions: {
          ...prev.permissions,
          [permissionKey]: (e.target as HTMLInputElement).checked
        }
      }));
    } else if (name === 'role') {
      // Auto-set permissions based on role
      const defaultPermissions = getDefaultPermissionsForRole(value as any);
      setAdminFormData(prev => ({
        ...prev,
        [name]: value,
        permissions: defaultPermissions
      }));
    } else {
      setAdminFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const validateAdminForm = () => {
    if (!adminFormData.adminID.trim()) {
      alert('Admin ID is required');
      return false;
    }
    if (!adminFormData.email.trim()) {
      alert('Email is required');
      return false;
    }
    if (!adminFormData.password.trim()) {
      alert('Password is required');
      return false;
    }
    if (adminFormData.password !== adminFormData.confirmPassword) {
      alert('Passwords do not match');
      return false;
    }
    if (adminFormData.password.length < 6) {
      alert('Password must be at least 6 characters long');
      return false;
    }
    return true;
  };

  const handleAddAdmin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateAdminForm()) return;

    // Check if adminID or email already exists
    const existingAdmin = adminUsers.find(admin => 
      admin.adminID === adminFormData.adminID || admin.email === adminFormData.email
    );
    
    if (existingAdmin) {
      alert('Admin ID or email already exists');
      return;
    }

    try {
      const newAdminData = {
        adminID: adminFormData.adminID,
        email: adminFormData.email,
        password: adminFormData.password, // In real app, this should be hashed
        role: adminFormData.role as 'admin' | 'system_manager' | 'product_manager' | 'review_manager' | 'delivery_manager' | 'user_logging_manager',
        permissions: adminFormData.permissions
      };

      await addAdminUser(newAdminData);
      
      // Reset form
      setAdminFormData({
        adminID: '',
        email: '',
        password: '',
        confirmPassword: '',
        role: 'admin',
        permissions: getDefaultPermissionsForRole('admin')
      });
      setShowAdminForm(false);
      alert(`Admin user "${adminFormData.adminID}" added successfully! They can now login with their Admin ID and password.`);
    } catch (error) {
      console.error('Error adding admin user:', error);
      alert('Failed to add admin user. Please try again.');
    }
  };

  const handleDeleteAdmin = async (adminId: string) => {
    if (adminId === '1') {
      alert('Cannot delete the default super admin');
      return;
    }
    
    if (confirm('Are you sure you want to delete this admin user?')) {
      try {
        await deleteAdminUser(adminId);
        alert('Admin user deleted successfully!');
      } catch (error) {
        console.error('Error deleting admin user:', error);
        alert('Failed to delete admin user. Please try again.');
      }
    }
  };

  const handleEditAdmin = (admin: any) => {
    setEditingAdmin(admin);
    setAdminFormData({
      adminID: admin.adminID,
      email: admin.email,
      password: '', // Don't show existing password
      confirmPassword: '',
      role: admin.role,
      permissions: { ...admin.permissions }
    });
    setShowAdminForm(true);
  };

  const handleUpdateAdmin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateAdminForm() || !editingAdmin) return;

    // Check if adminID or email already exists (excluding current admin being edited)
    const existingAdmin = adminUsers.find(admin => 
      (admin.adminID === adminFormData.adminID || admin.email === adminFormData.email) && 
      admin.id !== editingAdmin.id
    );

    if (existingAdmin) {
      alert('Admin ID or email already exists. Please choose different credentials.');
      return;
    }

    try {
      const updatedAdminData = {
        adminID: adminFormData.adminID,
        email: adminFormData.email,
        password: adminFormData.password || editingAdmin.password, // Keep existing password if not changed
        role: adminFormData.role as 'admin' | 'system_manager' | 'product_manager' | 'review_manager' | 'delivery_manager' | 'user_logging_manager',
        permissions: adminFormData.permissions
      };

      await updateAdminUser(editingAdmin.id!, updatedAdminData);
      
      // Reset form
      setAdminFormData({
        adminID: '',
        email: '',
        password: '',
        confirmPassword: '',
        role: 'admin',
        permissions: getDefaultPermissionsForRole('admin')
      });
      setEditingAdmin(null);
      setShowAdminForm(false);
      alert(`Admin user "${adminFormData.adminID}" updated successfully!`);
    } catch (error) {
      console.error('Error updating admin user:', error);
      alert('Failed to update admin user. Please try again.');
    }
  };

  const handleCancelEdit = () => {
    setEditingAdmin(null);
    setAdminFormData({
      adminID: '',
      email: '',
      password: '',
      confirmPassword: '',
      role: 'admin',
      permissions: {
        products: true,
        users: true,
        reviews: true,
        system: true
      }
    });
    setShowAdminForm(false);
  };

  const handleBackup = () => {
    // Simulate backup process
    alert('System backup initiated. This may take a few minutes.');
    setSystemStats(prev => ({
      ...prev,
      lastBackup: new Date().toISOString()
    }));
  };

  const handleClearCache = () => {
    if (confirm('Are you sure you want to clear all cache? This action cannot be undone.')) {
      // Clear various localStorage items (except essential ones)
      localStorage.removeItem('adminReviews');
      alert('Cache cleared successfully!');
    }
  };

  const handleResetSystem = () => {
    if (confirm('Are you sure you want to reset the system? This will delete all data except admin accounts.')) {
      if (confirm('This action is irreversible. Type "RESET" to confirm.')) {
        // Reset system data
        localStorage.removeItem('adminProducts');
        localStorage.removeItem('adminUsers');
        localStorage.removeItem('userAccounts');
        localStorage.removeItem('userOrders');
        localStorage.removeItem('adminReviews');
        alert('System reset completed. All data has been cleared.');
        loadSystemStats();
      }
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('adminAuthenticated');
    window.location.href = '/admin';
  };

  const handleGenerateSystemReport = async () => {
    try {
      // Generate activity logs
      const activityLogs = reportService.generateActivityLogs();

      const reportData = {
        systemStats: {
          ...systemStats,
          adminUsers
        },
        activityLogs
      };

      await generateSystemReport(reportData, {
        title: 'System Management Report',
        subtitle: `Generated on ${new Date().toLocaleDateString()} by ${currentAdmin?.adminID || 'Admin'}`,
        includeSummary: true
      });

      if (reportState.success) {
        alert('System report generated and downloaded successfully!');
      }
    } catch (error) {
      console.error('Error generating system report:', error);
      alert('Failed to generate system report. Please try again.');
    }
  };

  // Show loading screen while checking authentication
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  // Show access denied if not authenticated
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Access Denied</h1>
          <p className="text-gray-600 mb-4">You need to be logged in as admin to access this page.</p>
          <Link href="/admin" className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition">
            Go to Admin Login
          </Link>
        </div>
      </div>
    );
  }

  // Show permission denied screen if admin doesn't have system permission
  if (!hasPermission) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto p-8">
          <div className="w-16 h-16 mx-auto mb-4 bg-red-100 rounded-full flex items-center justify-center">
            <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Access Denied</h1>
          <p className="text-gray-600 mb-6">
            You don't have permission to access the System management section.
          </p>
          <div className="space-y-3">
            <Link 
              href="/admin" 
              className="inline-block px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              Back to Admin Dashboard
            </Link>
            <p className="text-sm text-gray-500">
              Contact your administrator if you need access to this section.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation Bar */}
      <nav className="w-full bg-white shadow sticky top-0 z-50">
        <div className="relative px-6 py-4 flex items-center">
          <div className="flex items-center gap-2">
            <Image src="/globe.svg" alt="Logo" width={36} height={36} aria-hidden />
            <span className="text-xl font-bold text-green-700">SMSTORE</span>
          </div>

          <div className="absolute left-1/2 transform -translate-x-1/2 flex gap-6">
            <Link href="/" className="text-green-700 hover:text-green-400 font-medium">Home</Link>
            <Link href="/shop" className="text-green-700 hover:text-green-400 font-medium">Shop</Link>
            <a href="#reviews" className="text-green-700 hover:text-green-400 font-medium">Reviews</a>
            <a href="#about" className="text-green-700 hover:text-green-400 font-medium">About</a>
          </div>

          <div className="ml-auto flex items-center gap-3">
            <button onClick={open} className="relative p-2 bg-white text-green-700 rounded-full border border-green-200 hover:bg-green-50 transition">
              <span className="sr-only">Open cart</span>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden>
                <path d="M3 3h2l.4 2M7 13h10l3-7H6.4M7 13L5.4 5M7 13l-2 8h14M10 21a1 1 0 1 0 0-2 1 1 0 0 0 0 2zm8 0a1 1 0 1 0 0-2 1 1 0 0 0 0 2z" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              {totalCount > 0 && (
                <span className="absolute -bottom-1 -right-1 w-2.5 h-2.5 rounded-full bg-red-500 ring-2 ring-white" aria-hidden></span>
              )}
            </button>
            
            <button
              onClick={handleLogout}
              className="px-4 py-2 bg-red-600 text-white rounded-full font-semibold shadow hover:bg-red-700 transition"
            >
              Sign Out
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-4">
            <Link href="/admin" className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition">
              ← Back to Admin Panel
            </Link>
          </div>
          <h1 className="text-3xl font-bold text-gray-900">System Management</h1>
          <p className="mt-2 text-gray-600">System administration and monitoring</p>
        </div>

        {/* Report Generation Status */}
        {reportState.error && (
          <div className="mb-6 bg-red-50 border border-red-200 rounded-lg p-4">
            <div className="flex items-center">
              <svg className="w-5 h-5 text-red-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
              <p className="text-red-700">{reportState.error}</p>
            </div>
          </div>
        )}

        {reportState.success && (
          <div className="mb-6 bg-green-50 border border-green-200 rounded-lg p-4">
            <div className="flex items-center">
              <svg className="w-5 h-5 text-green-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="text-green-700">System report generated and downloaded successfully!</p>
            </div>
          </div>
        )}

        {/* System Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow">
            <div className="flex items-center">
              <div className="p-2 bg-blue-100 rounded-lg">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
                </svg>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Users</p>
                <p className="text-2xl font-bold text-gray-900">{systemStats.totalUsers}</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <div className="flex items-center">
              <div className="p-2 bg-green-100 rounded-lg">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Products</p>
                <p className="text-2xl font-bold text-gray-900">{systemStats.totalProducts}</p>
              </div>
            </div>
          </div>


          <div className="bg-white p-6 rounded-lg shadow">
            <div className="flex items-center">
              <div className="p-2 bg-orange-100 rounded-lg">
                <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                </svg>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Reviews</p>
                <p className="text-2xl font-bold text-gray-900">{systemStats.totalReviews}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Admin User Management */}
        <div className="bg-white rounded-lg shadow p-6 mb-8">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Admin User Management</h3>
            <div className="flex gap-2">
              <button
                onClick={testFirebaseConnection}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              >
                Test Firebase
              </button>
              <button
                onClick={testFirebaseDirectly}
                className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition"
              >
                Direct Test
              </button>
              <button
                onClick={showAdminForm ? handleCancelEdit : () => setShowAdminForm(true)}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
              >
                {showAdminForm ? 'Cancel' : 'Add New Admin'}
              </button>
            </div>
          </div>

          {/* Add Admin Form */}
          {showAdminForm && (
            <div className="mb-6 p-4 bg-gray-50 rounded-lg">
              <h4 className="text-md font-medium text-gray-900 mb-4">
                {editingAdmin ? 'Edit Admin User' : 'Add New Admin User'}
              </h4>
              <form onSubmit={editingAdmin ? handleUpdateAdmin : handleAddAdmin} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Admin ID</label>
                  <input
                    type="text"
                    name="adminID"
                    value={adminFormData.adminID}
                    onChange={handleAdminInputChange}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 text-black"
                    placeholder="Enter admin ID"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={adminFormData.email}
                    onChange={handleAdminInputChange}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 text-black"
                    placeholder="Enter email"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                  <input
                    type="password"
                    name="password"
                    value={adminFormData.password}
                    onChange={handleAdminInputChange}
                    required={!editingAdmin}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 text-black"
                    placeholder={editingAdmin ? "Leave blank to keep current password" : "Enter password"}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Confirm Password</label>
                  <input
                    type="password"
                    name="confirmPassword"
                    value={adminFormData.confirmPassword}
                    onChange={handleAdminInputChange}
                    required={!editingAdmin}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 text-black"
                    placeholder={editingAdmin ? "Leave blank to keep current password" : "Confirm password"}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Role</label>
                  <select
                    name="role"
                    value={adminFormData.role}
                    onChange={handleAdminInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 text-black"
                  >
                    <option value="admin">Admin</option>
                    <option value="system_manager">System Manager</option>
                    <option value="product_manager">Product Manager</option>
                    <option value="review_manager">Review Manager</option>
                    <option value="delivery_manager">Delivery Manager</option>
                    <option value="user_logging_manager">User Logging Manager</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Permissions</label>
                  <div className="space-y-2">
                    {Object.entries(adminFormData.permissions).map(([key, value]) => (
                      <label key={key} className="flex items-center">
                        <input
                          type="checkbox"
                          name={`permissions.${key}`}
                          checked={value}
                          onChange={handleAdminInputChange}
                          className="mr-2 text-green-600 focus:ring-green-500"
                        />
                        <span className="text-sm text-gray-700 capitalize">{key}</span>
                      </label>
                    ))}
                  </div>
                </div>
                <div className="md:col-span-2">
                  <button
                    type="submit"
                    className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
                  >
                    {editingAdmin ? 'Update Admin User' : 'Add Admin User'}
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Admin Users List */}
          {adminUsersLoading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600 mx-auto mb-4"></div>
              <p className="text-gray-600">Loading admin users...</p>
            </div>
          ) : adminUsers.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-gray-400 mb-4">
                <svg className="mx-auto h-12 w-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No admin users yet</h3>
              <p className="text-gray-500 mb-4">Get started by adding your first admin user</p>
              <button
                onClick={() => setShowAdminForm(true)}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
              >
                Add Admin User
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Admin ID</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Permissions</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Last Login</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {adminUsers.map((admin) => (
                  <tr key={admin.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{admin.adminID}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{admin.email}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        admin.role === 'super_admin' ? 'bg-purple-100 text-purple-800' :
                        admin.role === 'admin' ? 'bg-blue-100 text-blue-800' :
                        'bg-green-100 text-green-800'
                      }`}>
                        {admin.role.replace('_', ' ').toUpperCase()}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex flex-wrap gap-1">
                        {Object.entries(admin.permissions).map(([key, value]) => (
                          value && (
                            <span key={key} className="px-2 py-1 text-xs bg-gray-100 text-gray-800 rounded">
                              {key}
                            </span>
                          )
                        ))}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {admin.lastLogin ? new Date(admin.lastLogin).toLocaleDateString() : 'Never'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleEditAdmin(admin)}
                          className="text-blue-600 hover:text-blue-900"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDeleteAdmin(admin.id)}
                          className="text-red-600 hover:text-red-900"
                          disabled={admin.id === '1'}
                        >
                          {admin.id === '1' ? 'Protected' : 'Delete'}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            </div>
          )}
        </div>

        {/* System Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* System Information */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">System Information</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">System Uptime</span>
                <span className="font-medium text-green-600">{systemStats.systemUptime}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Last Backup</span>
                <span className="font-medium">{new Date(systemStats.lastBackup).toLocaleDateString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Database Status</span>
                <span className="font-medium text-green-600">Online</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Server Status</span>
                <span className="font-medium text-green-600">Running</span>
              </div>
            </div>
          </div>

          {/* System Actions */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">System Actions</h3>
            <div className="space-y-3">
              <button
                onClick={handleGenerateSystemReport}
                disabled={reportState.isGenerating}
                className={`w-full px-4 py-2 rounded-lg transition text-left flex items-center gap-2 ${
                  reportState.isGenerating 
                    ? 'bg-gray-400 cursor-not-allowed' 
                    : 'bg-green-600 hover:bg-green-700 text-white'
                }`}
              >
                {reportState.isGenerating ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    Generating Report...
                  </>
                ) : (
                  <>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    Generate System Report
                  </>
                )}
              </button>
              <button
                onClick={handleBackup}
                className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-left"
              >
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10" />
                  </svg>
                  Create System Backup
                </div>
              </button>
              
              <button
                onClick={handleClearCache}
                className="w-full px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition text-left"
              >
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                  Clear System Cache
                </div>
              </button>
              
              <button
                onClick={loadSystemStats}
                className="w-full px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition text-left"
              >
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                  Refresh Statistics
                </div>
              </button>
              
              <button
                onClick={handleResetSystem}
                className="w-full px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition text-left"
              >
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                  </svg>
                  Reset System (Dangerous)
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
