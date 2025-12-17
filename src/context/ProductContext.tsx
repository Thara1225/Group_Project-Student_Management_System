"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { productService, Product } from '@/lib/firebase-services';

interface ProductContextType {
  products: Product[];
  loading: boolean;
  error: string | null;
  addProduct: (product: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  updateProduct: (id: string, product: Partial<Product>) => Promise<void>;
  deleteProduct: (id: string) => Promise<void>;
  updateStock: (id: string, stock: number) => Promise<void>;
  getProductById: (id: string) => Product | undefined;
  getProductsByCategory: (category: string) => Product[];
  refreshProducts: () => Promise<void>;
}

const ProductContext = createContext<ProductContextType | undefined>(undefined);

export function ProductProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Load products from Firebase on mount
  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      setLoading(true);
      setError(null);
      const productsData = await productService.getAllProducts();
      
      // Convert Firebase Timestamps to strings for frontend compatibility
      const convertedProducts = productsData.map(product => ({
        ...product,
        createdAt: product.createdAt ? product.createdAt.toDate().toISOString() : new Date().toISOString(),
        updatedAt: product.updatedAt ? product.updatedAt.toDate().toISOString() : new Date().toISOString()
      }));
      
      console.log('Loaded products from Firebase:', convertedProducts);
      setProducts(convertedProducts);
    } catch (err) {
      console.error('Error loading products:', err);
      setError('Failed to load products');
      // Fallback to localStorage if Firebase fails
      const savedProducts = localStorage.getItem('adminProducts');
      if (savedProducts) {
        try {
          const parsedProducts = JSON.parse(savedProducts);
          setProducts(parsedProducts);
        } catch (parseError) {
          console.error('Error parsing localStorage products:', parseError);
        }
      }
    } finally {
      setLoading(false);
    }
  };

  const addProduct = async (productData: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>) => {
    try {
      setError(null);
      console.log('Adding product to Firebase:', productData);
      const productId = await productService.createProduct(productData);
      console.log('Product created with ID:', productId);
      // Refresh products from Firebase
      await loadProducts();
      console.log('Products refreshed after add');
    } catch (err) {
      console.error('Error adding product:', err);
      setError('Failed to add product');
      throw err;
    }
  };

  const updateProduct = async (id: string, productData: Partial<Product>) => {
    try {
      setError(null);
      console.log('Updating product in Firebase:', id, productData);
      await productService.updateProduct(id, productData);
      console.log('Product updated successfully');
      // Refresh products from Firebase
      await loadProducts();
      console.log('Products refreshed after update');
    } catch (err) {
      console.error('Error updating product:', err);
      setError('Failed to update product');
      throw err;
    }
  };

  const deleteProduct = async (id: string) => {
    try {
      setError(null);
      console.log('Deleting product from Firebase:', id);
      await productService.deleteProduct(id);
      console.log('Product deleted successfully');
      // Refresh products from Firebase
      await loadProducts();
      console.log('Products refreshed after delete');
    } catch (err) {
      console.error('Error deleting product:', err);
      setError('Failed to delete product');
      throw err;
    }
  };

  const updateStock = async (id: string, stock: number) => {
    try {
      setError(null);
      await productService.updateProduct(id, { stock });
      // Refresh products from Firebase
      await loadProducts();
    } catch (err) {
      console.error('Error updating stock:', err);
      setError('Failed to update stock');
      throw err;
    }
  };

  const getProductById = (id: string) => {
    console.log(`🔍 ProductContext: Looking for product with ID: "${id}"`);
    console.log(`🔍 ProductContext: Available products:`, products.map(p => ({ id: p.id, name: p.name })));
    const found = products.find(p => p.id === id);
    console.log(`🔍 ProductContext: Found product:`, found);
    return found;
  };

  const getProductsByCategory = (category: string) => {
    return products.filter(p => p.category === category);
  };

  const refreshProducts = async () => {
    await loadProducts();
  };

  const value = {
    products,
    loading,
    error,
    addProduct,
    updateProduct,
    deleteProduct,
    updateStock,
    getProductById,
    getProductsByCategory,
    refreshProducts
  };

  return (
    <ProductContext.Provider value={value}>
      {children}
    </ProductContext.Provider>
  );
}

export function useProducts() {
  const context = useContext(ProductContext);
  if (context === undefined) {
    throw new Error('useProducts must be used within a ProductProvider');
  }
  return context;
}
