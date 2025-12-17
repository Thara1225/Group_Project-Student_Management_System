"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useCart } from "@/context/CartContext";
import { useCartUI } from "@/context/CartUIContext";
import { useAdminUsers } from "@/context/AdminUserContext";
import { useOrders } from "@/context/OrderContext";
import { notificationService } from "@/lib/notification-service";

export default function AdminPage() {
  const { totalCount } = useCart();
  const { open } = useCartUI();
  const { adminUsers, loading: adminUsersLoading } = useAdminUsers();
  const { orders, loading: ordersLoading, deleteOrder, updateOrderStatus, updateDeliveryStep } = useOrders();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [showApprovedOrders, setShowApprovedOrders] = useState(false);
  const [showDeclinedOrders, setShowDeclinedOrders] = useState(false);
  const [deliverySteps, setDeliverySteps] = useState<{[orderId: string]: number}>({});
  const [adminData, setAdminData] = useState({
    adminId: '',
    adminPassword: ''
  });
  const [currentAdmin, setCurrentAdmin] = useState<any>(null);

  // Check authentication on component mount
  useEffect(() => {
    const checkAuth = () => {
      const adminAuth = localStorage.getItem('adminAuthenticated');
      if (adminAuth === 'true') {
        setIsAuthenticated(true);
        // Load current admin info
        const currentAdminData = localStorage.getItem('currentAdmin');
        if (currentAdminData) {
          const admin = JSON.parse(currentAdminData);
          // Ensure admin has full permissions
          if (admin.adminID === 'admin') {
            admin.permissions = {
              products: true,
              users: true,
              reviews: true,
              system: true
            };
            setCurrentAdmin(admin);
            localStorage.setItem('currentAdmin', JSON.stringify(admin));
          } else {
            setCurrentAdmin(admin);
          }
        }
      }
      setIsLoading(false);
    };
    checkAuth();
  }, []);

  // Load delivery steps from orders when orders change
  useEffect(() => {
    if (orders.length > 0) {
      const steps: {[orderId: string]: number} = {};
      orders.forEach(order => {
        if (order.status === 'out_for_delivery' || order.status === 'delivered') {
          // Determine delivery step based on order status and any stored delivery data
          if (order.status === 'delivered') {
            steps[order.id] = 3; // All steps completed
          } else if (order.status === 'out_for_delivery') {
            // Check if we have delivery progress data in the order
            steps[order.id] = order.deliveryStep || 1; // Default to step 1 if no specific step stored
          }
        }
      });
      setDeliverySteps(steps);
      console.log('📦 Loaded delivery steps from orders:', steps);
    }
  }, [orders]);

  // Log all orders data whenever orders change
  useEffect(() => {
    console.log('🚀 ALL ORDERS DATA UPDATED:', {
      ordersArray: orders,
      totalOrdersCount: orders.length,
      ordersLoading: ordersLoading,
      ordersByStatus: orders.reduce((acc, order) => {
        acc[order.status] = (acc[order.status] || 0) + 1;
        return acc;
      }, {} as {[key: string]: number}),
      ordersByAdminApproval: orders.reduce((acc, order) => {
        const key = order.adminApproved ? 'approved' : 'pending';
        acc[key] = (acc[key] || 0) + 1;
        return acc;
      }, {} as {[key: string]: number}),
      sampleOrderStructure: orders.length > 0 ? {
        id: orders[0].id,
        status: orders[0].status,
        adminApproved: orders[0].adminApproved,
        total: orders[0].total,
        date: orders[0].date,
        customerInfo: orders[0].shippingAddress ? {
          name: `${orders[0].shippingAddress.firstName} ${orders[0].shippingAddress.lastName}`,
          email: orders[0].shippingAddress.email
        } : 'No shipping address',
        itemsCount: orders[0].items?.length || 0,
        allOrderProperties: Object.keys(orders[0])
      } : 'No orders available'
    });
  }, [orders, ordersLoading]);

  const handleAdminInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setAdminData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleAdminSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Wait for admin users to load if still loading
    if (adminUsersLoading) {
      alert('Please wait while admin users are loading...');
      return;
    }
    
    // Check for admin/admin1234 credentials first
    if (adminData.adminId === 'admin' && adminData.adminPassword === 'admin1234') {
      // Create admin with full permissions
      const admin = {
        id: '1',
        adminID: 'admin',
        email: 'admin@smstore.com',
        role: 'super_admin',
        permissions: {
          products: true,
          users: true,
          reviews: true,
          system: true
        }
      };
      
      // Store current admin info
      localStorage.setItem('currentAdmin', JSON.stringify(admin));
      
      // Successful admin login
      localStorage.setItem('adminAuthenticated', 'true');
      setIsAuthenticated(true);
      alert(`Welcome back, ${admin.adminID}!`);
      // Clear the form
      setAdminData({ adminId: '', adminPassword: '' });
      return;
    }
    
    // Check admin credentials against Firebase admin users
    const admin = adminUsers.find((adminUser: any) => 
      adminUser.adminID === adminData.adminId && adminUser.password === adminData.adminPassword
    );
    
    if (admin) {
      // Store current admin info (no need to update Firebase lastLogin here as it's handled by the context)
      localStorage.setItem('currentAdmin', JSON.stringify({
        id: admin.id,
        adminID: admin.adminID,
        email: admin.email,
        role: admin.role,
        permissions: admin.permissions
      }));
      
      // Successful admin login
      localStorage.setItem('adminAuthenticated', 'true');
      setIsAuthenticated(true);
      setCurrentAdmin(admin);
      alert(`Welcome back, ${admin.adminID}!`);
      // Clear the form
      setAdminData({ adminId: '', adminPassword: '' });
    } else {
      // Wrong credentials
      alert('Invalid Admin ID or password. Please check your credentials.');
      // Clear the password field
      setAdminData(prev => ({ ...prev, adminPassword: '' }));
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('adminAuthenticated');
    localStorage.removeItem('currentAdmin');
    setIsAuthenticated(false);
    alert('Admin signed out successfully!');
  };

  const handleDeleteDeclinedOrder = async (orderId: string, customerEmail: string) => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this declined order? This will notify the customer about the cancellation and refund.'
    );
    
    if (confirmDelete) {
      try {
        // Delete the order using the OrderContext
        await deleteOrder(orderId);
        
        // Send refund notification to customer
        await notificationService.createNotification({
          userEmail: customerEmail,
          type: 'refund_processed',
          title: 'Order Cancelled - Refund Processing',
          message: `Your order #${orderId.slice(-8)} has been cancelled and your funds will be refunded within 3-5 business days. If you have any questions, please contact customer support.`,
          orderId,
          isRead: false
        });
        
        alert('Order deleted successfully and customer has been notified about the refund.');
      } catch (error) {
        console.error('Error deleting order:', error);
        alert('Failed to delete order. Please try again.');
      }
    }
  };

  const generateTrackingCode = () => {
    return 'WM' + Math.random().toString(36).substring(2, 15).toUpperCase();
  };

  const handlePackageDispatched = async (orderId: string, customerEmail: string) => {
    try {
      console.log('🚚 Starting package dispatch process for:', { orderId, customerEmail });
      
      // Check if customer is currently logged in with this email
      const currentUserData = localStorage.getItem('currentUser');
      if (currentUserData) {
        const currentUser = JSON.parse(currentUserData);
        console.log('👤 Currently logged in customer email:', currentUser.email);
        console.log('📧 Order customer email:', customerEmail);
        console.log('✅ Email match:', currentUser.email === customerEmail ? 'YES' : 'NO');
        
        if (currentUser.email !== customerEmail) {
          console.warn('⚠️ EMAIL MISMATCH: Logged in customer email does not match order email!');
        }
      } else {
        console.log('❌ No customer currently logged in');
      }
      
      const trackingCode = generateTrackingCode();
      console.log('📦 Generated tracking code:', trackingCode);
      
      // Update order status
      console.log('🔄 Updating order status to out_for_delivery...');
      await updateOrderStatus(orderId, 'out_for_delivery');
      console.log('✅ Order status updated successfully');
      
      // Update delivery step in database
      console.log('📈 Updating delivery step to 1 in database...');
      await updateDeliveryStep(orderId, 1);
      console.log('✅ Delivery step updated to 1 in database');
      
      // Update local state
      setDeliverySteps(prev => ({ ...prev, [orderId]: 1 }));
      
      // Send notification to customer
      console.log('📧 Sending notification to customer...');
      const notificationData = {
        userEmail: customerEmail,
        type: 'general' as const,
        title: '📦 Order Dispatched from Warehouse',
        message: `Great news! Your order #${orderId.slice(-8)} has been dispatched from our warehouse. Tracking Code: ${trackingCode}. Your package is now on its way to the delivery service.`,
        orderId,
        isRead: false
      };
      console.log('📧 Notification data being sent:', notificationData);
      
      const notificationId = await notificationService.createNotification(notificationData);
      console.log('✅ Notification created with ID:', notificationId);
      
      // Double-check by trying to fetch notifications for this email
      console.log('🔍 Verifying notification was created - fetching notifications for:', customerEmail);
      try {
        const notifications = await notificationService.getNotificationsByEmail(customerEmail);
        console.log('📋 All notifications for this email:', notifications);
        const recentNotification = notifications.find(n => n.orderId === orderId && n.title.includes('Dispatched'));
        console.log('🔍 Recent dispatch notification found:', recentNotification ? 'YES' : 'NO');
      } catch (fetchError) {
        console.error('❌ Error fetching notifications for verification:', fetchError);
      }
      
      alert(`Order marked as dispatched. Customer notified with tracking code: ${trackingCode}`);
    } catch (error) {
      console.error('❌ Error in handlePackageDispatched:', error);
      alert('Failed to update order status or send notification. Please try again.');
    }
  };

  const handleInTransit = async (orderId: string, customerEmail: string) => {
    try {
      console.log('🚛 Starting in transit process for:', { orderId, customerEmail });
      
      // Check if customer is currently logged in with this email
      const currentUserData = localStorage.getItem('currentUser');
      if (currentUserData) {
        const currentUser = JSON.parse(currentUserData);
        console.log('👤 Currently logged in customer email:', currentUser.email);
        console.log('📧 Order customer email:', customerEmail);
        console.log('✅ Email match:', currentUser.email === customerEmail ? 'YES' : 'NO');
      }
      
      const trackingCode = generateTrackingCode();
      console.log('📦 Generated tracking code:', trackingCode);
      
      // Update delivery step in database
      console.log('📈 Updating delivery step to 2 in database...');
      await updateDeliveryStep(orderId, 2);
      console.log('✅ Delivery step updated to 2 in database');
      
      // Update local state
      setDeliverySteps(prev => ({ ...prev, [orderId]: 2 }));
      
      // Send notification to customer (keeping status as out_for_delivery)
      console.log('📧 Sending in transit notification to customer...');
      const notificationData = {
        userEmail: customerEmail,
        type: 'general' as const,
        title: '🚛 Package In Transit',
        message: `Your order #${orderId.slice(-8)} is now in transit with our delivery partner. Tracking Code: ${trackingCode}. Expected delivery within 24-48 hours.`,
        orderId,
        isRead: false
      };
      console.log('📧 Notification data being sent:', notificationData);
      
      const notificationId = await notificationService.createNotification(notificationData);
      console.log('✅ In transit notification created with ID:', notificationId);
      
      alert(`Order marked as in transit. Customer notified with tracking code: ${trackingCode}`);
    } catch (error) {
      console.error('❌ Error in handleInTransit:', error);
      alert('Failed to update delivery status or send notification. Please try again.');
    }
  };

  const handleDelivered = async (orderId: string, customerEmail: string) => {
    try {
      console.log('📦 Starting delivery completion process for:', { orderId, customerEmail });
      
      // Check if customer is currently logged in with this email
      const currentUserData = localStorage.getItem('currentUser');
      if (currentUserData) {
        const currentUser = JSON.parse(currentUserData);
        console.log('👤 Currently logged in customer email:', currentUser.email);
        console.log('📧 Order customer email:', customerEmail);
        console.log('✅ Email match:', currentUser.email === customerEmail ? 'YES' : 'NO');
      }
      
      const trackingCode = generateTrackingCode();
      console.log('📦 Generated tracking code:', trackingCode);
      
      // Update order status to delivered
      console.log('🔄 Updating order status to delivered...');
      await updateOrderStatus(orderId, 'delivered');
      console.log('✅ Order status updated to delivered');
      
      // Update delivery step in database
      console.log('📈 Updating delivery step to 3 in database...');
      await updateDeliveryStep(orderId, 3);
      console.log('✅ Delivery step updated to 3 (completed) in database');
      
      // Update local state
      setDeliverySteps(prev => ({ ...prev, [orderId]: 3 }));
      
      // Send notification to customer
      console.log('📧 Sending delivery completion notification to customer...');
      const notificationData = {
        userEmail: customerEmail,
        type: 'general' as const,
        title: '🎉 Package Delivered Successfully!',
        message: `Congratulations! Your order #${orderId.slice(-8)} has been successfully delivered. Tracking Code: ${trackingCode}. Thank you for shopping with us!`,
        orderId,
        isRead: false
      };
      console.log('📧 Notification data being sent:', notificationData);
      
      const notificationId = await notificationService.createNotification(notificationData);
      console.log('✅ Delivery notification created with ID:', notificationId);
      
      alert(`Order marked as delivered. Customer notified with final tracking code: ${trackingCode}`);
    } catch (error) {
      console.error('❌ Error in handleDelivered:', error);
      alert('Failed to update order status or send notification. Please try again.');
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

  // Show login form if not authenticated
  if (!isAuthenticated) {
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
              
              <Link href="/signin" className="px-4 py-2 bg-green-600 text-white rounded-full font-semibold shadow hover:bg-green-700 transition">Sign In</Link>
            </div>
          </div>
        </nav>

        {/* Admin Login Form */}
        <div className="flex min-h-screen items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
          <div className="max-w-md w-full space-y-8">
            <div>
              <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
                Admin Sign In
              </h2>
              <p className="mt-2 text-center text-sm text-gray-600">
                Enter your admin credentials to access the admin panel
              </p>
            </div>
            <form className="mt-8 space-y-6" onSubmit={handleAdminSubmit}>
              <div className="rounded-md shadow-sm -space-y-px">
                <div>
                  <label htmlFor="adminId" className="sr-only">Admin ID</label>
                  <input
                    id="adminId"
                    name="adminId"
                    type="text"
                    required
                    value={adminData.adminId}
                    onChange={handleAdminInputChange}
                    className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-t-md focus:outline-none focus:ring-green-500 focus:border-green-500 focus:z-10 sm:text-sm"
                    placeholder="Admin ID"
                  />
                </div>
                <div>
                  <label htmlFor="adminPassword" className="sr-only">Admin Password</label>
                  <input
                    id="adminPassword"
                    name="adminPassword"
                    type="password"
                    required
                    value={adminData.adminPassword}
                    onChange={handleAdminInputChange}
                    className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-b-md focus:outline-none focus:ring-green-500 focus:border-green-500 focus:z-10 sm:text-sm"
                    placeholder="Admin Password"
                  />
                </div>
              </div>

              <div className="space-y-3">
                <button
                  type="submit"
                  className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
                >
                  Sign In to Admin Panel
                </button>
                
                <Link
                  href="/signin"
                  className="group relative w-full flex justify-center py-2 px-4 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
                >
                  ← Back to Sign In
                </Link>
              </div>
            </form>
          </div>
        </div>
      </div>
    );
  }

  // Show admin panel if authenticated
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

      {/* Admin Panel Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Admin Panel</h1>
          <p className="mt-2 text-gray-600">
            Welcome to the admin panel, {currentAdmin?.adminID || 'Admin'}! 
            {currentAdmin?.role && (
              <span className="ml-2 px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800">
                {currentAdmin.role.replace('_', ' ').toUpperCase()}
              </span>
            )}
          </p>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Admin Dashboard</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Products Section */}
            <Link href="/admin/products" className="bg-green-50 p-6 rounded-lg hover:bg-green-100 transition-colors text-left group block">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 bg-green-100 rounded-lg">
                  <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                  </svg>
                </div>
                <h3 className="text-xl font-medium text-green-800 group-hover:text-green-900">Products</h3>
              </div>
              <p className="text-green-600 group-hover:text-green-700">Manage your store products</p>
            </Link>
            
            {/* Users Section */}
            <Link href="/admin/users" className="bg-blue-50 p-6 rounded-lg hover:bg-blue-100 transition-colors text-left group block">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-medium text-blue-800 group-hover:text-blue-900">Users</h3>
              </div>
              <p className="text-blue-600 group-hover:text-blue-700">View and manage user accounts</p>
            </Link>
            
            
            {/* Reviews Section */}
            <Link href="/admin/reviews" className="bg-orange-50 p-6 rounded-lg hover:bg-orange-100 transition-colors text-left group block">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 bg-orange-100 rounded-lg">
                  <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                  </svg>
                </div>
                <h3 className="text-xl font-medium text-orange-800 group-hover:text-orange-900">Reviews</h3>
              </div>
              <p className="text-orange-600 group-hover:text-orange-700">Manage customer reviews and ratings</p>
            </Link>
            
            {/* Orders Section */}
            <Link href="/admin/orders" className="bg-orange-50 p-6 rounded-lg hover:bg-orange-100 transition-colors text-left group block">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 bg-orange-100 rounded-lg">
                  <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                  </svg>
                </div>
                <h3 className="text-xl font-medium text-orange-800 group-hover:text-orange-900">Orders</h3>
              </div>
              <p className="text-orange-600 group-hover:text-orange-700">View and manage customer orders</p>
            </Link>
            
            {/* System Section */}
            <Link href="/admin/system" className="bg-purple-50 p-6 rounded-lg hover:bg-purple-100 transition-colors text-left group block">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-medium text-purple-800 group-hover:text-purple-900">System</h3>
              </div>
              <p className="text-purple-600 group-hover:text-purple-700">System settings and administration</p>
            </Link>
            
          </div>

          {/* Order Status Cards */}
          <div className="mt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Order Status Overview</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Approved Orders Card */}
              <div 
                onClick={() => {
                  if (showApprovedOrders) {
                    setShowApprovedOrders(false);
                  } else {
                    setShowApprovedOrders(true);
                    setShowDeclinedOrders(false);
                  }
                }}
                className="bg-green-50 p-6 rounded-lg hover:bg-green-100 transition-colors cursor-pointer group"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-green-100 rounded-lg">
                      <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <h3 className="text-xl font-medium text-green-800 group-hover:text-green-900">Approved Orders</h3>
                  </div>
                  <span className="bg-green-600 text-white px-3 py-1 rounded-full text-lg font-bold">
                    {orders.filter(order => order.adminApproved === true && (order.status === 'admin_approved' || order.status === 'preparing' || order.status === 'out_for_delivery' || order.status === 'delivered')).length}
                  </span>
                </div>
                <p className="text-green-600 group-hover:text-green-700">Click to view approved orders</p>
                <div className="mt-2 flex items-center text-sm text-green-500">
                  <svg className={`w-4 h-4 mr-1 transform transition-transform ${showApprovedOrders ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                  {showApprovedOrders ? 'Hide' : 'Show'} Details
                </div>
              </div>

              {/* Declined Orders Card */}
              <div 
                onClick={() => {
                  if (showDeclinedOrders) {
                    setShowDeclinedOrders(false);
                  } else {
                    setShowDeclinedOrders(true);
                    setShowApprovedOrders(false);
                  }
                }}
                className="bg-red-50 p-6 rounded-lg hover:bg-red-100 transition-colors cursor-pointer group"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-red-100 rounded-lg">
                      <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </div>
                    <h3 className="text-xl font-medium text-red-800 group-hover:text-red-900">Declined Orders</h3>
                  </div>
                  <span className="bg-red-600 text-white px-3 py-1 rounded-full text-lg font-bold">
                    {orders.filter(order => order.adminApproved === false && order.status === 'cancelled').length}
                  </span>
                </div>
                <p className="text-red-600 group-hover:text-red-700">Click to view declined orders</p>
                <div className="mt-2 flex items-center text-sm text-red-500">
                  <svg className={`w-4 h-4 mr-1 transform transition-transform ${showDeclinedOrders ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                  {showDeclinedOrders ? 'Hide' : 'Show'} Details
                </div>
              </div>
            </div>
          </div>

          {/* Approved Orders Table */}
          {showApprovedOrders && (() => {
            console.log('🔍 APPROVED ORDERS TABLE - All Orders Data:', orders);
            console.log('📊 Total Orders Count:', orders.length);
            
            const approvedOrders = orders.filter(order => order.adminApproved === true && (order.status === 'admin_approved' || order.status === 'preparing' || order.status === 'out_for_delivery' || order.status === 'delivered'));
            
            console.log('✅ Filtered Approved Orders:', approvedOrders);
            console.log('📈 Approved Orders Count:', approvedOrders.length);
            console.log('🏷️ Approved Orders Status Breakdown:', approvedOrders.reduce((acc, order) => {
              acc[order.status] = (acc[order.status] || 0) + 1;
              return acc;
            }, {}));

            return (
              <div className="mt-6 bg-white rounded-lg shadow overflow-hidden">
                <div className="px-6 py-4 bg-green-50 border-b border-green-200">
                  <h3 className="text-lg font-medium text-green-800">Approved Orders</h3>
                </div>
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Order ID</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Customer</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {approvedOrders.map((order, index) => {
                        console.log(`📦 Rendering Order ${index + 1}:`, {
                          id: order.id,
                          customer: `${order.shippingAddress.firstName} ${order.shippingAddress.lastName}`,
                          email: order.shippingAddress.email,
                          date: order.date,
                          total: order.total,
                          status: order.status,
                          adminApproved: order.adminApproved,
                          deliveryStep: deliverySteps[order.id] || 0,
                          items: order.items,
                          shippingAddress: order.shippingAddress
                        });
                        
                        return (
                        <tr key={order.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                            #{order.id.substring(0, 8)}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            <div>
                              <div className="font-medium">{order.shippingAddress.firstName} {order.shippingAddress.lastName}</div>
                              <div className="text-gray-500">{order.shippingAddress.email}</div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {new Date(order.date).toLocaleDateString()}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                            ${order.total.toFixed(2)}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                              Approved
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                            {order.status === 'admin_approved' ? (
                              <span className="px-3 py-1 bg-yellow-100 text-yellow-800 text-xs rounded-full font-medium">
                                Awaiting Customer Confirmation
                              </span>
                            ) : order.status === 'preparing' ? (
                              <div className="flex flex-col gap-2">
                                <button
                                  onClick={() => handlePackageDispatched(order.id, order.shippingAddress.email)}
                                  className="px-3 py-1 bg-blue-600 text-white text-xs rounded hover:bg-blue-700 transition-colors"
                                >
                                  Dispatch Package
                                </button>
                                <button
                                  disabled
                                  className="px-3 py-1 bg-gray-300 text-gray-500 text-xs rounded cursor-not-allowed"
                                >
                                  In Transit
                                </button>
                                <button
                                  disabled
                                  className="px-3 py-1 bg-gray-300 text-gray-500 text-xs rounded cursor-not-allowed"
                                >
                                  Delivered
                                </button>
                              </div>
                            ) : order.status === 'out_for_delivery' ? (
                              <div className="flex flex-col gap-2">
                                {deliverySteps[order.id] >= 1 ? (
                                  <>
                                    <span className="px-3 py-1 bg-green-100 text-green-800 text-xs rounded font-medium">
                                      ✅ Package Dispatched
                                    </span>
                                    {deliverySteps[order.id] >= 2 ? (
                                      <>
                                        <span className="px-3 py-1 bg-green-100 text-green-800 text-xs rounded font-medium">
                                          ✅ In Transit
                                        </span>
                                        <button
                                          onClick={() => handleDelivered(order.id, order.shippingAddress.email)}
                                          className="px-3 py-1 bg-purple-600 text-white text-xs rounded hover:bg-purple-700 transition-colors"
                                        >
                                          Mark Delivered
                                        </button>
                                      </>
                                    ) : (
                                      <>
                                        <button
                                          onClick={() => handleInTransit(order.id, order.shippingAddress.email)}
                                          className="px-3 py-1 bg-orange-600 text-white text-xs rounded hover:bg-orange-700 transition-colors"
                                        >
                                          Mark In Transit
                                        </button>
                                        <button
                                          disabled
                                          className="px-3 py-1 bg-gray-300 text-gray-500 text-xs rounded cursor-not-allowed"
                                        >
                                          Mark Delivered
                                        </button>
                                      </>
                                    )}
                                  </>
                                ) : (
                                  <>
                                    <button
                                      onClick={() => handlePackageDispatched(order.id, order.shippingAddress.email)}
                                      className="px-3 py-1 bg-blue-600 text-white text-xs rounded hover:bg-blue-700 transition-colors"
                                    >
                                      Dispatch Package
                                    </button>
                                    <button
                                      disabled
                                      className="px-3 py-1 bg-gray-300 text-gray-500 text-xs rounded cursor-not-allowed"
                                    >
                                      Mark In Transit
                                    </button>
                                    <button
                                      disabled
                                      className="px-3 py-1 bg-gray-300 text-gray-500 text-xs rounded cursor-not-allowed"
                                    >
                                      Mark Delivered
                                    </button>
                                  </>
                                )}
                              </div>
                            ) : order.status === 'delivered' ? (
                              <div className="flex flex-col gap-2">
                                <span className="px-3 py-1 bg-green-100 text-green-800 text-xs rounded font-medium">
                                  ✅ Package Dispatched
                                </span>
                                <span className="px-3 py-1 bg-green-100 text-green-800 text-xs rounded font-medium">
                                  ✅ In Transit
                                </span>
                                <span className="px-3 py-1 bg-green-100 text-green-800 text-xs rounded font-medium">
                                  ✅ Delivered
                                </span>
                              </div>
                            ) : (
                              <span className="px-3 py-1 bg-gray-100 text-gray-800 text-xs rounded-full font-medium">
                                Unknown Status
                              </span>
                            )}
                          </td>
                        </tr>
                      );
                      })}
                    </tbody>
                  </table>
                  {approvedOrders.length === 0 && (
                    <div className="text-center py-8 text-gray-500">
                      No approved orders found
                    </div>
                  )}
                </div>
              </div>
            );
          })()}

          {/* Declined Orders Table */}
          {showDeclinedOrders && (
            <div className="mt-6 bg-white rounded-lg shadow overflow-hidden">
              <div className="px-6 py-4 bg-red-50 border-b border-red-200">
                <h3 className="text-lg font-medium text-red-800">Declined Orders</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Order ID</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Customer</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {orders
                      .filter(order => order.adminApproved === false && order.status === 'cancelled')
                      .map((order) => (
                        <tr key={order.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                            #{order.id.substring(0, 8)}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            <div>
                              <div className="font-medium">{order.shippingAddress.firstName} {order.shippingAddress.lastName}</div>
                              <div className="text-gray-500">{order.shippingAddress.email}</div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {new Date(order.date).toLocaleDateString()}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                            ${order.total.toFixed(2)}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-red-100 text-red-800">
                              Declined
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                            <button
                              onClick={() => handleDeleteDeclinedOrder(order.id, order.shippingAddress.email)}
                              className="bg-red-600 text-white px-3 py-1 rounded text-xs hover:bg-red-700 transition-colors"
                            >
                              Delete & Refund
                            </button>
                          </td>
                        </tr>
                      ))
                    }
                  </tbody>
                </table>
                {orders.filter(order => order.adminApproved === false && order.status === 'cancelled').length === 0 && (
                  <div className="text-center py-8 text-gray-500">
                    No declined orders found
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
