"use client";

import { useState } from 'react';
import Link from 'next/link';
import { seedProducts, seedUsers, seedAllData } from '@/lib/seed-data';

export default function SeedDataPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleSeedProducts = async () => {
    setIsLoading(true);
    setMessage('Seeding products...');
    try {
      await seedProducts();
      setMessage('✅ Products seeded successfully!');
    } catch (error) {
      setMessage('❌ Error seeding products');
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSeedUsers = async () => {
    setIsLoading(true);
    setMessage('Seeding users...');
    try {
      await seedUsers();
      setMessage('✅ Users seeded successfully!');
    } catch (error) {
      setMessage('❌ Error seeding users');
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSeedAll = async () => {
    setIsLoading(true);
    setMessage('Seeding all data...');
    try {
      await seedAllData();
      setMessage('✅ All data seeded successfully!');
    } catch (error) {
      setMessage('❌ Error seeding data');
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-8">
          <Link 
            href="/admin" 
            className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-4"
          >
            ← Back to Admin Dashboard
          </Link>
          <h1 className="text-3xl font-bold text-gray-900">Seed Firebase Data</h1>
          <p className="mt-2 text-gray-600">
            Populate your Firebase Firestore with sample data for testing
          </p>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Available Actions</h2>
            
            {message && (
              <div className={`mb-4 p-4 rounded-md ${
                message.includes('✅') 
                  ? 'bg-green-50 border border-green-200 text-green-800' 
                  : 'bg-red-50 border border-red-200 text-red-800'
              }`}>
                {message}
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <button
                onClick={handleSeedProducts}
                disabled={isLoading}
                className="px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
              >
                {isLoading ? 'Seeding...' : 'Seed Products'}
              </button>

              <button
                onClick={handleSeedUsers}
                disabled={isLoading}
                className="px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
              >
                {isLoading ? 'Seeding...' : 'Seed Users'}
              </button>

              <button
                onClick={handleSeedAll}
                disabled={isLoading}
                className="px-4 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
              >
                {isLoading ? 'Seeding...' : 'Seed All Data'}
              </button>
            </div>
          </div>

          <div className="border-t pt-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">What will be created:</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-blue-50 p-4 rounded-lg">
                <h4 className="font-semibold text-blue-900 mb-2">Products (6 items)</h4>
                <ul className="text-sm text-blue-800 space-y-1">
                  <li>• Fresh Organic Apples</li>
                  <li>• Premium Organic Milk</li>
                  <li>• Mixed Vegetable Pack</li>
                  <li>• Artisan Bread Loaf</li>
                  <li>• Energy Drink Pack</li>
                  <li>• Household Cleaning Kit</li>
                </ul>
              </div>

              <div className="bg-green-50 p-4 rounded-lg">
                <h4 className="font-semibold text-green-900 mb-2">Users (3 accounts)</h4>
                <ul className="text-sm text-green-800 space-y-1">
                  <li>• admin@smstore.com (Admin)</li>
                  <li>• john.doe@example.com (User)</li>
                  <li>• jane.smith@example.com (User)</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="border-t pt-6 mt-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Instructions:</h3>
            <ol className="text-sm text-gray-700 space-y-2">
              <li>1. Click "Seed All Data" to populate your Firebase with sample data</li>
              <li>2. Check your Firebase Console to see the created collections</li>
              <li>3. Test the application with the seeded data</li>
              <li>4. You can also seed individual collections if needed</li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}
