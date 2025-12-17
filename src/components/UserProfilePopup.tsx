"use client";

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { useOrders } from '@/context/OrderContext';
import { useUserLevel } from '@/context/UserLevelContext';
import UserLevelDisplay from './UserLevelDisplay';

interface UserProfilePopupProps {
  isOpen: boolean;
  onClose: () => void;
  user: {
    id: string;
    name: string;
    email: string;
  };
}

interface Order {
  id: string;
  date: string;
  total: number;
  status: 'pending' | 'payment_pending' | 'payment_completed' | 'admin_approved' | 'preparing' | 'out_for_delivery' | 'delivered' | 'cancelled';
  paymentStatus: 'pending' | 'completed' | 'failed';
  adminApproved: boolean;
  adminApprovedDate?: string;
  items: Array<{
    name: string;
    quantity: number;
    price: number;
  }>;
  paymentMethod: 'card' | 'cod';
}

export default function UserProfilePopup({ isOpen, onClose, user }: UserProfilePopupProps) {
  const { orders: allOrders, getUserOrders, refreshOrders } = useOrders();
  const { getUserLevel, debugUserLevels } = useUserLevel();
  const [userProfile, setUserProfile] = useState({
    name: user.name,
    email: user.email,
    image: '/images.jpeg', // Default profile image
    customerLevel: 'Bronze',
    totalOrders: 0,
    totalSpent: 0
  });
  
  const [orders, setOrders] = useState<Order[]>([]);
  const [activeTab, setActiveTab] = useState<'profile' | 'orders'>('profile');
  const [userLevel, setUserLevel] = useState<any>(null);

  useEffect(() => {
    if (isOpen) {
      console.log('🔍 UserProfilePopup opened for user:', user);
      console.log('🔍 User ID:', user.id);
      console.log('🔍 User UID:', user.uid);
      
      // Refresh orders from Firebase to get latest data
      refreshOrders().then(() => {
        console.log('🔍 Orders refreshed from Firebase');
      }).catch(err => {
        console.error('🔍 Error refreshing orders:', err);
      });
      
      // Load user profile data
      const savedProfile = localStorage.getItem(`userProfile_${user.id}`);
      if (savedProfile) {
        setUserProfile(JSON.parse(savedProfile));
      }

      // Load order history from OrderContext
      console.log('🔍 Loading orders for user ID:', user.id);
      console.log('🔍 All orders available:', allOrders);
      console.log('🔍 All orders with user IDs:', allOrders.map(order => ({ id: order.id, userId: order.userId })));
      
      // Try both user.id and user.uid in case there's a mismatch
      let userOrders = getUserOrders(user.id);
      if (userOrders.length === 0 && user.uid) {
        console.log('🔍 No orders found with user.id, trying user.uid:', user.uid);
        userOrders = getUserOrders(user.uid);
      }
      
      console.log('🔍 User orders found:', userOrders);
      
      // Convert Firebase orders to the format expected by the UI
      const formattedOrders = userOrders.map(order => ({
        id: order.id || '',
        date: order.orderDate ? (order.orderDate.toDate ? order.orderDate.toDate().toISOString() : order.orderDate) : new Date().toISOString(),
        total: order.totalAmount || 0,
        status: order.status || 'pending',
        paymentStatus: order.paymentStatus || 'pending',
        adminApproved: order.adminApproved || false,
        adminApprovedDate: order.adminApprovedDate ? (order.adminApprovedDate.toDate ? order.adminApprovedDate.toDate().toISOString() : order.adminApprovedDate) : undefined,
        items: order.items || [],
        paymentMethod: order.paymentMethod || 'cod'
      }));
      
      setOrders(formattedOrders);
      console.log('🔍 Formatted orders set:', formattedOrders);
      
      // Update user profile statistics based on actual orders
      const totalOrders = userOrders.length;
      const totalSpent = userOrders.reduce((sum, order) => sum + (order.totalAmount || 0), 0);
      
      setUserProfile(prev => ({
        ...prev,
        totalOrders,
        totalSpent
      }));
      
      console.log('🔍 Updated user profile stats:', { totalOrders, totalSpent });
      
      // Refresh user level data
      console.log('🔍 Refreshing user level data...');
      const currentUserData = localStorage.getItem('currentUser');
      if (currentUserData) {
        const currentUser = JSON.parse(currentUserData);
        console.log('🔍 Current user from localStorage:', currentUser);
        
        // Try to get level with different ID formats
        let level = getUserLevel(user.id);
        if (!level && currentUser.uid) {
          level = getUserLevel(currentUser.uid);
        }
        if (!level && currentUser.id) {
          level = getUserLevel(currentUser.id);
        }
        
        setUserLevel(level);
        console.log('🔍 User level set:', level);
      }
    }
  }, [isOpen, user.id, allOrders, getUserOrders, getUserLevel]);

  const getCustomerLevel = (totalSpent: number) => {
    if (totalSpent >= 10000) return { level: 'Diamond', color: 'text-purple-600', bgColor: 'bg-purple-100' };
    if (totalSpent >= 5000) return { level: 'Gold', color: 'text-yellow-600', bgColor: 'bg-yellow-100' };
    if (totalSpent >= 2000) return { level: 'Silver', color: 'text-gray-600', bgColor: 'bg-gray-100' };
    return { level: 'Bronze', color: 'text-orange-600', bgColor: 'bg-orange-100' };
  };

  const customerLevel = getCustomerLevel(userProfile.totalSpent);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        alert('Please select a valid image file');
        return;
      }
      
      if (file.size > 2 * 1024 * 1024) {
        alert('Image size should be less than 2MB');
        return;
      }
      
      const reader = new FileReader();
      reader.onload = (e) => {
        const newProfile = { ...userProfile, image: e.target?.result as string };
        setUserProfile(newProfile);
        localStorage.setItem(`userProfile_${user.id}`, JSON.stringify(newProfile));
      };
      reader.readAsDataURL(file);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-gray-900">User Profile</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-gray-200">
          <button
            onClick={() => setActiveTab('profile')}
            className={`flex-1 px-6 py-3 text-sm font-medium ${
              activeTab === 'profile'
                ? 'text-green-600 border-b-2 border-green-600 bg-green-50'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Profile
          </button>
          <button
            onClick={() => setActiveTab('orders')}
            className={`flex-1 px-6 py-3 text-sm font-medium ${
              activeTab === 'orders'
                ? 'text-green-600 border-b-2 border-green-600 bg-green-50'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Your Orders
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[60vh]">
          {activeTab === 'profile' ? (
            <div className="space-y-6">
              {/* Profile Image */}
              <div className="flex flex-col items-center">
                <div className="relative">
                  <Image
                    src={userProfile.image}
                    alt="Profile"
                    width={120}
                    height={120}
                    className="rounded-full object-cover border-4 border-gray-200"
                  />
                  <label className="absolute bottom-0 right-0 bg-green-600 text-white rounded-full p-2 cursor-pointer hover:bg-green-700 transition">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                  </label>
                </div>
                <p className="text-sm text-gray-500 mt-2">Click + to change photo</p>
              </div>

              {/* User Info */}
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                  <p className="text-lg font-semibold text-gray-900">{userProfile.name}</p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                  <p className="text-gray-900">{userProfile.email}</p>
                </div>

                {/* User Level System */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="block text-sm font-medium text-gray-700">Customer Level</label>
                    <div className="flex gap-2">
                      <button
                        onClick={() => {
                          console.log('🔍 Manual level refresh triggered');
                          const currentUserData = localStorage.getItem('currentUser');
                          if (currentUserData) {
                            const currentUser = JSON.parse(currentUserData);
                            let level = getUserLevel(user.id);
                            if (!level && currentUser.uid) {
                              level = getUserLevel(currentUser.uid);
                            }
                            if (!level && currentUser.id) {
                              level = getUserLevel(currentUser.id);
                            }
                            setUserLevel(level);
                            console.log('🔍 Level refreshed:', level);
                          }
                        }}
                        className="text-xs text-blue-600 hover:text-blue-800 flex items-center gap-1"
                      >
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                        </svg>
                        Refresh
                      </button>
                      <button
                        onClick={debugUserLevels}
                        className="text-xs text-green-600 hover:text-green-800 flex items-center gap-1"
                      >
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        Debug
                      </button>
                    </div>
                  </div>
                  <UserLevelDisplay userId={user.id} compact={false} />
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-sm text-gray-600">Total Orders</p>
                    <p className="text-2xl font-bold text-gray-900">{userProfile.totalOrders}</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-sm text-gray-600">Total Spent</p>
                    <p className="text-2xl font-bold text-gray-900">Rs {userProfile.totalSpent.toFixed(2)}</p>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Order History</h3>
                <button
                  onClick={() => {
                    refreshOrders().then(() => {
                      console.log('🔍 Manual refresh completed');
                      // Reload orders after refresh
                      const userOrders = getUserOrders(user.id || user.uid);
                      const formattedOrders = userOrders.map(order => ({
                        id: order.id || '',
                        date: order.orderDate ? (order.orderDate.toDate ? order.orderDate.toDate().toISOString() : order.orderDate) : new Date().toISOString(),
                        total: order.totalAmount || 0,
                        status: order.status || 'pending',
                        paymentStatus: order.paymentStatus || 'pending',
                        adminApproved: order.adminApproved || false,
                        adminApprovedDate: order.adminApprovedDate ? (order.adminApprovedDate.toDate ? order.adminApprovedDate.toDate().toISOString() : order.adminApprovedDate) : undefined,
                        items: order.items || [],
                        paymentMethod: order.paymentMethod || 'cod'
                      }));
                      setOrders(formattedOrders);
                    });
                  }}
                  className="flex items-center gap-2 px-3 py-1.5 text-sm text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded-md transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                  Refresh
                </button>
              </div>
              
              {orders.length === 0 ? (
                <div className="text-center py-8">
                  <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                  <h3 className="mt-2 text-sm font-medium text-gray-900">No orders yet</h3>
                  <p className="mt-1 text-sm text-gray-500">Start shopping to see your orders here.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {orders.map((order) => (
                    <div key={order.id} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <p className="font-medium text-gray-900">Order #{order.id}</p>
                          <p className="text-sm text-gray-500">{new Date(order.date).toLocaleDateString()}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-gray-900">Rs {order.total.toFixed(2)}</p>
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            order.status === 'delivered' ? 'bg-emerald-100 text-emerald-800' :
                            order.status === 'admin_approved' ? 'bg-green-100 text-green-800' :
                            order.status === 'preparing' ? 'bg-indigo-100 text-indigo-800' :
                            order.status === 'out_for_delivery' ? 'bg-purple-100 text-purple-800' :
                            order.status === 'payment_completed' ? 'bg-blue-100 text-blue-800' :
                            order.status === 'payment_pending' ? 'bg-orange-100 text-orange-800' :
                            order.status === 'cancelled' ? 'bg-red-100 text-red-800' :
                            'bg-yellow-100 text-yellow-800'
                          }`}>
                            {order.status.replace('_', ' ').toUpperCase()}
                          </span>
                        </div>
                      </div>
                      
                      {/* Payment Status */}
                      <div className="mb-2">
                        <div className="flex items-center gap-2 text-sm">
                          <span className="text-gray-600">Payment:</span>
                          <span className={`font-medium ${
                            order.paymentStatus === 'completed' ? 'text-green-600' : 
                            order.paymentStatus === 'failed' ? 'text-red-600' : 'text-yellow-600'
                          }`}>
                            {order.paymentStatus?.toUpperCase() || 'PENDING'}
                          </span>
                          <span className="text-gray-400">•</span>
                          <span className="text-gray-600">{order.paymentMethod?.toUpperCase() || 'N/A'}</span>
                        </div>
                      </div>
                      
                      {/* Admin Approval Status */}
                      {order.adminApproved && (
                        <div className="mb-2 p-2 bg-green-50 border border-green-200 rounded-md">
                          <div className="flex items-center gap-2">
                            <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                            <span className="text-sm font-medium text-green-800">
                              Order Approved by Admin
                            </span>
                          </div>
                          {order.adminApprovedDate && (
                            <p className="text-xs text-green-600 mt-1">
                              Approved on {new Date(order.adminApprovedDate).toLocaleDateString()}
                            </p>
                          )}
                        </div>
                      )}
                      
                      {/* Order Items */}
                      <div className="mt-2">
                        <p className="text-sm text-gray-600">
                          {order.items.length} item{order.items.length !== 1 ? 's' : ''}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex justify-between p-6 border-t border-gray-200 bg-gray-50">
          <button
            onClick={() => setActiveTab(activeTab === 'profile' ? 'orders' : 'profile')}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 transition"
          >
            {activeTab === 'profile' ? 'View Orders' : 'View Profile'}
          </button>
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-white bg-green-600 rounded-md hover:bg-green-700 transition"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
