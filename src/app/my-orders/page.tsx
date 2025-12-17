"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useOrders } from "@/context/OrderContext";
import { useNotifications } from "@/context/NotificationContext";
import NotificationDropdown from "@/components/NotificationDropdown";
import DeliveryTrackingPopup from "@/components/DeliveryTrackingPopup";

export default function MyOrdersPage() {
  const { orders, loading, updateShippingAddress, confirmOrder } = useOrders();
  const { unreadCount, fetchNotifications, checkForNewNotifications } = useNotifications();
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showTrackingPopup, setShowTrackingPopup] = useState(false);
  const [selectedOrderForTracking, setSelectedOrderForTracking] = useState<any>(null);
  const [editingOrderId, setEditingOrderId] = useState<string | null>(null);
  const [editingAddress, setEditingAddress] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    postalCode: ''
  });

  // Get current user from localStorage
  useEffect(() => {
    const userData = localStorage.getItem('currentUser');
    if (userData) {
      const user = JSON.parse(userData);
      console.log('🔍 My Orders - Customer logged in with email:', user.email);
      setCurrentUser(user);
      // Fetch notifications for the logged-in user
      if (user.email) {
        console.log('📧 My Orders - Fetching notifications for customer email:', user.email);
        fetchNotifications(user.email);
      }
    } else {
      console.log('❌ My Orders - No customer logged in');
    }
  }, [fetchNotifications]);

  // Filter orders for current user that are admin approved (including confirmed ones)
  const userApprovedOrders = orders.filter(order => 
    order.userId === currentUser?.uid && 
    order.adminApproved === true && 
    (order.status === 'admin_approved' || order.status === 'preparing' || order.status === 'out_for_delivery' || order.status === 'delivered')
  );

  const handleEditAddress = (order: any) => {
    setEditingOrderId(order.id);
    setEditingAddress(order.shippingAddress);
  };

  const handleSaveAddress = async () => {
    if (editingOrderId) {
      try {
        await updateShippingAddress(editingOrderId, editingAddress);
        setEditingOrderId(null);
        alert('Shipping address updated successfully!');
      } catch (error) {
        console.error('Error updating address:', error);
        alert('Failed to update address. Please try again.');
      }
    }
  };

  const handleConfirmOrder = async (orderId: string) => {
    try {
      await confirmOrder(orderId);
      alert('Order confirmed to be delivered successfully! You will be notified of further updates.');
    } catch (error) {
      console.error('Error confirming order:', error);
      alert('Failed to confirm order. Please try again.');
    }
  };

  const handleCancelEdit = () => {
    setEditingOrderId(null);
    setEditingAddress({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      address: '',
      city: '',
      postalCode: ''
    });
  };

  const handleTrackOrder = (order: any) => {
    console.log('🔍 Opening tracking popup for order:', order.id);
    setSelectedOrderForTracking(order);
    setShowTrackingPopup(true);
  };

  const closeTrackingPopup = () => {
    setShowTrackingPopup(false);
    setSelectedOrderForTracking(null);
  };

  if (!currentUser) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Please Sign In</h2>
          <p className="text-gray-600 mb-6">You need to sign in to view your orders.</p>
          <Link 
            href="/signin" 
            className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors"
          >
            Sign In
          </Link>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading your orders...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation Bar */}
      <nav className="w-full bg-white shadow sticky top-0 z-50">
        <div className="relative px-6 py-4 flex items-center">
          <Link href="/" className="text-2xl font-bold text-green-600 mr-8">
            Web Mart
          </Link>
          <div className="flex-1" />
          
          {/* Notification Bell */}
          <div className="relative mr-4">
            <button
              onClick={() => {
                setShowNotifications(!showNotifications);
              }}
              className="relative p-2 bg-white text-green-700 rounded-full border border-green-200 hover:bg-green-50 transition"
            >
              <span className="sr-only">View notifications</span>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden>
                <path d="M12 2C13.1 2 14 2.9 14 4C14 4.74 13.6 5.39 13 5.73V7C16.86 7.5 20 10 20 14V16L22 18V19H2V18L4 16V14C4 10 7.14 7.5 11 7V5.73C10.4 5.39 10 4.74 10 4C10 2.9 10.9 2 12 2ZM7.5 21C7.5 22.38 8.62 23.5 10 23.5S12.5 22.38 12.5 21H7.5Z" />
              </svg>
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] flex items-center justify-center text-xs font-bold text-white bg-red-500 rounded-full ring-2 ring-white">
                  {unreadCount > 99 ? '99+' : unreadCount}
                </span>
              )}
            </button>
            
            {/* Notification Dropdown */}
            <NotificationDropdown
              isOpen={showNotifications}
              onClose={() => setShowNotifications(false)}
            />
          </div>
          
          <Link 
            href="/" 
            className="text-gray-600 hover:text-green-600 transition-colors"
          >
            ← Back to Home
          </Link>
        </div>
      </nav>

      {/* Main Content */}
      <div className="container mx-auto px-6 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900">My Orders</h1>
            {/* Test Notification Button - Remove this in production */}
            {currentUser && (
              <button
                onClick={async () => {
                  console.log('🧪 Creating test notification for:', currentUser.email);
                  try {
                    // Import the notification service
                    const { notificationService } = await import('@/lib/notification-service');
                    await notificationService.createNotification({
                      userEmail: currentUser.email,
                      type: 'general',
                      title: '🧪 Test Notification',
                      message: `This is a test notification sent at ${new Date().toLocaleTimeString()}. If you can see this, notifications are working!`,
                      isRead: false
                    });
                    alert('Test notification created! Check the notification bell.');
                    // Refresh notifications
                    fetchNotifications(currentUser.email);
                  } catch (error) {
                    console.error('❌ Failed to create test notification:', error);
                    alert('Failed to create test notification');
                  }
                }}
                className="px-4 py-2 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 transition-colors"
              >
                🧪 Test Notification
              </button>
            )}
          </div>

          {userApprovedOrders.length === 0 ? (
            <div className="bg-white rounded-lg shadow p-8 text-center">
              <div className="mb-4">
                <svg className="w-16 h-16 text-gray-400 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No Orders Yet</h3>
              <p className="text-gray-600 mb-6">
                You don't have any approved orders yet. Orders will appear here once approved by admin.
              </p>
              <Link 
                href="/shop" 
                className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors"
              >
                Continue Shopping
              </Link>
            </div>
          ) : (
            <div className="space-y-6">
              {userApprovedOrders.map((order) => (
                <div key={order.id} className="bg-white rounded-lg shadow overflow-hidden">
                  {/* Order Header */}
                  <div className="bg-green-50 px-6 py-4 border-b border-green-200">
                    <div className="flex justify-between items-center">
                      <div>
                        <h3 className="text-lg font-medium text-green-800">
                          Order #{order.id.substring(0, 8)}
                        </h3>
                        <p className="text-sm text-green-600">
                          Placed on {new Date(order.date).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold text-green-800">
                          ${order.total.toFixed(2)}
                        </p>
                        {order.status === 'admin_approved' && (
                          <span className="px-3 py-1 bg-yellow-500 text-white text-sm rounded-full">
                            Awaiting Confirmation
                          </span>
                        )}
                        {order.status === 'preparing' && (
                          <span className="px-3 py-1 bg-blue-600 text-white text-sm rounded-full">
                            Being Prepared
                          </span>
                        )}
                        {order.status === 'out_for_delivery' && (
                          <span className="px-3 py-1 bg-purple-600 text-white text-sm rounded-full">
                            Out for Delivery
                          </span>
                        )}
                        {order.status === 'delivered' && (
                          <span className="px-3 py-1 bg-green-600 text-white text-sm rounded-full">
                            Delivered
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                      {/* Order Items */}
                      <div>
                        <h4 className="text-lg font-medium text-gray-900 mb-4">Order Items</h4>
                        <div className="space-y-3">
                          {order.items.map((item, index) => (
                            <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                              <Image
                                src={item.image || '/images.jpeg'}
                                alt={item.name || 'Product'}
                                width={60}
                                height={60}
                                className="rounded-lg object-cover"
                              />
                              <div className="flex-1">
                                <h5 className="font-medium text-gray-900">{item.name}</h5>
                                <p className="text-sm text-gray-600">
                                  Quantity: {item.quantity} × ${item.price.toFixed(2)}
                                </p>
                              </div>
                              <div className="text-right">
                                <p className="font-medium text-gray-900">
                                  ${(item.quantity * item.price).toFixed(2)}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Shipping Address */}
                      <div>
                        <div className="flex justify-between items-center mb-4">
                          <h4 className="text-lg font-medium text-gray-900">Shipping Address</h4>
                          {editingOrderId !== order.id && order.status === 'admin_approved' && (
                            <button
                              onClick={() => handleEditAddress(order)}
                              className="bg-blue-700 text-white hover:text-white text-sm font-medium px-3 py-1 rounded-lg"
                            >
                              Edit Address
                            </button>
                          )}
                        </div>

                        {editingOrderId === order.id ? (
                          <div className="space-y-3">
                            <div className="grid grid-cols-2 gap-3">
                              <input
                                type="text"
                                placeholder="First Name"
                                value={editingAddress.firstName}
                                onChange={(e) => setEditingAddress({...editingAddress, firstName: e.target.value})}
                                className="border border-gray-300 rounded-lg px-3 py-2 text-sm"
                              />
                              <input
                                type="text"
                                placeholder="Last Name"
                                value={editingAddress.lastName}
                                onChange={(e) => setEditingAddress({...editingAddress, lastName: e.target.value})}
                                className="border border-gray-300 rounded-lg px-3 py-2 text-sm"
                              />
                            </div>
                            <input
                              type="email"
                              placeholder="Email"
                              value={editingAddress.email}
                              onChange={(e) => setEditingAddress({...editingAddress, email: e.target.value})}
                              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                            />
                            <input
                              type="tel"
                              placeholder="Phone"
                              value={editingAddress.phone}
                              onChange={(e) => setEditingAddress({...editingAddress, phone: e.target.value})}
                              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                            />
                            <input
                              type="text"
                              placeholder="Address"
                              value={editingAddress.address}
                              onChange={(e) => setEditingAddress({...editingAddress, address: e.target.value})}
                              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                            />
                            <div className="grid grid-cols-2 gap-3">
                              <input
                                type="text"
                                placeholder="City"
                                value={editingAddress.city}
                                onChange={(e) => setEditingAddress({...editingAddress, city: e.target.value})}
                                className="border border-gray-300 rounded-lg px-3 py-2 text-sm"
                              />
                              <input
                                type="text"
                                placeholder="Postal Code"
                                value={editingAddress.postalCode}
                                onChange={(e) => setEditingAddress({...editingAddress, postalCode: e.target.value})}
                                className="border border-gray-300 rounded-lg px-3 py-2 text-sm"
                              />
                            </div>
                            <div className="flex space-x-3">
                              <button
                                onClick={handleSaveAddress}
                                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 text-sm"
                              >
                                Save Address
                              </button>
                              <button
                                onClick={handleCancelEdit}
                                className="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 text-sm"
                              >
                                Cancel
                              </button>
                            </div>
                          </div>
                        ) : (
                          <div className="bg-gray-50 p-4 rounded-lg">
                            <p className="text-sm text-gray-900">
                              <strong>{order.shippingAddress.firstName} {order.shippingAddress.lastName}</strong>
                            </p>
                            <p className="text-sm text-gray-600">{order.shippingAddress.email}</p>
                            <p className="text-sm text-gray-600">{order.shippingAddress.phone}</p>
                            <p className="text-sm text-gray-600">{order.shippingAddress.address}</p>
                            <p className="text-sm text-gray-600">
                              {order.shippingAddress.city}, {order.shippingAddress.postalCode}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Order Actions */}
                    {order.status === 'admin_approved' && (
                      <div className="mt-6 pt-6 border-t border-gray-200">
                        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-4">
                          <div className="flex items-center">
                            <svg className="w-5 h-5 text-yellow-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.996-.833-2.464 0L3.34 16.5c-.77.833.192 2.5 1.732 2.5z" />
                            </svg>
                            <p className="text-sm text-yellow-800">
                              <strong>Action Required:</strong> Please review your order details and shipping address. 
                              Once you're satisfied, confirm your order to proceed with delivery.
                            </p>
                          </div>
                        </div>
                        
                        <div className="flex justify-end">
                          <button
                            onClick={() => handleConfirmOrder(order.id)}
                            className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium transition-colors"
                          >
                            Confirm Order & Proceed
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Order Status Information for confirmed orders */}
                    {order.status === 'preparing' && (
                      <div className="mt-6 pt-6 border-t border-gray-200">
                        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                          <div className="flex items-center">
                            <svg className="w-5 h-5 text-blue-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <p className="text-sm text-blue-800">
                              <strong>Order Confirmed!</strong> Your order is now being prepared for delivery. 
                              You will receive tracking information once your order is dispatched.
                            </p>
                          </div>
                        </div>
                      </div>
                    )}

                    {order.status === 'out_for_delivery' && (
                      <div className="mt-6 pt-6 border-t border-gray-200">
                        <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center">
                              <svg className="w-5 h-5 text-purple-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                              </svg>
                              <p className="text-sm text-purple-800">
                                <strong>Out for Delivery!</strong> Your order is on its way. 
                                Please be available to receive your package.
                              </p>
                            </div>
                            <button
                              onClick={() => handleTrackOrder(order)}
                              className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 font-medium transition-colors text-sm flex items-center space-x-2"
                            >
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                              </svg>
                              <span>Track Order</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    )}

                    {order.status === 'delivered' && (
                      <div className="mt-6 pt-6 border-t border-gray-200">
                        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center">
                              <svg className="w-5 h-5 text-green-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                              </svg>
                              <p className="text-sm text-green-800">
                                <strong>Delivered!</strong> Your order has been successfully delivered. 
                                Thank you for shopping with us!
                              </p>
                            </div>
                            <button
                              onClick={() => handleTrackOrder(order)}
                              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium transition-colors text-sm flex items-center space-x-2"
                            >
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                              </svg>
                              <span>View Tracking</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Delivery Tracking Popup */}
      <DeliveryTrackingPopup
        isOpen={showTrackingPopup}
        onClose={closeTrackingPopup}
        order={selectedOrderForTracking}
      />
    </div>
  );
}