"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { productService } from '@/lib/firebase-services';

export default function DebugPage() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [testResult, setTestResult] = useState<string>('');

  useEffect(() => {
    testFirebaseConnection();
  }, []);

  const testFirebaseConnection = async () => {
    try {
      setLoading(true);
      setError(null);
      
      console.log('Testing Firebase connection...');
      const productsData = await productService.getAllProducts();
      console.log('Firebase products:', productsData);
      
      setProducts(productsData);
      setTestResult(`✅ Successfully loaded ${productsData.length} products from Firebase`);
    } catch (err) {
      console.error('Firebase connection error:', err);
      setError(`❌ Firebase Error: ${err}`);
      setTestResult(`❌ Failed to connect to Firebase: ${err}`);
    } finally {
      setLoading(false);
    }
  };

  const testAddProduct = async () => {
    try {
      const testProduct = {
        name: 'Test Product ' + Date.now(),
        price: 9.99,
        description: 'This is a test product',
        image: '/test.jpg',
        category: 'Test Category',
        stock: 10
      };
      
      console.log('Adding test product:', testProduct);
      const productId = await productService.createProduct(testProduct);
      console.log('Product created with ID:', productId);
      
      setTestResult(`✅ Test product created successfully with ID: ${productId}`);
      
      // Refresh products
      await testFirebaseConnection();
    } catch (err) {
      console.error('Error adding test product:', err);
      setTestResult(`❌ Failed to add test product: ${err}`);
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
          <h1 className="text-3xl font-bold text-gray-900">Firebase Debug Page</h1>
          <p className="mt-2 text-gray-600">
            Test Firebase connection and product operations
          </p>
        </div>

        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Firebase Connection Test</h2>
          
          <div className="mb-4">
            <button
              onClick={testFirebaseConnection}
              disabled={loading}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
            >
              {loading ? 'Testing...' : 'Test Firebase Connection'}
            </button>
            
            <button
              onClick={testAddProduct}
              className="ml-4 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              Add Test Product
            </button>
          </div>

          {testResult && (
            <div className={`p-4 rounded-md ${
              testResult.includes('✅') 
                ? 'bg-green-50 border border-green-200 text-green-800' 
                : 'bg-red-50 border border-red-200 text-red-800'
            }`}>
              {testResult}
            </div>
          )}

          {error && (
            <div className="p-4 bg-red-50 border border-red-200 text-red-800 rounded-md">
              {error}
            </div>
          )}
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Products from Firebase</h2>
          
          {loading ? (
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
              <p className="mt-2 text-gray-600">Loading products...</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Price</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Stock</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Created At</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {products.map((product, index) => (
                    <tr key={product.id || index}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {product.id || 'No ID'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {product.name || 'No Name'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        ${product.price || 0}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {product.category || 'No Category'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {product.stock || 0}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {product.createdAt ? 
                          (typeof product.createdAt === 'object' ? 
                            product.createdAt.toDate().toISOString() : 
                            product.createdAt
                          ) : 'No Date'
                        }
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              
              {products.length === 0 && (
                <div className="text-center py-8 text-gray-500">
                  No products found in Firebase
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
