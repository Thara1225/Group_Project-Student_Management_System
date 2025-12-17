import { 
  collection, 
  doc, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  getDocs, 
  getDoc, 
  query, 
  where, 
  orderBy, 
  limit,
  serverTimestamp,
  Timestamp
} from 'firebase/firestore';
import { db } from './firebase';

// Types
export interface Product {
  id?: string;
  name: string;
  price: number;
  image: string;
  category: string;
  stock: number;
  description?: string;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface User {
  id?: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  address?: string;
  city?: string;
  postalCode?: string;
  role: 'user' | 'admin';
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface Review {
  id?: string;
  productId: string;
  userId: string;
  userName: string;
  userEmail?: string;
  productName?: string;
  rating: number;
  comment: string;
  status?: 'pending' | 'approved' | 'rejected' | 'responded';
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface AdminUser {
  id?: string;
  adminID: string;
  email: string;
  password: string;
  role: 'admin' | 'super_admin' | 'system_manager' | 'product_manager' | 'review_manager' | 'delivery_manager' | 'user_logging_manager';
  permissions: {
    products: boolean;
    users: boolean;
    reviews: boolean;
    system: boolean;
  };
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
  lastLogin?: Timestamp;
}

// Role-based permission mapping
export const getDefaultPermissionsForRole = (role: AdminUser['role']) => {
  switch (role) {
    case 'super_admin':
      return {
        products: true,
        users: true,
        reviews: true,
        system: true
      };
    case 'admin':
      return {
        products: true,
        users: true,
        reviews: true,
        system: false
      };
    case 'system_manager':
      return {
        products: false,
        users: false,
        reviews: false,
        system: true
      };
    case 'product_manager':
      return {
        products: true,
        users: false,
        reviews: false,
        system: false
      };
    case 'review_manager':
      return {
        products: false,
        users: false,
        reviews: true,
        system: false
      };
    case 'delivery_manager':
      return {
        products: false,
        users: false,
        reviews: false,
        system: false
      };
    case 'user_logging_manager':
      return {
        products: false,
        users: true,
        reviews: false,
        system: false
      };
    default:
      return {
        products: false,
        users: false,
        reviews: false,
        system: false
      };
  }
};

export interface Order {
  id?: string;
  userId: string;
  userName: string;
  userEmail: string;
  items: Array<{
    productId: string;
    productName: string;
    quantity: number;
    price: number;
  }>;
  totalAmount: number;
  shippingAddress: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
  status: 'pending' | 'payment_pending' | 'payment_completed' | 'completed' | 'admin_approved' | 'preparing' | 'out_for_delivery' | 'delivered' | 'cancelled';
  paymentStatus: 'pending' | 'completed' | 'failed';
  adminApproved: boolean;
  adminApprovedDate?: Timestamp;
  deliveryStep?: number; // Track delivery progress: 1=dispatched, 2=in_transit, 3=delivered
  orderDate: Timestamp;
  deliveryDate?: Timestamp;
  notes?: string;
  paymentMethod: 'card' | 'cod';
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

// Product CRUD Operations
export const productService = {
  // Create product
  async createProduct(productData: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> {
    try {
      const docRef = await addDoc(collection(db, 'products'), {
        ...productData,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
      return docRef.id;
    } catch (error) {
      console.error('Error creating product:', error);
      throw error;
    }
  },

  // Get all products
  async getAllProducts(): Promise<Product[]> {
    try {
      const querySnapshot = await getDocs(collection(db, 'products'));
      return querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      } as Product));
    } catch (error) {
      console.error('Error getting products:', error);
      throw error;
    }
  },

  // Get product by ID
  async getProductById(id: string): Promise<Product | null> {
    try {
      const docRef = doc(db, 'products', id);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        return { id: docSnap.id, ...docSnap.data() } as Product;
      }
      return null;
    } catch (error) {
      console.error('Error getting product:', error);
      throw error;
    }
  },

  // Update product
  async updateProduct(id: string, productData: Partial<Product>): Promise<void> {
    try {
      const docRef = doc(db, 'products', id);
      await updateDoc(docRef, {
        ...productData,
        updatedAt: serverTimestamp()
      });
    } catch (error) {
      console.error('Error updating product:', error);
      throw error;
    }
  },

  // Delete product
  async deleteProduct(id: string): Promise<void> {
    try {
      const docRef = doc(db, 'products', id);
      await deleteDoc(docRef);
    } catch (error) {
      console.error('Error deleting product:', error);
      throw error;
    }
  }
};

// User CRUD Operations
export const userService = {
  // Create user
  async createUser(userData: Omit<User, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> {
    try {
      const docRef = await addDoc(collection(db, 'users'), {
        ...userData,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
      return docRef.id;
    } catch (error) {
      console.error('Error creating user:', error);
      throw error;
    }
  },

  // Get all users
  async getAllUsers(): Promise<User[]> {
    try {
      const querySnapshot = await getDocs(collection(db, 'users'));
      return querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      } as User));
    } catch (error) {
      console.error('Error getting users:', error);
      throw error;
    }
  },

  // Get user by ID
  async getUserById(id: string): Promise<User | null> {
    try {
      const docRef = doc(db, 'users', id);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        return { id: docSnap.id, ...docSnap.data() } as User;
      }
      return null;
    } catch (error) {
      console.error('Error getting user:', error);
      throw error;
    }
  },

  // Get user by email
  async getUserByEmail(email: string): Promise<User | null> {
    try {
      const q = query(collection(db, 'users'), where('email', '==', email));
      const querySnapshot = await getDocs(q);
      if (!querySnapshot.empty) {
        const doc = querySnapshot.docs[0];
        return { id: doc.id, ...doc.data() } as User;
      }
      return null;
    } catch (error) {
      console.error('Error getting user by email:', error);
      throw error;
    }
  },

  // Update user
  async updateUser(id: string, userData: Partial<User>): Promise<void> {
    try {
      const docRef = doc(db, 'users', id);
      await updateDoc(docRef, {
        ...userData,
        updatedAt: serverTimestamp()
      });
    } catch (error) {
      console.error('Error updating user:', error);
      throw error;
    }
  },

  // Delete user
  async deleteUser(id: string): Promise<void> {
    try {
      const docRef = doc(db, 'users', id);
      await deleteDoc(docRef);
    } catch (error) {
      console.error('Error deleting user:', error);
      throw error;
    }
  }
};

// Review CRUD Operations
export const reviewService = {
  // Create review
  async createReview(reviewData: Omit<Review, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> {
    try {
      const docRef = await addDoc(collection(db, 'reviews'), {
        ...reviewData,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
      return docRef.id;
    } catch (error) {
      console.error('Error creating review:', error);
      throw error;
    }
  },

  // Get all reviews
  async getAllReviews(): Promise<Review[]> {
    try {
      const querySnapshot = await getDocs(collection(db, 'reviews'));
      return querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      } as Review));
    } catch (error) {
      console.error('Error getting reviews:', error);
      throw error;
    }
  },

  // Get reviews by product ID
  async getReviewsByProductId(productId: string): Promise<Review[]> {
    try {
      const q = query(
        collection(db, 'reviews'), 
        where('productId', '==', productId),
        orderBy('createdAt', 'desc')
      );
      const querySnapshot = await getDocs(q);
      return querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      } as Review));
    } catch (error) {
      console.error('Error getting reviews by product:', error);
      throw error;
    }
  },

  // Get review by ID
  async getReviewById(id: string): Promise<Review | null> {
    try {
      const docRef = doc(db, 'reviews', id);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        return { id: docSnap.id, ...docSnap.data() } as Review;
      }
      return null;
    } catch (error) {
      console.error('Error getting review:', error);
      throw error;
    }
  },

  // Update review
  async updateReview(id: string, reviewData: Partial<Review>): Promise<void> {
    try {
      const docRef = doc(db, 'reviews', id);
      await updateDoc(docRef, {
        ...reviewData,
        updatedAt: serverTimestamp()
      });
    } catch (error) {
      console.error('Error updating review:', error);
      throw error;
    }
  },

  // Delete review
  async deleteReview(id: string): Promise<void> {
    try {
      const docRef = doc(db, 'reviews', id);
      await deleteDoc(docRef);
    } catch (error) {
      console.error('Error deleting review:', error);
      throw error;
    }
  }
};

