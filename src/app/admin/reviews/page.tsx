"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useCart } from "@/context/CartContext";
import { useCartUI } from "@/context/CartUIContext";
import { useReviews } from "@/context/ReviewContext";
import { Review } from "@/lib/firebase-services";
import { useReportGeneration } from "@/hooks/useReportGeneration";

// Extended interface for admin display
interface AdminReview extends Review {
  date?: string;
}

export default function ReviewsManagementPage() {
  const { totalCount } = useCart();
  const { open } = useCartUI();
  const { reviews, loading: reviewsLoading, error: reviewsError, updateReview, deleteReview } = useReviews();
  const { state: reportState, generateReviewReport } = useReportGeneration();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [hasPermission, setHasPermission] = useState(false);
  const [currentAdmin, setCurrentAdmin] = useState<any>(null);
  const [filterStatus, setFilterStatus] = useState<'all' | 'pending' | 'approved' | 'rejected' | 'responded'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [editingReview, setEditingReview] = useState<AdminReview | null>(null);
  const [editFormData, setEditFormData] = useState({
    userName: '',
    userEmail: '',
    productName: '',
    rating: 0,
    comment: '',
    status: 'pending' as 'pending' | 'approved' | 'rejected' | 'responded'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deletingReviewId, setDeletingReviewId] = useState<string | null>(null);

  // Check authentication and permissions on component mount
  useEffect(() => {
    const checkAuth = () => {
      const adminAuth = localStorage.getItem('adminAuthenticated');
      if (adminAuth === 'true') {
        setIsAuthenticated(true);
        // Load current admin info and check permissions
        const currentAdminData = localStorage.getItem('currentAdmin');
        if (currentAdminData) {
          const admin = JSON.parse(currentAdminData);
          setCurrentAdmin(admin);
          // Check if admin has reviews permission
          if (admin.permissions && admin.permissions.reviews) {
            setHasPermission(true);
            // Reviews are now loaded automatically via useReviews context
          } else {
            setHasPermission(false);
          }
        }
      } else {
        window.location.href = '/admin';
      }
      setIsLoading(false);
    };
    checkAuth();
  }, []);

  // Reviews are now loaded from Firebase via useReviews context
  // No need for local loadReviews function

  const updateReviewStatus = async (reviewId: string, status: 'pending' | 'approved' | 'rejected' | 'responded') => {
    try {
      await updateReview(reviewId, { status });
    } catch (err) {
      console.error('Error updating review status:', err);
    }
  };

  const handleDeleteReview = async (reviewId: string) => {
    if (confirm('Are you sure you want to delete this review?')) {
      try {
        setDeletingReviewId(reviewId);
        await deleteReview(reviewId);
      } catch (err) {
        console.error('Error deleting review:', err);
      } finally {
        setDeletingReviewId(null);
      }
    }
  };

  const handleEditReview = (review: Review) => {
    setEditingReview(review as AdminReview);
    setEditFormData({
      userName: review.userName || '',
      userEmail: review.userEmail || '',
      productName: review.productName || '',
      rating: review.rating || 0,
      comment: review.comment || '',
      status: review.status || 'pending'
    });
  };

  const handleEditInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setEditFormData(prev => ({
      ...prev,
      [name]: name === 'rating' ? parseInt(value) || 0 : value
    }));
  };

  const handleUpdateReview = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!editingReview) return;

    if (!editFormData.userName.trim() || !editFormData.comment.trim()) {
      alert('Please fill in all required fields');
      return;
    }

    try {
      setIsSubmitting(true);
      await updateReview(editingReview.id!, {
        userName: editFormData.userName,
        rating: editFormData.rating,
        comment: editFormData.comment,
        status: editFormData.status
      });
      setEditingReview(null);
      setEditFormData({
        userName: '',
        userEmail: '',
        productName: '',
        rating: 0,
        comment: '',
        status: 'pending'
      });
      alert('Review updated successfully!');
    } catch (err) {
      console.error('Error updating review:', err);
      alert('Failed to update review. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancelEdit = () => {
    setEditingReview(null);
    setEditFormData({
      userName: '',
      userEmail: '',
      productName: '',
      rating: 0,
      comment: '',
      status: 'pending'
    });
  };

  const filteredReviews = reviews.filter(review => {
    const matchesStatus = filterStatus === 'all' || (review as any).status === filterStatus;
    const matchesSearch = (review.userName || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
                         ((review as any).productName || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
                         (review.comment || '').toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'rejected': return 'bg-red-100 text-red-800';
      case 'responded': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span key={i} className={i < rating ? 'text-yellow-400' : 'text-gray-300'}>
        ★
      </span>
    ));
  };

  const handleLogout = () => {
    localStorage.removeItem('adminAuthenticated');
    window.location.href = '/admin';
  };

  const handleGenerateReviewReport = async () => {
    try {
      // Separate reviews and inquiries
      const productReviews = reviews.filter(review => review.productId !== 'inquiry');
      const inquiries = reviews.filter(review => review.productId === 'inquiry');
      
      // Calculate summary data
      const totalReviews = productReviews.length;
      const totalInquiries = inquiries.length;
      const averageRating = productReviews.length > 0 
        ? productReviews.reduce((sum, review) => sum + (review.rating || 0), 0) / productReviews.length 
        : 0;
      
      const statusBreakdown = {
        pending: reviews.filter(r => (r as any).status === 'pending').length,
        approved: reviews.filter(r => (r as any).status === 'approved').length,
        rejected: reviews.filter(r => (r as any).status === 'rejected').length,
        responded: reviews.filter(r => (r as any).status === 'responded').length
      };

      const reportData = {
        reviews: productReviews,
        inquiries,
        summary: {
          totalReviews,
          totalInquiries,
          averageRating,
          statusBreakdown
        }
      };

      await generateReviewReport(reportData, {
        title: 'Reviews and Inquiry Management Report',
        subtitle: `Generated on ${new Date().toLocaleDateString()} by ${currentAdmin?.adminID || 'Admin'}`,
        includeSummary: true
      });

      if (reportState.success) {
        alert('Reviews and inquiry report generated and downloaded successfully!');
      }
    } catch (error) {
      console.error('Error generating review report:', error);
      alert('Failed to generate review report. Please try again.');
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
          <p className="text-gray-600 mb-4">You need to be logged in as admin to access this page.</p>
          <Link href="/admin" className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition">
            Go to Admin Login
          </Link>
        </div>
      </div>
    );
  }

  // Show permission denied screen if admin doesn't have reviews permission
  if (!hasPermission) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto p-8">
          <div className="w-16 h-16 mx-auto mb-4 bg-red-100 rounded-full flex items-center justify-center">
            <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Access Denied</h1>
          <p className="text-gray-600 mb-6">
            You don't have permission to access the Reviews management section.
          </p>
          <div className="space-y-3">
            <Link 
              href="/admin" 
              className="inline-block px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              Back to Admin Dashboard
            </Link>
            <p className="text-sm text-gray-500">
              Contact your administrator if you need access to this section.
            </p>
          </div>
        </div>
      </div>
    );
  }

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
            <button onClick={open} className="relative p-2 bg-white text-green-700 rounded-full border border-green-200 hover:bg-green-50 transition">
              <span className="sr-only">Open cart</span>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden>
                <path d="M3 3h2l.4 2M7 13h10l3-7H6.4M7 13L5.4 5M7 13l-2 8h14M10 21a1 1 0 1 0 0-2 1 1 0 0 0 0 2zm8 0a1 1 0 1 0 0-2 1 1 0 0 0 0 2z" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              {totalCount > 0 && (
                <span className="absolute -bottom-1 -right-1 w-2.5 h-2.5 rounded-full bg-red-500 ring-2 ring-white" aria-hidden></span>
              )}
            </button>
            
            <button
              onClick={handleLogout}
              className="px-4 py-2 bg-red-600 text-white rounded-full font-semibold shadow hover:bg-red-700 transition"
            >
              Sign Out
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-4">
            <Link href="/admin" className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition">
              ← Back to Admin Panel
            </Link>
          </div>
          <h1 className="text-3xl font-bold text-gray-900">Reviews Management</h1>
          <p className="mt-2 text-gray-600">Manage customer reviews and ratings</p>
        </div>

        {/* Filters and Search */}
        <div className="mb-6 bg-white rounded-lg shadow p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <input
                type="text"
                placeholder="Search reviews..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 text-black"
              />
            </div>
            <div className="flex gap-2">
              <button
                onClick={handleGenerateReviewReport}
                disabled={reportState.isGenerating}
                className={`px-4 py-2 rounded-md text-sm font-medium flex items-center gap-2 ${
                  reportState.isGenerating 
                    ? 'bg-gray-400 cursor-not-allowed text-white' 
                    : 'bg-blue-600 hover:bg-blue-700 text-white'
                }`}
              >
                {reportState.isGenerating ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    Generating...
                  </>
                ) : (
                  <>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    Generate Report
                  </>
                )}
              </button>
              <button
                onClick={() => setFilterStatus('all')}
                className={`px-4 py-2 rounded-md text-sm font-medium ${
                  filterStatus === 'all' ? 'bg-green-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                All ({reviews.length})
              </button>
              <button
                onClick={() => setFilterStatus('pending')}
                className={`px-4 py-2 rounded-md text-sm font-medium ${
                  filterStatus === 'pending' ? 'bg-yellow-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                Pending ({reviews.filter(r => r.status === 'pending').length})
              </button>
              <button
                onClick={() => setFilterStatus('approved')}
                className={`px-4 py-2 rounded-md text-sm font-medium ${
                  filterStatus === 'approved' ? 'bg-green-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                Approved ({reviews.filter(r => r.status === 'approved').length})
              </button>
              <button
                onClick={() => setFilterStatus('rejected')}
                className={`px-4 py-2 rounded-md text-sm font-medium ${
                  filterStatus === 'rejected' ? 'bg-red-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                Rejected ({reviews.filter(r => r.status === 'rejected').length})
              </button>
              <button
                onClick={() => setFilterStatus('responded')}
                className={`px-4 py-2 rounded-md text-sm font-medium ${
                  filterStatus === 'responded' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                Responded ({reviews.filter(r => r.status === 'responded').length})
              </button>
            </div>
          </div>
        </div>

        {/* Report Generation Status */}
        {reportState.error && (
          <div className="mb-6 bg-red-50 border border-red-200 rounded-lg p-4">
            <div className="flex items-center">
              <svg className="w-5 h-5 text-red-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
              <p className="text-red-700">{reportState.error}</p>
            </div>
          </div>
        )}

        {reportState.success && (
          <div className="mb-6 bg-green-50 border border-green-200 rounded-lg p-4">
            <div className="flex items-center">
              <svg className="w-5 h-5 text-green-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="text-green-700">Reviews and inquiry report generated and downloaded successfully!</p>
            </div>
          </div>
        )}

        {/* Reviews List */}
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Customer Reviews & Inquiries</h2>
          </div>

          {reviewsLoading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
              <p className="text-gray-600">Loading reviews...</p>
            </div>
          ) : reviewsError ? (
            <div className="text-center py-12">
              <div className="text-red-400 mb-4">
                <svg className="mx-auto h-12 w-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">Error loading reviews</h3>
              <p className="text-gray-500">{reviewsError}</p>
            </div>
          ) : filteredReviews.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-gray-400 mb-4">
                <svg className="mx-auto h-12 w-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No reviews found</h3>
              <p className="text-gray-500">No reviews match your current filters.</p>
            </div>
          ) : (
            <div className="divide-y divide-gray-200">
              {filteredReviews.map((review) => (
                <div key={review.id} className="p-6 hover:bg-gray-50">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-medium text-gray-900">{review.userName || 'Unknown User'}</h3>
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor((review as any).status || 'pending')}`}>
                          {((review as any).status || 'pending').charAt(0).toUpperCase() + ((review as any).status || 'pending').slice(1)}
                        </span>
                      </div>
                      
                      {review.productId === 'inquiry' ? (
                        <div className="flex items-center gap-2 mb-2">
                          <span className="px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-full">
                            Inquiry
                          </span>
                          <span className="text-sm text-gray-500">No rating</span>
                        </div>
                      ) : (
                        <div className="flex items-center gap-2 mb-2">
                          <div className="flex">
                            {renderStars(review.rating || 0)}
                          </div>
                          <span className="text-sm text-gray-500">({review.rating || 0}/5)</span>
                        </div>
                      )}
                      
                      <p className="text-gray-700 mb-2">{review.comment || 'No comment'}</p>
                      
                      <div className="text-sm text-gray-500">
                        <p><strong>{review.productId === 'inquiry' ? 'Subject:' : 'Product:'}</strong> {review.productName || 'Unknown Product'}</p>
                        <p><strong>Email:</strong> {review.userEmail || 'No email'}</p>
                        <p><strong>Date:</strong> {
                          (() => {
                            const dateStr = (review as AdminReview).date || review.createdAt;
                            if (typeof dateStr === 'string') {
                              return new Date(dateStr).toLocaleDateString();
                            } else if (dateStr && typeof dateStr === 'object' && 'toDate' in dateStr) {
                              return dateStr.toDate().toLocaleDateString();
                            } else {
                              return new Date().toLocaleDateString();
                            }
                          })()
                        }</p>
                      </div>
                    </div>
                    
                    <div className="flex flex-col gap-2 ml-4">
                      {review.status === 'pending' && (
                        <>
                          <button
                            onClick={() => updateReviewStatus(review.id!, review.productId === 'inquiry' ? 'responded' : 'approved')}
                            className="px-3 py-1 bg-green-600 text-white text-sm rounded hover:bg-green-700 transition"
                          >
                            {review.productId === 'inquiry' ? 'Mark as Responded' : 'Approve'}
                          </button>
                          <button
                            onClick={() => updateReviewStatus(review.id!, 'rejected')}
                            className="px-3 py-1 bg-red-600 text-white text-sm rounded hover:bg-red-700 transition"
                          >
                            {review.productId === 'inquiry' ? 'Dismiss' : 'Reject'}
                          </button>
                        </>
                      )}
                      
                      {review.status === 'approved' && (
                        <button
                          onClick={() => updateReviewStatus(review.id!, 'rejected')}
                          className="px-3 py-1 bg-red-600 text-white text-sm rounded hover:bg-red-700 transition"
                        >
                          Reject
                        </button>
                      )}
                      
                      {review.status === 'rejected' && (
                        <button
                          onClick={() => updateReviewStatus(review.id!, 'approved')}
                          className="px-3 py-1 bg-green-600 text-white text-sm rounded hover:bg-green-700 transition"
                        >
                          Approve
                        </button>
                      )}

                      {review.status === 'responded' && (
                        <button
                          onClick={() => updateReviewStatus(review.id!, 'rejected')}
                          className="px-3 py-1 bg-red-600 text-white text-sm rounded hover:bg-red-700 transition"
                        >
                          Dismiss
                        </button>
                      )}
                      
                      <button
                        onClick={() => handleEditReview(review)}
                        className="px-3 py-1 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 transition"
                      >
                        Edit
                      </button>
                      
                      <button
                        onClick={() => handleDeleteReview(review.id!)}
                        disabled={deletingReviewId === review.id}
                        className="px-3 py-1 bg-gray-600 text-white text-sm rounded hover:bg-gray-700 transition disabled:bg-gray-400 disabled:cursor-not-allowed"
                      >
                        {deletingReviewId === review.id ? 'Deleting...' : 'Delete'}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Edit Modal */}
      {editingReview && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-gray-900">
                Edit {editingReview.productId === 'inquiry' ? 'Inquiry' : 'Review'}
              </h3>
              <button
                onClick={handleCancelEdit}
                className="text-gray-400 hover:text-gray-600"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <form onSubmit={handleUpdateReview} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                  <input
                    type="text"
                    name="userName"
                    value={editFormData.userName}
                    onChange={handleEditInputChange}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                  <input
                    type="email"
                    name="userEmail"
                    value={editFormData.userEmail}
                    onChange={handleEditInputChange}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {editingReview.productId === 'inquiry' ? 'Subject' : 'Product Name'}
                </label>
                <input
                  type="text"
                  name="productName"
                  value={editFormData.productName}
                  onChange={handleEditInputChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
                />
              </div>

              {editingReview.productId !== 'inquiry' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Rating</label>
                  <select
                    name="rating"
                    value={editFormData.rating}
                    onChange={handleEditInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
                  >
                    <option value={0}>No Rating</option>
                    <option value={1}>1 Star</option>
                    <option value={2}>2 Stars</option>
                    <option value={3}>3 Stars</option>
                    <option value={4}>4 Stars</option>
                    <option value={5}>5 Stars</option>
                  </select>
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                <select
                  name="status"
                  value={editFormData.status}
                  onChange={handleEditInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
                >
                  <option value="pending">Pending</option>
                  <option value="approved">Approved</option>
                  <option value="rejected">Rejected</option>
                  {editingReview.productId === 'inquiry' && (
                    <option value="responded">Responded</option>
                  )}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {editingReview.productId === 'inquiry' ? 'Message' : 'Comment'}
                </label>
                <textarea
                  name="comment"
                  value={editFormData.comment}
                  onChange={handleEditInputChange}
                  required
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
                />
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors disabled:bg-blue-400 disabled:cursor-not-allowed flex items-center gap-2"
                >
                  {isSubmitting && (
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  )}
                  {isSubmitting ? 'Updating...' : `Update ${editingReview.productId === 'inquiry' ? 'Inquiry' : 'Review'}`}
                </button>
                <button
                  type="button"
                  onClick={handleCancelEdit}
                  className="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
