import { 
  collection, 
  addDoc, 
  getDocs, 
  query, 
  where, 
  orderBy, 
  serverTimestamp,
  Timestamp
} from 'firebase/firestore';
import { db } from './firebase';

export interface Notification {
  id?: string;
  userId?: string;
  userEmail: string;
  type: 'order_declined' | 'order_approved' | 'refund_processed' | 'general';
  title: string;
  message: string;
  orderId?: string;
  isRead: boolean;
  createdAt: Timestamp;
}

class NotificationService {
  // Create a new notification
  async createNotification(notification: Omit<Notification, 'id' | 'createdAt'>): Promise<string> {
    try {
      const docRef = await addDoc(collection(db, 'notifications'), {
        ...notification,
        createdAt: serverTimestamp()
      });
      console.log('✅ Notification created with ID:', docRef.id);
      return docRef.id;
    } catch (error) {
      console.error('❌ Error creating notification:', error);
      throw error;
    }
  }

  // Get notifications for a specific user email
  async getNotificationsByEmail(userEmail: string): Promise<Notification[]> {
    try {
      const q = query(
        collection(db, 'notifications'),
        where('userEmail', '==', userEmail)
      );
      
      const querySnapshot = await getDocs(q);
      const notifications: Notification[] = [];
      
      querySnapshot.forEach((doc) => {
        notifications.push({
          id: doc.id,
          ...doc.data()
        } as Notification);
      });
      
      // Sort notifications by createdAt in descending order (newest first)
      notifications.sort((a, b) => {
        const dateA = a.createdAt?.toDate ? a.createdAt.toDate() : new Date(a.createdAt);
        const dateB = b.createdAt?.toDate ? b.createdAt.toDate() : new Date(b.createdAt);
        return dateB.getTime() - dateA.getTime();
      });
      
      return notifications;
    } catch (error) {
      console.error('❌ Error getting notifications:', error);
      throw error;
    }
  }

  // Send order decline notification with refund information
  async sendOrderDeclineNotification(userEmail: string, orderId: string, orderTotal: number): Promise<void> {
    try {
      const notification: Omit<Notification, 'id' | 'createdAt'> = {
        userEmail,
        orderId,
        type: 'order_declined',
        title: 'Order Declined - Refund Processing',
        message: `We regret to inform you that your order #${orderId.slice(-8)} has been declined. Your payment of $${orderTotal.toFixed(2)} will be refunded within 3-5 business days. If you have any questions, please contact our customer support.`,
        isRead: false
      };

      await this.createNotification(notification);
      console.log(`📧 Order decline notification sent to ${userEmail} for order ${orderId}`);
    } catch (error) {
      console.error('❌ Error sending order decline notification:', error);
      throw error;
    }
  }

  // Send order approval notification
  async sendOrderApprovalNotification(userEmail: string, orderId: string): Promise<void> {
    try {
      const notification: Omit<Notification, 'id' | 'createdAt'> = {
        userEmail,
        orderId,
        type: 'order_approved',
        title: 'Order Approved - Delivery Soon!',
        message: `Great news! Your order #${orderId.slice(-8)} has been approved and will be delivered shortly. We are now preparing your items for shipment. You will receive a tracking notification once your order is dispatched. Thank you for your business!`,
        isRead: false
      };

      await this.createNotification(notification);
      console.log(`📧 Order approval notification sent to ${userEmail} for order ${orderId}`);
    } catch (error) {
      console.error('❌ Error sending order approval notification:', error);
      throw error;
    }
  }
}

export const notificationService = new NotificationService();