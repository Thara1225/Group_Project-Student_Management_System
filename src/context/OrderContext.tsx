"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';
import { orderService, Order as FirebaseOrder } from '@/lib/firebase-services';
import { notificationService } from '@/lib/notification-service';
import { serverTimestamp } from 'firebase/firestore';

export interface OrderItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  image: string;
  category?: string;
}

export interface Order {
  id: string;
  userId: string;
  date: string;
  total: number;
  status: 'pending' | 'payment_pending' | 'payment_completed' | 'completed' | 'admin_approved' | 'preparing' | 'out_for_delivery' | 'delivered' | 'cancelled';
  paymentStatus: 'pending' | 'completed' | 'failed';
  adminApproved: boolean;
  adminApprovedDate?: string;
  deliveryStep?: number; // Track delivery progress: 1=dispatched, 2=in_transit, 3=delivered
  items: OrderItem[];
  shippingAddress: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    postalCode: string;
  };
  paymentMethod: 'card' | 'cod';
  notes?: string;
}

interface OrderContextType {
  orders: Order[];
  loading: boolean;
  error: string | null;
  addOrder: (order: Omit<Order, 'id' | 'date' | 'status' | 'paymentStatus' | 'adminApproved'>) => Promise<void>;
  updateOrderStatus: (orderId: string, status: Order['status']) => Promise<void>;
  updateDeliveryStep: (orderId: string, deliveryStep: number) => Promise<void>;
  approveOrder: (orderId: string) => Promise<void>;
  declineOrder: (orderId: string) => Promise<void>;
  deleteOrder: (orderId: string) => Promise<void>;
  getUserOrders: (userId: string) => Order[];
  getOrderById: (orderId: string) => Order | undefined;
  updateShippingAddress: (orderId: string, newAddress: Order['shippingAddress']) => Promise<void>;
  confirmOrder: (orderId: string) => Promise<void>;
  refreshOrders: () => Promise<void>;
  clearOldData: () => void;
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export function OrderProvider({ children }: { children: React.ReactNode }) {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Utility function to clean up old orders
  const cleanupOldOrders = (ordersList: any[]) => {
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    
    // Keep only orders from the last 30 days or last 100 orders, whichever is smaller
    const recentOrders = ordersList
      .filter(order => {
        if (!order || !order.date) return false;
        const orderDate = new Date(order.date);
        return orderDate > thirtyDaysAgo;
      })
      .slice(-100);
    
    // For admin orders, don't optimize as they need all fields
    if (ordersList.length > 0 && ordersList[0].userName) {
      return recentOrders; // Return admin orders as-is
    }
    
    // Optimize orders for storage (user orders)
    return recentOrders.map(order => optimizeOrderForStorage(order));
  };

  // Utility function to safely save to localStorage
  const safeSetItem = (key: string, value: string) => {
    try {
      localStorage.setItem(key, value);
      return true;
    } catch (error) {
      console.error(`Error saving to localStorage key "${key}":`, error);
      return false;
    }
  };

  // Utility function to optimize order data for storage
  const optimizeOrderForStorage = (order: Order) => {
    return {
      id: order.id,
      userId: order.userId,
      date: order.date,
      total: order.total,
      status: order.status,
      paymentStatus: order.paymentStatus,
      adminApproved: order.adminApproved,
      adminApprovedDate: order.adminApprovedDate,
      paymentMethod: order.paymentMethod,
      // Optimize items array - remove unnecessary fields
      items: order.items.map(item => ({
        productId: item.id,
        productName: item.name,
        quantity: item.quantity,
        price: item.price
        // Remove image and category to save space
      })),
      // Optimize shipping address - only keep essential fields
      shippingAddress: {
        street: order.shippingAddress.address || order.shippingAddress.street || '',
        city: order.shippingAddress.city || '',
        state: order.shippingAddress.city || order.shippingAddress.state || '',
        zipCode: order.shippingAddress.postalCode || order.shippingAddress.zipCode || '',
        country: order.shippingAddress.country || 'Sri Lanka'
        // Remove firstName, lastName, email, phone to save space
      },
      notes: order.notes
    };
  };

  // Load orders from Firebase on mount
  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      setLoading(true);
      setError(null);
      console.log('🔄 Loading orders from Firebase...');
      const firebaseOrders = await orderService.getAllOrders();
      console.log('📦 Firebase orders loaded:', firebaseOrders);
      
      // Convert Firebase orders to OrderContext format
      const convertedOrders: Order[] = firebaseOrders.map(firebaseOrder => ({
        id: firebaseOrder.id || '',
        userId: firebaseOrder.userId,
        date: firebaseOrder.orderDate ? 
          (firebaseOrder.orderDate.toDate ? firebaseOrder.orderDate.toDate().toISOString() : firebaseOrder.orderDate.toString()) : 
          new Date().toISOString(),
        total: firebaseOrder.totalAmount,
        status: firebaseOrder.status,
        paymentStatus: firebaseOrder.paymentStatus,
        adminApproved: firebaseOrder.adminApproved,
        adminApprovedDate: firebaseOrder.adminApprovedDate ? 
          (firebaseOrder.adminApprovedDate.toDate ? firebaseOrder.adminApprovedDate.toDate().toISOString() : firebaseOrder.adminApprovedDate.toString()) : 
          undefined,
        items: firebaseOrder.items.map(item => ({
          id: parseInt(item.productId) || 0,
          name: item.productName,
          price: item.price,
          quantity: item.quantity,
          image: '', // Firebase orders don't store image
          category: '' // Firebase orders don't store category
        })),
        shippingAddress: {
          firstName: firebaseOrder.userName.split(' ')[0] || '',
          lastName: firebaseOrder.userName.split(' ').slice(1).join(' ') || '',
          email: firebaseOrder.userEmail || '',
          phone: '', // Firebase orders don't store phone
          address: firebaseOrder.shippingAddress.street || '',
          city: firebaseOrder.shippingAddress.city || '',
          postalCode: firebaseOrder.shippingAddress.zipCode || ''
        },
        paymentMethod: firebaseOrder.paymentMethod,
        notes: firebaseOrder.notes
      }));
      
      console.log('✅ Converted orders:', convertedOrders);
      setOrders(convertedOrders);
    } catch (err) {
      console.error('Error loading orders:', err);
      setError('Failed to load orders');
      // Fallback to localStorage if Firebase fails
      const savedOrders = localStorage.getItem('userOrders');
      if (savedOrders) {
        try {
          const parsedOrders = JSON.parse(savedOrders);
          setOrders(parsedOrders);
        } catch (parseError) {
          console.error('Error parsing localStorage orders:', parseError);
        }
      }
    } finally {
      setLoading(false);
    }
  };

  const addOrder = async (orderData: Omit<Order, 'id' | 'date' | 'status' | 'paymentStatus' | 'adminApproved'>) => {
    try {
      setError(null);
      console.log('=== ADDING ORDER TO FIREBASE ===');
      console.log('Order data received:', orderData);
      
      // Validate order data
      if (!orderData.userId) {
        throw new Error('User ID is required');
      }
      if (!orderData.items || orderData.items.length === 0) {
        throw new Error('Order must contain at least one item');
      }
      if (orderData.total <= 0) {
        throw new Error('Order total must be greater than 0');
      }
      if (!orderData.shippingAddress) {
        throw new Error('Shipping address is required');
      }
      
      console.log('✅ Order data validation passed');
      
      // Create Firebase order format
      const firebaseOrder: Omit<FirebaseOrder, 'id' | 'createdAt' | 'updatedAt'> = {
        userId: orderData.userId,
        userName: (orderData.shippingAddress.firstName || '') + ' ' + (orderData.shippingAddress.lastName || ''),
        userEmail: orderData.shippingAddress.email || '',
        items: orderData.items.map(item => ({
          productId: item.id.toString(),
          productName: item.name,
          quantity: item.quantity,
          price: item.price
        })),
        totalAmount: orderData.total,
        shippingAddress: {
          street: orderData.shippingAddress.address || '',
          city: orderData.shippingAddress.city || '',
          state: orderData.shippingAddress.city || '', // Use city as state for now
          zipCode: orderData.shippingAddress.postalCode || '',
          country: 'Sri Lanka' // Default country
        },
        status: 'completed',
        paymentStatus: 'completed',
        adminApproved: false,
        orderDate: serverTimestamp() as any,
        paymentMethod: orderData.paymentMethod
      };

      // Only add notes if it's not empty or undefined
      if (orderData.notes && orderData.notes.trim()) {
        firebaseOrder.notes = orderData.notes.trim();
      }
      
      console.log('Created Firebase order:', firebaseOrder);
      
      // Save to Firebase
      console.log('🔥 Calling orderService.createOrder...');
      const orderId = await orderService.createOrder(firebaseOrder);
      console.log('✅ Order created in Firebase with ID:', orderId);
      
      // Refresh orders from Firebase
      console.log('🔄 Refreshing orders from Firebase...');
      await loadOrders();
      console.log('✅ Orders refreshed successfully');
      
      // Also save to localStorage as backup
      try {
        const existingOrders = JSON.parse(localStorage.getItem('userOrders') || '[]');
        const backupOrder = {
          id: orderId,
          ...firebaseOrder,
          orderDate: new Date().toISOString()
        };
        const updatedOrders = [...existingOrders, backupOrder];
        localStorage.setItem('userOrders', JSON.stringify(updatedOrders));
        console.log('✅ Order also saved to localStorage as backup');
        
        // Also save to user-specific localStorage
        const userSpecificKey = `userOrders_${orderData.userId}`;
        const existingUserOrders = JSON.parse(localStorage.getItem(userSpecificKey) || '[]');
        const updatedUserOrders = [...existingUserOrders, backupOrder];
        localStorage.setItem(userSpecificKey, JSON.stringify(updatedUserOrders));
        console.log('✅ Order also saved to user-specific localStorage');
      } catch (backupError) {
        console.error('❌ Error saving to localStorage backup:', backupError);
      }
      
      console.log('=== ORDER ADDITION COMPLETE ===');
    } catch (err) {
      console.error('Error adding order:', err);
      setError('Failed to add order');
      throw err;
    }
  };

  const updateOrderStatus = async (orderId: string, status: Order['status']) => {
    try {
      setError(null);
      await orderService.updateOrder(orderId, { status });
      // Refresh orders from Firebase
      await loadOrders();
    } catch (err) {
      console.error('Error updating order status:', err);
      setError('Failed to update order status');
      throw err;
    }
  };

  const updateDeliveryStep = async (orderId: string, deliveryStep: number) => {
    try {
      setError(null);
      await orderService.updateOrder(orderId, { deliveryStep });
      // Refresh orders from Firebase
      await loadOrders();
    } catch (err) {
      console.error('Error updating delivery step:', err);
      setError('Failed to update delivery step');
      throw err;
    }
  };

  const approveOrder = async (orderId: string) => {
    try {
      setError(null);
      
      // Find the order to get user email
      const order = orders.find(o => o.id === orderId);
      if (!order) {
        throw new Error('Order not found');
      }

      const approvedDate = new Date();
      await orderService.updateOrder(orderId, { 
        adminApproved: true, 
        adminApprovedDate: approvedDate as any,
        status: 'admin_approved'
      });

      // Send approval notification to customer
      if (order.shippingAddress?.email) {
        await notificationService.sendOrderApprovalNotification(
          order.shippingAddress.email,
          orderId
        );
      }

      // Refresh orders from Firebase
      await loadOrders();
    } catch (err) {
      console.error('Error approving order:', err);
      setError('Failed to approve order');
      throw err;
    }
  };

  const declineOrder = async (orderId: string) => {
    try {
      setError(null);
      
      // Find the order to get user email and total amount
      const order = orders.find(o => o.id === orderId);
      if (!order) {
        throw new Error('Order not found');
      }

      await orderService.updateOrder(orderId, { 
        adminApproved: false,
        status: 'cancelled'
      });

      // Send decline notification with refund information to customer
      if (order.shippingAddress?.email) {
        await notificationService.sendOrderDeclineNotification(
          order.shippingAddress.email,
          orderId,
          order.total
        );
      }

      // Refresh orders from Firebase
      await loadOrders();
    } catch (err) {
      console.error('Error declining order:', err);
      setError('Failed to decline order');
      throw err;
    }
  };

  const deleteOrder = async (orderId: string) => {
    try {
      setError(null);
      console.log('🗑️ Deleting order:', orderId);
      await orderService.deleteOrder(orderId);
      console.log('✅ Order deleted successfully');
      // Refresh orders from Firebase
      await loadOrders();
    } catch (err) {
      console.error('❌ Error deleting order:', err);
      setError('Failed to delete order');
      throw err;
    }
  };

  const getUserOrders = (userId: string) => {
    console.log('🔍 getUserOrders called with userId:', userId);
    console.log('🔍 All orders in context:', orders);
    console.log('🔍 Orders with matching userId:', orders.filter(order => order.userId === userId));
    return orders.filter(order => order.userId === userId);
  };

  const getOrderById = (orderId: string) => {
    return orders.find(order => order.id === orderId);
  };

  const refreshOrders = async () => {
    await loadOrders();
  };

  const updateUserProfileStats = (userId: string, orderTotal: number) => {
    try {
      const userProfile = JSON.parse(localStorage.getItem(`userProfile_${userId}`) || '{}');
      const updatedProfile = {
        ...userProfile,
        totalOrders: (userProfile.totalOrders || 0) + 1,
        totalSpent: (userProfile.totalSpent || 0) + orderTotal
      };
      localStorage.setItem(`userProfile_${userId}`, JSON.stringify(updatedProfile));
    } catch (error) {
      console.error('Error updating user profile stats:', error);
    }
  };

  const clearOldData = () => {
    try {
      // Clear all localStorage data related to orders
      const keys = Object.keys(localStorage);
      keys.forEach(key => {
        if (key.startsWith('userOrders_') || key === 'userOrders') {
          localStorage.removeItem(key);
        }
      });
      
      // Reset orders state
      setOrders([]);
      
      console.log('Old order data cleared successfully');
    } catch (error) {
      console.error('Error clearing old data:', error);
    }
  };

  const updateShippingAddress = async (orderId: string, newAddress: Order['shippingAddress']) => {
    try {
      setError(null);
      
      // Update in Firebase
      const firebaseAddress = {
        street: newAddress.address,
        city: newAddress.city,
        state: newAddress.city, // Use city as state for now
        zipCode: newAddress.postalCode,
        country: 'Sri Lanka' // Default country
      };
      
      await orderService.updateOrder(orderId, { shippingAddress: firebaseAddress });
      
      // Update local state
      setOrders(prevOrders => 
        prevOrders.map(order => 
          order.id === orderId 
            ? { ...order, shippingAddress: newAddress }
            : order
        )
      );
      
      console.log('✅ Shipping address updated successfully');
    } catch (error) {
      console.error('❌ Error updating shipping address:', error);
      setError('Failed to update shipping address');
      throw error;
    }
  };

  const confirmOrder = async (orderId: string) => {
    try {
      setError(null);
      
      // Update order status to 'preparing' when customer confirms
      await orderService.updateOrder(orderId, { 
        status: 'preparing'
      });
      
      // Update local state
      setOrders(prevOrders => 
        prevOrders.map(order => 
          order.id === orderId 
            ? { ...order, status: 'preparing' as Order['status'] }
            : order
        )
      );
      
      // Send notification to customer about order confirmation
      const order = orders.find(o => o.id === orderId);
      if (order) {
        await notificationService.createNotification({
          userEmail: order.shippingAddress.email,
          type: 'general',
          title: 'Order Confirmed',
          message: `Your order #${orderId.slice(-8)} has been confirmed and is now being prepared for delivery. You will receive tracking information once your order is dispatched.`,
          orderId,
          isRead: false
        });
      }
      
      console.log('✅ Order confirmed successfully');
    } catch (error) {
      console.error('❌ Error confirming order:', error);
      setError('Failed to confirm order');
      throw error;
    }
  };

  const value: OrderContextType = {
    orders,
    loading,
    error,
    addOrder,
    updateOrderStatus,
    updateDeliveryStep,
    approveOrder,
    declineOrder,
    deleteOrder,
    getUserOrders,
    getOrderById,
    updateShippingAddress,
    confirmOrder,
    refreshOrders,
    clearOldData
  };

  return (
    <OrderContext.Provider value={value}>
      {children}
    </OrderContext.Provider>
  );
}

export function useOrders() {
  const context = useContext(OrderContext);
  if (context === undefined) {
    throw new Error('useOrders must be used within an OrderProvider');
  }
  return context;
}
