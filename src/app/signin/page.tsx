"use client";

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useCart } from "@/context/CartContext";
import { useCartUI } from "@/context/CartUIContext";
import { signIn } from '@/lib/firebase-auth';

export default function SignInPage() {
  const { totalCount } = useCart();
  const { open } = useCartUI();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false
  });

  const [errors, setErrors] = useState<{[key: string]: string}>({});
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors: {[key: string]: string} = {};

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      try {
        setIsLoading(true);
        setErrors({});
        
        // Sign in with Firebase
        const user = await signIn(formData.email, formData.password);
        
        console.log('User login successful:', user);
        alert('Signed in successfully!');
        
        // Redirect to home page
        window.location.href = '/';
      } catch (error: any) {
        console.error('Sign in error:', error);
        
        // Handle specific Firebase auth errors
        let errorMessage = 'Sign in failed. Please try again.';
        
        if (error.code === 'auth/user-not-found') {
          errorMessage = 'No account found with this email address.';
        } else if (error.code === 'auth/wrong-password') {
          errorMessage = 'Incorrect password.';
        } else if (error.code === 'auth/invalid-email') {
          errorMessage = 'Invalid email address.';
        } else if (error.code === 'auth/too-many-requests') {
          errorMessage = 'Too many failed attempts. Please try again later.';
        }
        
        setErrors({ general: errorMessage });
        setFormData(prev => ({ ...prev, password: '' }));
      } finally {
        setIsLoading(false);
      }
    }
  };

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
            <Link href="/reviews" className="text-green-700 hover:text-green-400 font-medium">Reviews</Link>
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
            
            <Link href="/admin" className="px-3 py-2 text-red-600 hover:text-red-700 font-medium text-sm">Admin</Link>
            <Link href="/signup" className="px-4 py-2 bg-white text-green-700 rounded-full font-semibold border border-green-200 hover:bg-green-50 transition">Create Account</Link>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="flex min-h-screen">
        {/* Left Side - Form */}
        <div className="flex-1 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-20 xl:px-24">
          <div className="mx-auto w-full max-w-sm lg:w-96">
            <div>
              <h2 className="mt-6 text-3xl font-extrabold text-gray-900">
                Sign in to your account
              </h2>
              <p className="mt-2 text-sm text-gray-600">
                Don't have an account?{' '}
                <Link href="/signup" className="font-medium text-blue-600 hover:text-blue-500">
                  Sign up here
                </Link>
              </p>
            </div>

            <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
              <div className="space-y-4">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                    Email Address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    className={`mt-1 block w-full px-3 py-2 border rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-black ${
                      errors.email ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="Enter your email"
                  />
                  {errors.email && (
                    <p className="mt-1 text-sm text-red-600">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                    Password
                  </label>
                  <input
                    id="password"
                    name="password"
                    type="password"
                    required
                    value={formData.password}
                    onChange={handleInputChange}
                    className={`mt-1 block w-full px-3 py-2 border rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-black ${
                      errors.password ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="Enter your password"
                  />
                  {errors.password && (
                    <p className="mt-1 text-sm text-red-600">{errors.password}</p>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <input
                    id="rememberMe"
                    name="rememberMe"
                    type="checkbox"
                    checked={formData.rememberMe}
                    onChange={handleInputChange}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <label htmlFor="rememberMe" className="ml-2 block text-sm text-gray-900">
                    Remember me
                  </label>
                </div>

                <div className="text-sm">
                  <a href="#" className="font-medium text-blue-600 hover:text-blue-500">
                    Forgot your password?
                  </a>
                </div>
              </div>

              {errors.general && (
                <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-md">
                  <p className="text-sm text-red-600">{errors.general}</p>
                </div>
              )}

              <div>
                <button
                  type="submit"
                  disabled={isLoading}
                  className={`group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors ${
                    isLoading 
                      ? 'bg-blue-400 cursor-not-allowed' 
                      : 'bg-blue-600 hover:bg-blue-700'
                  }`}
                >
                  {isLoading ? (
                    <div className="flex items-center">
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Signing In...
                    </div>
                  ) : (
                    'Sign In'
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Right Side - Image/Content */}
        <div className="hidden lg:block lg:flex-1">
          <div className="h-full bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
            <div className="text-center p-8">
              <Image
                src="/images.jpeg"
                alt="Welcome to Samansiri Webmart"
                width={200}
                height={200}
                className="mx-auto rounded-full mb-6"
              />
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Welcome Back!
              </h3>
              <p className="text-gray-600 text-lg">
                Sign in to continue shopping and access your account.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-green-700 border-t mt-12">
        <div className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h4 className="text-lg font-bold text-white mb-2">SMSTORE</h4>
            <p className="text-sm text-white">Fresh groceries delivered fast. Quality you can trust.</p>
          </div>

          <div>
            <h5 className="font-semibold mb-2">Quick Links</h5>
            <ul className="text-sm text-white space-y-1">
              <li><Link href="/shop" className="hover:text-blue-400">Shop</Link></li>
              <li><Link href="/reviews" className="hover:text-blue-400">Reviews</Link></li>
              <li><a href="#about" className="hover:text-blue-400">About</a></li>
            </ul>
          </div>

          <div>
            <h5 className="font-semibold mb-2">Customer Service</h5>
            <ul className="text-sm text-white space-y-1">
              <li><a href="#" className="hover:text-blue-400">FAQ</a></li>
              <li><a href="#" className="hover:text-blue-400">Support</a></li>
            </ul>
          </div>

          <div>
            <h5 className="font-semibold mb-2">Contact</h5>
            <p className="text-sm text-white">Email: support@samansiriwebmart.example</p>
            <p className="text-sm text-white">Phone: +1 (555) 123-4567</p>
            <div className="mt-3 flex gap-3">
              <a href="#" className="text-sm text-white hover:text-blue-400">Terms</a>
              <a href="#" className="text-sm text-white hover:text-blue-400">Privacy</a>
            </div>
          </div>
        </div>

        <div className="bg-gray-50 py-4">
          <div className="max-w-6xl mx-auto px-6 text-sm text-gray-500 text-center">© {new Date().getFullYear()} Samansiri Webmart. All rights reserved.</div>
        </div>
      </footer>
    </div>
  );
}
