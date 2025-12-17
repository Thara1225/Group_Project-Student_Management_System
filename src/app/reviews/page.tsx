"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useCart } from "@/context/CartContext";
import { useCartUI } from "@/context/CartUIContext";
import { useProducts } from "@/context/ProductContext";
import { useReviews } from "@/context/ReviewContext";
import UserProfilePopup from "@/components/UserProfilePopup";

interface Review {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  productId: string;
  productName: string;
  rating: number;
  comment: string;
  date: string;
  status: 'pending' | 'approved' | 'rejected' | 'responded';
}

interface Inquiry {
  id: string;
  userName: string;
  userEmail: string;
  subject: string;
  message: string;
  date: string;
  status: 'pending' | 'responded';
}

export default function ReviewsPage() {
  const { totalCount } = useCart();
  const { open } = useCartUI();
  const { products } = useProducts();
  const { addReview } = useReviews();
  const [reviews, setReviews] = useState<Review[]>([]);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [reviewFormData, setReviewFormData] = useState({
    productId: '',
    productName: '',
    rating: 0,
    comment: '',
    userName: '',
    userEmail: ''
  });
  const [showInquiryForm, setShowInquiryForm] = useState(false);
  const [inquiryFormData, setInquiryFormData] = useState({
    userName: '',
    userEmail: '',
    subject: '',
    message: ''
  });
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [showUserProfile, setShowUserProfile] = useState(false);

  // Load reviews and check user authentication on component mount
  useEffect(() => {
    loadReviews();
    
    // Check if user is logged in
    const userAuth = localStorage.getItem('userAuthenticated');
    if (userAuth === 'true') {
      const userData = localStorage.getItem('currentUser');
      if (userData) {
        setCurrentUser(JSON.parse(userData));
      }
    }
  }, []);

  const loadReviews = () => {
    const savedReviews = localStorage.getItem('adminReviews');
    if (savedReviews) {
      const allReviews = JSON.parse(savedReviews);
      // Only show approved product reviews to customers (exclude inquiries)
      const approvedReviews = allReviews.filter((review: Review) => 
        review.status === 'approved' && review.productId !== 'inquiry'
      );
      setReviews(approvedReviews);
    } else {
      // Create some sample reviews
      const sampleReviews = [
        {
          id: '1',
          userId: 'user1',
          userName: 'John Smith',
          userEmail: 'john@example.com',
          productId: '1',
          productName: 'Fresh Apples',
          rating: 5,
          comment: 'Excellent quality! Fresh and delicious. Will definitely order again.',
          date: new Date().toISOString(),
          status: 'approved' as const
        },
        {
          id: '2',
          userId: 'user2',
          userName: 'Sarah Johnson',
          userEmail: 'sarah@example.com',
          productId: '2',
          productName: 'Organic Bananas',
          rating: 4,
          comment: 'Great product, fast delivery. Very satisfied with my purchase.',
          date: new Date(Date.now() - 86400000).toISOString(),
          status: 'approved' as const
        },
        {
          id: '3',
          userId: 'user3',
          userName: 'Mike Wilson',
          userEmail: 'mike@example.com',
          productId: '3',
          productName: 'Fresh Carrots',
          rating: 5,
          comment: 'Amazing service! The vegetables are always fresh and the delivery is super fast.',
          date: new Date(Date.now() - 172800000).toISOString(),
          status: 'approved' as const
        }
      ];
      setReviews(sampleReviews);
      localStorage.setItem('adminReviews', JSON.stringify(sampleReviews));
    }
  };

  const handleReviewInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setReviewFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleRatingChange = (rating: number) => {
    setReviewFormData(prev => ({
      ...prev,
      rating: rating
    }));
  };

  const handleProductSelect = (product: any) => {
    setSelectedProduct(product);
    setReviewFormData(prev => ({
      ...prev,
      productId: product.id,
      productName: product.name
    }));
    setShowReviewForm(true);
  };

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!reviewFormData.productId || !reviewFormData.rating || !reviewFormData.comment.trim() || 
        !reviewFormData.userName.trim() || !reviewFormData.userEmail.trim()) {
      alert('Please fill in all fields');
      return;
    }

    try {
      const newReviewData = {
        userId: 'guest',
        userName: reviewFormData.userName,
        userEmail: reviewFormData.userEmail,
        productId: reviewFormData.productId,
        productName: reviewFormData.productName,
        rating: reviewFormData.rating,
        comment: reviewFormData.comment,
        status: 'pending' as const
      };

      await addReview(newReviewData);

      // Reset form
      setReviewFormData({
        productId: '',
        productName: '',
        rating: 0,
        comment: '',
        userName: '',
        userEmail: ''
      });
      setSelectedProduct(null);
      setShowReviewForm(false);
      
      alert('Thank you for your review! It will be published after admin approval.');
    } catch (error) {
      console.error('Error submitting review:', error);
      alert('Failed to submit review. Please try again.');
    }
  };

  const handleInquiryInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setInquiryFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmitInquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!inquiryFormData.userName.trim() || !inquiryFormData.userEmail.trim() || 
        !inquiryFormData.subject.trim() || !inquiryFormData.message.trim()) {
      alert('Please fill in all fields');
      return;
    }

    try {
      // Create inquiry as a review entry for admin dashboard
      const newInquiryData = {
        userId: 'inquiry',
        userName: inquiryFormData.userName,
        userEmail: inquiryFormData.userEmail,
        productId: 'inquiry',
        productName: `Inquiry: ${inquiryFormData.subject}`,
        rating: 0, // No rating for inquiries
        comment: inquiryFormData.message,
        status: 'pending' as const
      };

      await addReview(newInquiryData);

      // Reset form
      setInquiryFormData({
        userName: '',
        userEmail: '',
        subject: '',
        message: ''
      });
      setShowInquiryForm(false);
      
      alert('Thank you for your inquiry! We will get back to you soon.');
    } catch (error) {
      console.error('Error submitting inquiry:', error);
      alert('Failed to submit inquiry. Please try again.');
    }
  };

  const checkAuthAndOpenCart = () => {
    const userAuth = localStorage.getItem('userAuthenticated');
    if (userAuth === 'true') {
      open();
    } else {
      alert('Please sign in to view your cart');
      window.location.href = '/signin';
    }
  };

  const averageRating = reviews.length > 0 
    ? (reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length).toFixed(1)
    : '0.0';

  const ratingCounts = [5, 4, 3, 2, 1].map(rating => ({
    rating,
    count: reviews.filter(review => review.rating === rating).length
  }));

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
            <a href="#reviews" className="text-green-700 hover:text-green-400 font-medium">Reviews</a>
            <a href="#about" className="text-green-700 hover:text-green-400 font-medium">About</a>
          </div>

          <div className="ml-auto flex items-center gap-3">
            <button onClick={checkAuthAndOpenCart} className="relative p-2 bg-white text-green-700 rounded-full border border-green-200 hover:bg-green-50 transition">
              <span className="sr-only">Open cart</span>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden>
                <path d="M3 3h2l.4 2M7 13h10l3-7H6.4M7 13L5.4 5M7 13l-2 8h14M10 21a1 1 0 1 0 0-2 1 1 0 0 0 0 2zm8 0a1 1 0 1 0 0-2 1 1 0 0 0 0 2z" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              {totalCount > 0 && (
                <span className="absolute -bottom-1 -right-1 w-2.5 h-2.5 rounded-full bg-red-500 ring-2 ring-white" aria-hidden></span>
              )}
            </button>
            
            {/* User Icon - Show when logged in */}
            {currentUser ? (
              <button
                onClick={() => setShowUserProfile(!showUserProfile)}
                className="relative p-2 bg-white text-green-700 rounded-full border border-green-200 hover:bg-green-50 transition"
              >
                <span className="sr-only">User profile</span>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden>
                  <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            ) : (
              <Link href="/signin" className="px-4 py-2 bg-green-600 text-white rounded-full font-semibold shadow hover:bg-green-700 transition">Sign In</Link>
            )}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header Section */}
        <div className="text-center mb-12 relative py-16 rounded-2xl overflow-hidden">
          {/* Background Image with Animation */}
          <div className="absolute inset-0">
            <Image 
              src="/bgt.jpg" 
              alt="Background" 
              fill 
              className="object-cover opacity-30 animate-float-dynamic" 
            />
            <div className="absolute inset-0 bg-gradient-to-br from-green-100/50 to-blue-100/50"></div>
          </div>
          
          {/* Content */}
          <div className="relative z-10">
            <h1 className="text-4xl font-bold text-gray-900 mb-4 drop-shadow-lg">Customer Reviews</h1>
            <p className="text-xl text-gray-700 mb-8 drop-shadow">See what our customers say about our products</p>
          </div>
          
          {/* Overall Rating */}
          <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-2xl shadow-2xl p-8 max-w-lg mx-auto border-2 border-yellow-200 relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-yellow-200 rounded-full opacity-20 animate-bounce-float"></div>
            <div className="absolute bottom-0 left-0 w-16 h-16 bg-orange-200 rounded-full opacity-25 animate-wave-float" style={{animationDelay: '1.5s'}}></div>
            <div className="absolute top-1/2 right-1/4 w-12 h-12 bg-yellow-300 rounded-full opacity-15 animate-spiral-float" style={{animationDelay: '3s'}}></div>
            
            <div className="relative z-10">
              <h3 className="text-lg font-semibold text-gray-800 mb-6 text-center">Overall Rating</h3>
              <div className="flex items-center justify-center mb-6">
                <div className="text-6xl font-bold text-yellow-600 mr-4 drop-shadow-lg">{averageRating}</div>
                <div className="flex items-center">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <svg
                      key={star}
                      className={`w-8 h-8 ${star <= parseFloat(averageRating) ? 'text-yellow-400' : 'text-gray-300'} drop-shadow-sm`}
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
              </div>
              <p className="text-gray-700 text-center font-medium">Based on {reviews.length} customer reviews</p>
              <div className="mt-4 text-center">
                <span className="inline-block bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-semibold">
                  ⭐ Excellent Quality
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Rating Breakdown */}
        <div className="bg-white rounded-lg shadow p-6 mb-8 relative overflow-hidden">
          {/* Background Animation for Rating Breakdown */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 left-0 w-28 h-28 opacity-18 animate-float-dynamic">
              <Image src="/bestdeal1.jpg" alt="" fill className="rounded-full object-cover" />
            </div>
            <div className="absolute bottom-0 right-0 w-24 h-24 opacity-16 animate-bounce-float" style={{animationDelay: '2s'}}>
              <Image src="/bestdeal2.jpg" alt="" fill className="rounded-full object-cover" />
            </div>
            <div className="absolute top-1/2 right-1/3 w-20 h-20 opacity-14 animate-wave-float" style={{animationDelay: '1s'}}>
              <Image src="/category1.jpg" alt="" fill className="rounded-full object-cover" />
            </div>
          </div>
          
          <div className="relative z-10">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Rating Breakdown</h3>
          <div className="space-y-2">
            {ratingCounts.map(({ rating, count }) => (
              <div key={rating} className="flex items-center">
                <span className="text-sm font-medium text-gray-700 w-8">{rating}</span>
                <div className="flex items-center ml-2">
                  <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                </div>
                <div className="flex-1 mx-2 bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-yellow-400 h-2 rounded-full" 
                    style={{ width: `${reviews.length > 0 ? (count / reviews.length) * 100 : 0}%` }}
                  ></div>
                </div>
                <span className="text-sm text-gray-600 w-8">{count}</span>
              </div>
            ))}
          </div>
          </div>
        </div>

        
        {/* Reviews List */}
        <div className="space-y-6 relative py-8 rounded-2xl overflow-hidden">
          {/* Background Animation for Reviews Section */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 left-0 w-36 h-36 opacity-20 animate-bounce-float">
              <Image src="/bestdeal1.jpg" alt="" fill className="rounded-full object-cover" />
            </div>
            <div className="absolute top-1/4 right-0 w-28 h-28 opacity-18 animate-wave-float" style={{animationDelay: '1.5s'}}>
              <Image src="/bestdeal2.jpg" alt="" fill className="rounded-full object-cover" />
            </div>
            <div className="absolute bottom-0 left-1/3 w-32 h-32 opacity-22 animate-spiral-float" style={{animationDelay: '3s'}}>
              <Image src="/category1.jpg" alt="" fill className="rounded-full object-cover" />
            </div>
            <div className="absolute top-1/2 right-1/4 w-24 h-24 opacity-16 animate-float-dynamic" style={{animationDelay: '2s'}}>
              <Image src="/category2.jpg" alt="" fill className="rounded-full object-cover" />
            </div>
            <div className="absolute bottom-1/4 right-0 w-30 h-30 opacity-19 animate-bounce-float" style={{animationDelay: '4s'}}>
              <Image src="/bestdeal3.jpg" alt="" fill className="rounded-full object-cover" />
            </div>
          </div>
          
          <div className="relative z-10">
            <h3 className="text-2xl font-semibold text-gray-900 mb-6 text-center">Customer Reviews ({reviews.length})</h3>
          </div>
          
          {reviews.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No reviews yet. Be the first to review a product!</p>
            </div>
          ) : (
            <div className="space-y-6">
              {reviews.map((review, index) => (
                <div key={review.id} className="bg-white rounded-lg shadow p-6 relative overflow-hidden group hover:shadow-lg transition-shadow duration-300">
                  {/* Dynamic background animation for each review */}
                  <div className={`absolute top-0 right-0 w-16 h-16 opacity-12 group-hover:opacity-20 transition-opacity duration-300 ${
                    index % 4 === 0 ? 'animate-bounce-float' : 
                    index % 4 === 1 ? 'animate-wave-float' : 
                    index % 4 === 2 ? 'animate-spiral-float' : 'animate-float-dynamic'
                  }`} style={{animationDelay: `${index * 0.5}s`}}>
                    <Image 
                      src={index % 3 === 0 ? '/category1.jpg' : 
                            index % 3 === 1 ? '/category2.jpg' : '/category3.jpg'} 
                      alt="" 
                      fill 
                      className="rounded-full object-cover" 
                    />
                  </div>
                  <div className={`absolute bottom-0 left-0 w-12 h-12 opacity-10 group-hover:opacity-15 transition-opacity duration-300 ${
                    index % 3 === 0 ? 'animate-float-dynamic' : 
                    index % 3 === 1 ? 'animate-bounce-float' : 'animate-wave-float'
                  }`} style={{animationDelay: `${index * 0.3}s`}}>
                    <Image 
                      src={index % 2 === 0 ? '/bg1.jpg' : '/bg2.jpg'} 
                      alt="" 
                      fill 
                      className="rounded-full object-cover" 
                    />
                  </div>
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h4 className="font-semibold text-gray-900">{review.userName}</h4>
                      <p className="text-sm text-gray-600">{review.productName}</p>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center mb-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <svg
                            key={star}
                            className={`w-4 h-4 ${star <= review.rating ? 'text-yellow-400' : 'text-gray-300'}`}
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        ))}
                      </div>
                      <p className="text-sm text-gray-500">
                        {new Date(review.date).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <p className="text-gray-700">{review.comment}</p>
                </div>
              ))}
            </div>
          )}
          </div>
        </div>

        {/* Write Review Section */}
        <div className="bg-white rounded-lg shadow p-6 mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Write a Review</h3>
          <p className="text-gray-600 mb-4">Choose a product to review:</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
            {products.slice(0, 6).map((product) => (
              <div
                key={product.id}
                onClick={() => handleProductSelect(product)}
                className="border border-gray-200 rounded-lg p-4 hover:border-green-500 hover:shadow-md transition cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <Image
                    src={product.image}
                    alt={product.name}
                    width={50}
                    height={50}
                    className="rounded-lg object-cover"
                  />
                  <div>
                    <h4 className="font-medium text-gray-900">{product.name}</h4>
                    <p className="text-sm text-gray-600">${product.price}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {showReviewForm && selectedProduct && (
            <div className="border-t pt-6">
              <h4 className="text-md font-medium text-gray-900 mb-4">
                Review for: {selectedProduct.name}
              </h4>
              <form onSubmit={handleSubmitReview} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Your Name</label>
                    <input
                      type="text"
                      name="userName"
                      value={reviewFormData.userName}
                      onChange={handleReviewInputChange}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 text-black"
                      placeholder="Enter your name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Your Email</label>
                    <input
                      type="email"
                      name="userEmail"
                      value={reviewFormData.userEmail}
                      onChange={handleReviewInputChange}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 text-black"
                      placeholder="Enter your email"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Rating</label>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => handleRatingChange(star)}
                        className={`w-8 h-8 ${
                          star <= reviewFormData.rating ? 'text-yellow-400' : 'text-gray-300'
                        } hover:text-yellow-400 transition`}
                      >
                        <svg fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      </button>
                    ))}
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Your Review</label>
                  <textarea
                    name="comment"
                    value={reviewFormData.comment}
                    onChange={handleReviewInputChange}
                    required
                    rows={4}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 text-black"
                    placeholder="Share your experience with this product..."
                  />
                </div>
                
                <div className="flex gap-3">
                  <button
                    type="submit"
                    className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
                  >
                    Submit Review
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowReviewForm(false);
                      setSelectedProduct(null);
                    }}
                    className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>

        {/* Inquiry Section */}
        <div className="bg-white rounded-lg shadow p-6 mb-8 relative overflow-hidden">
          {/* Background Animation for Inquiry Section */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 right-0 w-32 h-32 opacity-25 animate-bounce-float">
              <Image src="/category1.jpg" alt="" fill className="rounded-full object-cover" />
            </div>
            <div className="absolute bottom-0 left-0 w-24 h-24 opacity-22 animate-wave-float" style={{animationDelay: '1.5s'}}>
              <Image src="/category2.jpg" alt="" fill className="rounded-full object-cover" />
            </div>
            <div className="absolute top-1/2 right-1/4 w-20 h-20 opacity-18 animate-spiral-float" style={{animationDelay: '3s'}}>
              <Image src="/bestdeal1.jpg" alt="" fill className="rounded-full object-cover" />
            </div>
            <div className="absolute bottom-1/4 left-1/3 w-28 h-28 opacity-20 animate-float-dynamic" style={{animationDelay: '0.5s'}}>
              <Image src="/bestdeal2.jpg" alt="" fill className="rounded-full object-cover" />
            </div>
            <div className="absolute top-1/4 left-0 w-16 h-16 opacity-15 animate-bounce-float" style={{animationDelay: '2.5s'}}>
              <Image src="/category3.jpg" alt="" fill className="rounded-full object-cover" />
            </div>
            <div className="absolute bottom-1/3 right-0 w-22 h-22 opacity-16 animate-wave-float" style={{animationDelay: '4s'}}>
              <Image src="/category4.jpg" alt="" fill className="rounded-full object-cover" />
            </div>
          </div>
          
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Have a Question?</h3>
            <button
              onClick={() => setShowInquiryForm(!showInquiryForm)}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              {showInquiryForm ? 'Cancel' : 'Send Inquiry'}
            </button>
          </div>
          
          {showInquiryForm && (
            <form onSubmit={handleSubmitInquiry} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Your Name</label>
                  <input
                    type="text"
                    name="userName"
                    value={inquiryFormData.userName}
                    onChange={handleInquiryInputChange}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
                    placeholder="Enter your name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Your Email</label>
                  <input
                    type="email"
                    name="userEmail"
                    value={inquiryFormData.userEmail}
                    onChange={handleInquiryInputChange}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
                    placeholder="Enter your email"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
                <input
                  type="text"
                  name="subject"
                  value={inquiryFormData.subject}
                  onChange={handleInquiryInputChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
                  placeholder="What is your inquiry about?"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Your Message</label>
                <textarea
                  name="message"
                  value={inquiryFormData.message}
                  onChange={handleInquiryInputChange}
                  required
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
                  placeholder="Please describe your inquiry in detail..."
                />
              </div>
              
              <div className="flex gap-3">
                <button
                  type="submit"
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Send Inquiry
                </button>
                <button
                  type="button"
                  onClick={() => setShowInquiryForm(false)}
                  className="px-6 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          )}
          
          {!showInquiryForm && (
            <div className="text-center py-8">
              <div className="w-16 h-16 mx-auto mb-4 bg-blue-100 rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h4 className="text-lg font-medium text-gray-900 mb-2">Need Help?</h4>
              <p className="text-gray-600 mb-4">
                Have questions about our products, shipping, or anything else? We're here to help!
              </p>
              <button
                onClick={() => setShowInquiryForm(true)}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Send Us a Message
              </button>
            </div>
          )}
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

      {/* User Profile Popup */}
      {currentUser && (
        <UserProfilePopup
          user={currentUser}
          isOpen={showUserProfile}
          onClose={() => setShowUserProfile(false)}
        />
      )}
    </div>
  );
}
