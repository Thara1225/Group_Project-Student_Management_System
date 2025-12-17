import { productService, userService, orderService, reviewService } from './firebase-services';

// Sample products data
const sampleProducts = [
  {
    name: 'Fresh Organic Apples',
    price: 4.99,
    description: 'Crisp and juicy organic apples, perfect for snacking or baking. Grown locally and delivered fresh.',
    image: '/category1.jpg',
    category: 'Fruits & Vegetables',
    stock: 50
  },
  {
    name: 'Premium Organic Milk',
    price: 3.49,
    description: 'Fresh, creamy organic milk from grass-fed cows. Perfect for your morning coffee or cereal.',
    image: '/category2.jpg',
    category: 'Dairy & Bakery',
    stock: 30
  },
  {
    name: 'Mixed Vegetable Pack',
    price: 6.99,
    description: 'A variety of fresh seasonal vegetables including carrots, broccoli, and bell peppers.',
    image: '/category3.jpg',
    category: 'Fruits & Vegetables',
    stock: 25
  },
  {
    name: 'Artisan Bread Loaf',
    price: 2.99,
    description: 'Freshly baked artisan bread with a crispy crust and soft interior. Perfect for sandwiches.',
    image: '/category4.jpg',
    category: 'Dairy & Bakery',
    stock: 15
  },
  {
    name: 'Energy Drink Pack',
    price: 8.99,
    description: 'Refreshing energy drinks in a variety of flavors. Perfect for an energy boost during the day.',
    image: '/bestdeal1.jpg',
    category: 'Snacks & Beverages',
    stock: 20
  },
  {
    name: 'Household Cleaning Kit',
    price: 12.99,
    description: 'Complete cleaning kit with all essential household cleaning products.',
    image: '/bestdeal2.jpg',
    category: 'Other',
    stock: 10
  }
];

// Sample users data
const sampleUsers = [
  {
    email: 'admin@smstore.com',
    firstName: 'Admin',
    lastName: 'User',
    phone: '0771234567',
    role: 'admin' as const
  },
  {
    email: 'john.doe@example.com',
    firstName: 'John',
    lastName: 'Doe',
    phone: '0771234568',
    role: 'user' as const
  },
  {
    email: 'jane.smith@example.com',
    firstName: 'Jane',
    lastName: 'Smith',
    phone: '0771234569',
    role: 'user' as const
  }
];

// Function to seed products
export const seedProducts = async () => {
  try {
    console.log('🌱 Seeding products...');
    for (const product of sampleProducts) {
      await productService.createProduct(product);
      console.log(`✅ Created product: ${product.name}`);
    }
    console.log('🎉 All products seeded successfully!');
  } catch (error) {
    console.error('❌ Error seeding products:', error);
  }
};

// Function to seed users
export const seedUsers = async () => {
  try {
    console.log('🌱 Seeding users...');
    for (const user of sampleUsers) {
      await userService.createUser(user);
      console.log(`✅ Created user: ${user.firstName} ${user.lastName}`);
    }
    console.log('🎉 All users seeded successfully!');
  } catch (error) {
    console.error('❌ Error seeding users:', error);
  }
};

// Function to seed all data
export const seedAllData = async () => {
  try {
    console.log('🚀 Starting data seeding...');
    await seedProducts();
    await seedUsers();
    console.log('🎉 All data seeded successfully!');
  } catch (error) {
    console.error('❌ Error seeding data:', error);
  }
};

// Function to clear all data (use with caution!)
export const clearAllData = async () => {
  try {
    console.log('🗑️ Clearing all data...');
    // Note: This would require implementing delete functions in services
    console.log('⚠️ Clear function not implemented for safety');
  } catch (error) {
    console.error('❌ Error clearing data:', error);
  }
};
