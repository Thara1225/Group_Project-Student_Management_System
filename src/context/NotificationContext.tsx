"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';
import { notificationService, Notification } from '@/lib/notification-service';

interface NotificationContextType {
  notifications: Notification[];
  unreadCount: number;
  loading: boolean;
  error: string | null;
  fetchNotifications: (userEmail: string) => Promise<void>;
  checkForNewNotifications: (userEmail: string) => Promise<void>;
  markAsRead: (notificationId: string) => void;
  clearAll: () => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export function NotificationProvider({ children }: { children: React.ReactNode }) {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isInitialLoad, setIsInitialLoad] = useState(true);
  const [removalTimers, setRemovalTimers] = useState<Map<string, NodeJS.Timeout>>(new Map());

  // Helper function to compare notification arrays
  const areNotificationsEqual = (oldNotifications: Notification[], newNotifications: Notification[]): boolean => {
    if (oldNotifications.length !== newNotifications.length) {
      return false;
    }
    
    // Sort both arrays by ID to ensure consistent comparison
    const sortedOld = [...oldNotifications].sort((a, b) => (a.id || '').localeCompare(b.id || ''));
    const sortedNew = [...newNotifications].sort((a, b) => (a.id || '').localeCompare(b.id || ''));
    
    return sortedOld.every((oldNotif, index) => {
      const newNotif = sortedNew[index];
      return oldNotif.id === newNotif.id && 
             oldNotif.isRead === newNotif.isRead &&
             oldNotif.title === newNotif.title &&
             oldNotif.message === newNotif.message;
    });
  };

  const fetchNotifications = async (userEmail: string) => {
    try {
      // Only show loading spinner on initial load
      if (isInitialLoad) {
        setLoading(true);
      }
      setError(null);
      const userNotifications = await notificationService.getNotificationsByEmail(userEmail);
      
      // Only update if notifications have actually changed
      if (!areNotificationsEqual(notifications, userNotifications)) {
        console.log('📫 New notifications found, updating state');
        setNotifications(userNotifications);
      } else {
        console.log('✅ No new notifications, keeping current state');
      }
      
      // Mark initial load as complete
      if (isInitialLoad) {
        setIsInitialLoad(false);
      }
    } catch (err) {
      console.error('Error fetching notifications:', err);
      setError('Failed to load notifications');
    } finally {
      // Only clear loading if we were showing it
      if (isInitialLoad) {
        setLoading(false);
      }
    }
  };

  // Check for new notifications without showing loading state
  const checkForNewNotifications = async (userEmail: string) => {
    try {
      const userNotifications = await notificationService.getNotificationsByEmail(userEmail);
      
      // Only update if notifications have actually changed
      if (!areNotificationsEqual(notifications, userNotifications)) {
        console.log('📫 New notifications detected in background check');
        setNotifications(userNotifications);
      }
    } catch (err) {
      console.error('Error checking for new notifications:', err);
      
      // If it's a network error, we'll just try again on the next interval
      // Don't set error state for background checks to avoid UI disruption
    }
  };

  const markAsRead = (notificationId: string) => {
    setNotifications(prev => 
      prev.map(notification => 
        notification.id === notificationId 
          ? { ...notification, isRead: true }
          : notification
      )
    );

    // Clear any existing timer for this notification
    const existingTimer = removalTimers.get(notificationId);
    if (existingTimer) {
      clearTimeout(existingTimer);
    }

    // Set timer to remove notification after 1 minute (60,000 ms)
    const timer = setTimeout(() => {
      setNotifications(prev => 
        prev.filter(notification => notification.id !== notificationId)
      );
      setRemovalTimers(prev => {
        const newMap = new Map(prev);
        newMap.delete(notificationId);
        return newMap;
      });
      console.log(`🗑️ Removed read notification ${notificationId} after 1 minute`);
    }, 60000);

    // Store the timer
    setRemovalTimers(prev => new Map(prev).set(notificationId, timer));
  };

  const clearAll = () => {
    // Clear all removal timers
    removalTimers.forEach(timer => clearTimeout(timer));
    setRemovalTimers(new Map());
    setNotifications([]);
  };

  // Cleanup effect to clear timers on unmount
  useEffect(() => {
    return () => {
      // Clear all timers when component unmounts
      removalTimers.forEach(timer => clearTimeout(timer));
    };
  }, [removalTimers]);

  const unreadCount = notifications.filter(n => !n.isRead).length;

  const value: NotificationContextType = {
    notifications,
    unreadCount,
    loading,
    error,
    fetchNotifications,
    checkForNewNotifications,
    markAsRead,
    clearAll
  };

  return (
    <NotificationContext.Provider value={value}>
      {children}
    </NotificationContext.Provider>
  );
}

export function useNotifications() {
  const context = useContext(NotificationContext);
  if (context === undefined) {
    throw new Error('useNotifications must be used within a NotificationProvider');
  }
  return context;
}