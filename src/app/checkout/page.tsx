"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { useProducts } from "@/context/ProductContext";
import { useOrders } from "@/context/OrderContext";
import { useUserLevel } from "@/context/UserLevelContext";
import { useState, useEffect } from "react";

export default function CheckoutPage() {
  const { items, totalPrice, clear } = useCart();
  const { products, updateStock, getProductById } = useProducts();
  const { addOrder, clearOldData } = useOrders();
  const { updateUserLevel, getCODLimit } = useUserLevel();
  const [placed, setPlaced] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'cod'>('card');
  const [cardData, setCardData] = useState({
    number: '',
    expiry: '',
    cvv: '',
    name: ''
  });
  const [errors, setErrors] = useState<{[key: string]: string}>({});
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [shippingData, setShippingData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    postalCode: ''
  });
  const [codLimit, setCodLimit] = useState(3000);

  // Check authentication on component mount
  useEffect(() => {
    const checkAuth = () => {
      const userAuth = localStorage.getItem('userAuthenticated');
      const currentUser = localStorage.getItem('currentUser');
      
      if (userAuth === 'true' && currentUser) {
        setIsAuthenticated(true);
        const userData = JSON.parse(currentUser);
        setCurrentUser(userData);
        
        // Load COD limit based on user level
        console.log('💰 Loading COD limit for user:', userData);
        const limit = getCODLimit(userData.uid || userData.id);
        setCodLimit(limit);
        console.log('💰 COD limit set to:', limit);
      } else {
        // User is not authenticated, show error and redirect
        alert('You are not signed in. Please sign in first.');
        window.location.href = '/signin';
        return;
      }
      setIsLoading(false);
    };
    checkAuth();
  }, []);

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = matches && matches[0] || '';
    const parts = [];
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    if (parts.length) {
      return parts.join(' ');
    } else {
      return v;
    }
  };

  const formatExpiry = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    if (v.length >= 2) {
      return v.substring(0, 2) + '/' + v.substring(2, 4);
    }
    return v;
  };

  const validateCard = () => {
    const newErrors: {[key: string]: string} = {};
    
    // Card number validation
    const cardNumber = cardData.number.replace(/\s/g, '');
    if (!cardNumber) {
      newErrors.number = 'Card number is required';
    } else if (cardNumber.length < 13 || cardNumber.length > 19) {
      newErrors.number = 'Invalid card number length';
    } else if (!/^\d+$/.test(cardNumber)) {
      newErrors.number = 'Card number must contain only digits';
    }

    // Expiry validation
    if (!cardData.expiry) {
      newErrors.expiry = 'Expiry date is required';
    } else {
      const [month, year] = cardData.expiry.split('/');
      const currentDate = new Date();
      const currentYear = currentDate.getFullYear() % 100;
      const currentMonth = currentDate.getMonth() + 1;
      
      if (!month || !year || month.length !== 2 || year.length !== 2) {
        newErrors.expiry = 'Invalid format (MM/YY)';
      } else if (parseInt(month) < 1 || parseInt(month) > 12) {
        newErrors.expiry = 'Invalid month';
      } else if (parseInt(year) < currentYear || (parseInt(year) === currentYear && parseInt(month) < currentMonth)) {
        newErrors.expiry = 'Card has expired';
      }
    }

    // CVV validation
    if (!cardData.cvv) {
      newErrors.cvv = 'CVV is required';
    } else if (!/^\d{3,4}$/.test(cardData.cvv)) {
      newErrors.cvv = 'CVV must be 3-4 digits';
    }

    // Cardholder name validation
    if (!cardData.name.trim()) {
      newErrors.name = 'Cardholder name is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleCardInput = (field: string, value: string) => {
    let formattedValue = value;
    
    if (field === 'number') {
      formattedValue = formatCardNumber(value);
    } else if (field === 'expiry') {
      formattedValue = formatExpiry(value);
    } else if (field === 'cvv') {
      formattedValue = value.replace(/[^0-9]/g, '');
    }

    setCardData(prev => ({ ...prev, [field]: formattedValue }));
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleShippingInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setShippingData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const reduceStockForOrder = () => {
    console.log('🔍 Debug: reduceStockForOrder called');
    console.log('🔍 Debug: Cart items:', items);
    console.log('🔍 Debug: Available products:', products.map(p => ({ id: p.id, name: p.name, stock: p.stock })));
    
    // Check if all items have sufficient stock before reducing
    for (const item of items) {
      console.log(`🔍 Debug: Looking for product with ID: "${item.id.toString()}"`);
      let product = getProductById(item.id.toString());
      
      // Fallback: try to find by name if ID lookup fails
      if (!product) {
        console.log(`🔍 Debug: ID lookup failed, trying name lookup for "${item.name}"`);
        product = products.find(p => p.name.toLowerCase() === item.name.toLowerCase());
      }
      
      console.log(`🔍 Debug: Found product:`, product);
      
      if (!product) {
        console.error(`❌ Product not found: ID="${item.id.toString()}", Name="${item.name}"`);
        console.error(`❌ Available product IDs:`, products.map(p => p.id));
        console.error(`❌ Available product names:`, products.map(p => p.name));
        alert(`Product "${item.name}" not found in inventory.`);
        return false;
      }
      if (product.stock < item.quantity) {
        alert(`Insufficient stock for "${item.name}". Available: ${product.stock}, Required: ${item.quantity}`);
        return false;
      }
    }

    // Reduce stock for each item
    for (const item of items) {
      let product = getProductById(item.id.toString());
      
      // Fallback: try to find by name if ID lookup fails
      if (!product) {
        product = products.find(p => p.name.toLowerCase() === item.name.toLowerCase());
      }
      
      if (product) {
        const newStock = product.stock - item.quantity;
        updateStock(product.id, newStock);
      }
    }
    
    return true;
  };

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    
    console.log('🛒 Starting order placement process...');
    console.log('🛒 Cart items:', items);
    console.log('🛒 Total price:', totalPrice);
    console.log('🛒 Current user:', currentUser);
    console.log('🛒 Shipping data:', shippingData);
    console.log('🛒 Payment method:', paymentMethod);
    
    try {
      // Validate payment method
      if (paymentMethod === 'card') {
        if (!validateCard()) {
          console.log('❌ Card validation failed');
          return;
        }
      }
      
      // Validate required fields
      if (!shippingData.firstName || !shippingData.lastName || !shippingData.email || 
          !shippingData.phone || !shippingData.address || !shippingData.city || !shippingData.postalCode) {
        alert('Please fill in all shipping information fields.');
        console.log('❌ Shipping validation failed');
        return;
      }
      
      // Check if cart is empty
      if (items.length === 0) {
        alert('Your cart is empty. Please add items before placing an order.');
        console.log('❌ Cart is empty');
        return;
      }
      
      // Check if user is authenticated
      if (!currentUser || !currentUser.uid) {
        alert('You must be logged in to place an order.');
        console.log('❌ User not authenticated');
        return;
      }
      
      console.log('✅ All validations passed');
      
      // Reduce stock before placing order
      console.log('📦 Reducing stock for order...');
      if (!reduceStockForOrder()) {
        console.log('❌ Stock reduction failed');
        alert('Some items are out of stock. Please check your cart and try again.');
        return;
      }
      console.log('✅ Stock reduced successfully');
      
      // Create order data
      const orderData = {
        userId: currentUser.uid,
        total: totalPrice,
        items: items.map(item => ({
          id: item.id,
          name: item.name,
          price: item.price,
          quantity: item.quantity,
          image: item.image,
          category: item.category
        })),
        shippingAddress: shippingData,
        paymentMethod: paymentMethod
      };
      
      console.log('🛒 Order data to be sent:', orderData);
      
      // Place order with proper error handling
      console.log('🛒 Calling addOrder...');
      await addOrder(orderData);
      
      console.log('✅ Order placed successfully!');
      
      // Update user level after successful order
      console.log('🎯 Updating user level...');
      console.log('🎯 User ID:', currentUser.uid);
      console.log('🎯 Order Value:', totalPrice);
      console.log('🎯 Current User Object:', currentUser);
      
      try {
        await updateUserLevel(currentUser.uid, totalPrice);
        console.log('✅ User level updated successfully!');
      } catch (levelError) {
        console.error('❌ Error updating user level:', levelError);
        // Don't fail the order if level update fails
      }
      
      alert('Order placed successfully! Thank you for your purchase.');
      setPlaced(true);
      clear();
      
    } catch (error) {
      console.error('❌ Error placing order:', error);
      
      let errorMessage = 'Failed to place order. Please try again.';
      
      if (error instanceof Error) {
        console.error('❌ Error details:', {
          message: error.message,
          stack: error.stack
        });
        
        // Handle specific Firebase errors
        if (error.message.includes('permission')) {
          errorMessage = 'Permission denied. Please check your account status.';
        } else if (error.message.includes('network')) {
          errorMessage = 'Network error. Please check your internet connection.';
        } else if (error.message.includes('quota')) {
          errorMessage = 'Storage quota exceeded. Please contact support.';
        } else if (error.message.includes('invalid-argument')) {
          errorMessage = 'Invalid order data. Please check your information.';
        }
      }
      
      alert(errorMessage);
    }
  };

  // Show loading screen while checking authentication
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  // Show access denied if not authenticated
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Access Denied</h1>
          <p className="text-gray-600 mb-4">You need to be signed in to place an order.</p>
          <Link href="/signin" className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition">
            Sign In
          </Link>
        </div>
      </div>
    );
  }

  if (placed) {
    return (
      <main className="min-h-screen bg-gray-50">
        <section className="max-w-2xl mx-auto px-6 py-16 text-center text-black">
          <h1 className="text-2xl md:text-3xl font-extrabold text-black mb-4">Order placed!</h1>
          <p className="text-black">Thank you for your purchase. You will receive a confirmation email shortly.</p>
          <Link href="/shop" className="inline-block mt-6 px-4 py-2 bg-green-600 text-white rounded-full">Continue Shopping</Link>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50">
      <section className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 bg-white p-6 rounded-lg shadow text-black">
          <div className="flex justify-between items-center mb-4">
            <h1 className="text-xl font-bold text-black">Checkout</h1>
            <button
              onClick={() => {
                console.log('🧪 Debug Info:');
                console.log('Items:', items);
                console.log('Total:', totalPrice);
                console.log('User:', currentUser);
                console.log('Shipping:', shippingData);
                console.log('Payment:', paymentMethod);
              }}
              className="px-3 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700 transition"
            >
              Debug
            </button>
          </div>
          <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input 
              required 
              name="firstName"
              value={shippingData.firstName}
              onChange={handleShippingInput}
              className="border rounded px-3 py-2 text-black placeholder-gray-500" 
              placeholder="First name" 
            />
            <input 
              required 
              name="lastName"
              value={shippingData.lastName}
              onChange={handleShippingInput}
              className="border rounded px-3 py-2 text-black placeholder-gray-500" 
              placeholder="Last name" 
            />
            <input 
              required 
              name="email"
              value={shippingData.email}
              onChange={handleShippingInput}
              className="md:col-span-2 border rounded px-3 py-2 text-black placeholder-gray-500" 
              placeholder="Email" 
              type="email" 
            />
            <input 
              required 
              name="phone"
              value={shippingData.phone}
              onChange={handleShippingInput}
              className="md:col-span-2 border rounded px-3 py-2 text-black placeholder-gray-500" 
              placeholder="Phone number" 
              type="tel" 
            />
            <input 
              required 
              name="address"
              value={shippingData.address}
              onChange={handleShippingInput}
              className="md:col-span-2 border rounded px-3 py-2 text-black placeholder-gray-500" 
              placeholder="Address" 
            />
            <input 
              required 
              name="city"
              value={shippingData.city}
              onChange={handleShippingInput}
              className="border rounded px-3 py-2 text-black placeholder-gray-500" 
              placeholder="City" 
            />
            <input 
              required 
              name="postalCode"
              value={shippingData.postalCode}
              onChange={handleShippingInput}
              className="border rounded px-3 py-2 text-black placeholder-gray-500" 
              placeholder="Postal code" 
            />
            
            {/* Payment Method Selection */}
            <div className="md:col-span-2">
              <h3 className="text-lg font-semibold text-black mb-3">Payment Method</h3>
              <div className="space-y-3">
                <label className="flex items-center space-x-3 cursor-pointer">
                  <input type="radio" name="payment" value="card" checked={paymentMethod === 'card'} onChange={(e) => setPaymentMethod(e.target.value as 'card')} className="text-green-600" />
                  <span className="text-black">Card</span>
                  <div className="flex space-x-1 ml-2">
                    <div className="w-6 h-4 bg-blue-600 rounded flex items-center justify-center">
                      <span className="text-white text-xs font-bold">V</span>
                    </div>
                    <div className="w-6 h-4 bg-red-600 rounded flex items-center justify-center">
                      <span className="text-white text-xs font-bold">M</span>
                    </div>
                  </div>
                </label>
                <label className="flex items-center space-x-3 cursor-pointer">
                  <input 
                    type="radio" 
                    name="payment" 
                    value="cod" 
                    checked={paymentMethod === 'cod'} 
                    onChange={(e) => setPaymentMethod(e.target.value as 'cod')} 
                    className="text-green-600"
                    disabled={totalPrice > codLimit}
                  />
                  <span className="text-black">Cash on Delivery</span>
                  <div className="flex flex-col">
                    <span className="text-green-600 text-sm">Limit: Rs {codLimit.toLocaleString()}</span>
                    {totalPrice > codLimit && (
                      <span className="text-red-600 text-sm">(Exceeds your COD limit)</span>
                    )}
                  </div>
                </label>
              </div>
            </div>

            {/* Card Payment Fields */}
            {paymentMethod === 'card' && (
              <div className="md:col-span-2 space-y-4">
                {/* Cardholder Name */}
                <div>
                  <input 
                    required 
                    className={`w-full border rounded px-3 py-2 text-black placeholder-gray-500 ${errors.name ? 'border-red-500' : 'border-gray-300'}`}
                    placeholder="Cardholder Name" 
                    value={cardData.name}
                    onChange={(e) => handleCardInput('name', e.target.value)}
                    maxLength={50}
                  />
                  {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
                </div>

                {/* Card Number */}
                <div className="relative">
                  <input 
                    required 
                    className={`w-full border rounded px-3 py-2 pr-20 text-black placeholder-gray-500 ${errors.number ? 'border-red-500' : 'border-gray-300'}`}
                    placeholder="1234 5678 9012 3456" 
                    value={cardData.number}
                    onChange={(e) => handleCardInput('number', e.target.value)}
                    maxLength={19}
                  />
                  {/* Card Icons */}
                  <div className="absolute right-3 top-1/2 transform -translate-y-1/2 flex space-x-1">
                    <div className="w-8 h-5 bg-blue-600 rounded flex items-center justify-center">
                      <span className="text-white text-xs font-bold">V</span>
                    </div>
                    <div className="w-8 h-5 bg-red-600 rounded flex items-center justify-center">
                      <span className="text-white text-xs font-bold">M</span>
                    </div>
                  </div>
                  {errors.number && <p className="text-red-500 text-sm mt-1">{errors.number}</p>}
                </div>

                {/* Expiry and CVV */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <input 
                      required 
                      className={`w-full border rounded px-3 py-2 text-black placeholder-gray-500 ${errors.expiry ? 'border-red-500' : 'border-gray-300'}`}
                      placeholder="MM/YY" 
                      value={cardData.expiry}
                      onChange={(e) => handleCardInput('expiry', e.target.value)}
                      maxLength={5}
                    />
                    {errors.expiry && <p className="text-red-500 text-sm mt-1">{errors.expiry}</p>}
                  </div>
                  <div>
                    <input 
                      required 
                      className={`w-full border rounded px-3 py-2 text-black placeholder-gray-500 ${errors.cvv ? 'border-red-500' : 'border-gray-300'}`}
                      placeholder="CVV" 
                      value={cardData.cvv}
                      onChange={(e) => handleCardInput('cvv', e.target.value)}
                      maxLength={4}
                      type="password"
                    />
                    {errors.cvv && <p className="text-red-500 text-sm mt-1">{errors.cvv}</p>}
                  </div>
                </div>

                {/* Security Notice */}
                <div className="bg-blue-50 border border-blue-200 rounded p-3">
                  <p className="text-blue-800 text-sm">
                    🔒 Your payment information is secure and encrypted. We never store your card details.
                  </p>
                </div>
              </div>
            )}

            {/* Cash on Delivery Fields */}
            {paymentMethod === 'cod' && (
              <div className="md:col-span-2 space-y-3">
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <div className="flex items-center space-x-2 mb-2">
                    <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <h3 className="font-semibold text-blue-800">Cash on Delivery Information</h3>
                  </div>
                  <div className="text-sm text-blue-700 space-y-1">
                    <p>• Your current COD limit: <span className="font-semibold">Rs {codLimit.toLocaleString()}</span></p>
                    <p>• Order total: <span className="font-semibold">Rs {totalPrice.toLocaleString()}</span></p>
                    {totalPrice <= codLimit ? (
                      <p className="text-green-700 font-medium">✓ COD is available for this order</p>
                    ) : (
                      <p className="text-red-700 font-medium">✗ Order exceeds your COD limit</p>
                    )}
                  </div>
                </div>
                <input required className="border rounded px-3 py-2 text-black placeholder-gray-500 w-full" placeholder="NIC Number" />
              </div>
            )}

            <div className="md:col-span-2 flex justify-between">
              <Link 
                href="/shop"
                className="px-4 py-2 rounded-full border border-red-500 text-red-600 hover:bg-red-50 transition"
              >
                Cancel
              </Link>
              <button 
                type="submit"
                disabled={paymentMethod === 'cod' && totalPrice > codLimit}
                className={`px-4 py-2 rounded-full ${paymentMethod === 'cod' && totalPrice > codLimit ? 'bg-gray-400 text-gray-600 cursor-not-allowed' : 'bg-green-600 text-white hover:bg-green-700'}`}
              >
                {paymentMethod === 'cod' && totalPrice > codLimit ? 'COD Limit Exceeded' : 'Place Order'}
              </button>
            </div>
          </form>
        </div>
        <div>
          <div className="bg-white p-6 rounded-lg shadow text-black">
            <h2 className="font-semibold mb-3 text-black">Order Summary</h2>
            <ul className="text-sm space-y-1 text-black">
              {items.map((i) => (
                <li key={i.id} className="flex justify-between"><span className="text-black">{i.name} × {i.quantity}</span><span className="text-black">Rs {(i.price * i.quantity).toFixed(2)}</span></li>
              ))}
            </ul>
            <div className="mt-4 flex justify-between font-semibold text-black">
              <span className="text-black">Total</span>
              <span className="text-black">Rs {totalPrice.toFixed(2)}</span>
            </div>
            
            {/* COD Limit Information */}
            <div className="mt-4 pt-4 border-t border-gray-200">
              <div className="bg-gray-50 rounded-lg p-3">
                <div className="flex items-center space-x-2 mb-2">
                  <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                  </svg>
                  <span className="text-sm font-medium text-gray-700">Cash on Delivery</span>
                </div>
                <div className="text-sm text-gray-600 space-y-1">
                  <p>Your COD limit: <span className="font-semibold text-blue-600">Rs {codLimit.toLocaleString()}</span></p>
                  {paymentMethod === 'cod' && (
                    <p className={totalPrice <= codLimit ? 'text-green-600' : 'text-red-600'}>
                      {totalPrice <= codLimit ? '✓ Available for this order' : '✗ Exceeds limit - use card payment'}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}