// Admin User CRUD Operations
export const adminUserService = {
  // Create admin user
  async createAdminUser(adminUserData: Omit<AdminUser, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> {
    try {
      console.log('🔥 Firebase Service: Creating admin user with data:', adminUserData);
      console.log('🔥 Firebase Service: Database object:', db);
      
      const adminUsersCollection = collection(db, 'adminUsers');
      console.log('🔥 Firebase Service: Collection reference:', adminUsersCollection);
      
      const docData = {
        ...adminUserData,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      };
      console.log('🔥 Firebase Service: Document data to save:', docData);
      
      const docRef = await addDoc(adminUsersCollection, docData);
      console.log('🔥 Firebase Service: Document created with ID:', docRef.id);
      
      return docRef.id;
    } catch (error) {
      console.error('🔥 Firebase Service: Error creating admin user:', error);
      console.error('🔥 Firebase Service: Error details:', {
        message: error.message,
        code: error.code,
        stack: error.stack
      });
      throw error;
    }
  },

  // Get all admin users
  async getAllAdminUsers(): Promise<AdminUser[]> {
    try {
      console.log('🔥 Firebase Service: Getting all admin users...');
      const adminUsersCollection = collection(db, 'adminUsers');
      console.log('🔥 Firebase Service: Collection reference for get:', adminUsersCollection);
      
      const q = query(adminUsersCollection, orderBy('createdAt', 'desc'));
      console.log('🔥 Firebase Service: Query created:', q);
      
      const querySnapshot = await getDocs(q);
      console.log('🔥 Firebase Service: Query snapshot:', querySnapshot);
      console.log('🔥 Firebase Service: Number of documents:', querySnapshot.docs.length);
      
      const adminUsers = querySnapshot.docs.map(doc => {
        const data = doc.data();
        console.log('🔥 Firebase Service: Document data:', doc.id, data);
        return {
          id: doc.id,
          ...data
        };
      }) as AdminUser[];
      
      console.log('🔥 Firebase Service: Final admin users array:', adminUsers);
      return adminUsers;
    } catch (error) {
      console.error('🔥 Firebase Service: Error getting admin users:', error);
      console.error('🔥 Firebase Service: Error details:', {
        message: error.message,
        code: error.code,
        stack: error.stack
      });
      throw error;
    }
  },

  // Get admin user by ID
  async getAdminUserById(id: string): Promise<AdminUser | null> {
    try {
      const docRef = doc(db, 'adminUsers', id);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        return {
          id: docSnap.id,
          ...docSnap.data()
        } as AdminUser;
      }
      return null;
    } catch (error) {
      console.error('Error getting admin user:', error);
      throw error;
    }
  },

  // Update admin user
  async updateAdminUser(id: string, adminUserData: Partial<AdminUser>): Promise<void> {
    try {
      const docRef = doc(db, 'adminUsers', id);
      await updateDoc(docRef, {
        ...adminUserData,
        updatedAt: serverTimestamp()
      });
    } catch (error) {
      console.error('Error updating admin user:', error);
      throw error;
    }
  },

  // Delete admin user
  async deleteAdminUser(id: string): Promise<void> {
    try {
      const docRef = doc(db, 'adminUsers', id);
      await deleteDoc(docRef);
    } catch (error) {
      console.error('Error deleting admin user:', error);
      throw error;
    }
  }
};

// Order CRUD Operations
export const orderService = {
  // Create order
  async createOrder(orderData: Omit<Order, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> {
    try {
      console.log('🔥 Order Service: Creating order with data:', orderData);
      console.log('🔥 Order Service: Database object:', db);
      
      const ordersCollection = collection(db, 'orders');
      console.log('🔥 Order Service: Collection reference:', ordersCollection);
      
      const docData = {
        ...orderData,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      };
      console.log('🔥 Order Service: Document data to save:', docData);
      
      const docRef = await addDoc(ordersCollection, docData);
      console.log('🔥 Order Service: Document created with ID:', docRef.id);
      
      return docRef.id;
    } catch (error) {
      console.error('🔥 Order Service: Error creating order:', error);
      console.error('🔥 Order Service: Error details:', {
        message: error.message,
        code: error.code,
        stack: error.stack
      });
      throw error;
    }
  },

  // Get all orders
  async getAllOrders(): Promise<Order[]> {
    try {
      const q = query(collection(db, 'orders'), orderBy('createdAt', 'desc'));
      const querySnapshot = await getDocs(q);
      return querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      } as Order));
    } catch (error) {
      console.error('Error getting orders:', error);
      throw error;
    }
  },

  // Get orders by user ID
  async getOrdersByUserId(userId: string): Promise<Order[]> {
    try {
      const q = query(
        collection(db, 'orders'), 
        where('userId', '==', userId),
        orderBy('createdAt', 'desc')
      );
      const querySnapshot = await getDocs(q);
      return querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      } as Order));
    } catch (error) {
      console.error('Error getting user orders:', error);
      throw error;
    }
  },

  // Get order by ID
  async getOrderById(id: string): Promise<Order | null> {
    try {
      const docRef = doc(db, 'orders', id);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        return { id: docSnap.id, ...docSnap.data() } as Order;
      }
      return null;
    } catch (error) {
      console.error('Error getting order:', error);
      throw error;
    }
  },

  // Update order
  async updateOrder(id: string, orderData: Partial<Order>): Promise<void> {
    try {
      const docRef = doc(db, 'orders', id);
      await updateDoc(docRef, {
        ...orderData,
        updatedAt: serverTimestamp()
      });
    } catch (error) {
      console.error('Error updating order:', error);
      throw error;
    }
  },

  // Delete order
  async deleteOrder(id: string): Promise<void> {
    try {
      const docRef = doc(db, 'orders', id);
      await deleteDoc(docRef);
    } catch (error) {
      console.error('Error deleting order:', error);
      throw error;
    }
  }
};
