"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { reviewService, Review } from '@/lib/firebase-services';

interface ReviewContextType {
  reviews: Review[];
  loading: boolean;
  error: string | null;
  addReview: (review: Omit<Review, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  updateReview: (id: string, review: Partial<Review>) => Promise<void>;
  deleteReview: (id: string) => Promise<void>;
  getReviewById: (id: string) => Review | undefined;
  getReviewsByProductId: (productId: string) => Review[];
  refreshReviews: () => Promise<void>;
}

const ReviewContext = createContext<ReviewContextType | undefined>(undefined);

export function ReviewProvider({ children }: { children: ReactNode }) {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Load reviews from Firebase on mount
  useEffect(() => {
    loadReviews();
  }, []);

  const loadReviews = async () => {
    try {
      setLoading(true);
      setError(null);
      const reviewsData = await reviewService.getAllReviews();
      
      // Convert Firebase Timestamps to strings for frontend compatibility
      const convertedReviews = reviewsData.map(review => ({
        ...review,
        createdAt: review.createdAt ? review.createdAt.toDate().toISOString() : new Date().toISOString(),
        updatedAt: review.updatedAt ? review.updatedAt.toDate().toISOString() : new Date().toISOString()
      }));
      
      console.log('Loaded reviews from Firebase:', convertedReviews);
      setReviews(convertedReviews);
    } catch (err) {
      console.error('Error loading reviews:', err);
      setError('Failed to load reviews');
      // Fallback to localStorage if Firebase fails
      const savedReviews = localStorage.getItem('adminReviews');
      if (savedReviews) {
        try {
          const parsedReviews = JSON.parse(savedReviews);
          setReviews(parsedReviews);
        } catch (parseError) {
          console.error('Error parsing localStorage reviews:', parseError);
        }
      }
    } finally {
      setLoading(false);
    }
  };

  const addReview = async (reviewData: Omit<Review, 'id' | 'createdAt' | 'updatedAt'>) => {
    try {
      setError(null);
      console.log('Adding review to Firebase:', reviewData);
      const reviewId = await reviewService.createReview(reviewData);
      console.log('Review created with ID:', reviewId);
      // Refresh reviews from Firebase
      await loadReviews();
      console.log('Reviews refreshed after add');
    } catch (err) {
      console.error('Error adding review:', err);
      setError('Failed to add review');
      throw err;
    }
  };

  const updateReview = async (id: string, reviewData: Partial<Review>) => {
    try {
      setError(null);
      console.log('Updating review in Firebase:', id, reviewData);
      await reviewService.updateReview(id, reviewData);
      console.log('Review updated successfully');
      // Refresh reviews from Firebase
      await loadReviews();
      console.log('Reviews refreshed after update');
    } catch (err) {
      console.error('Error updating review:', err);
      setError('Failed to update review');
      throw err;
    }
  };

  const deleteReview = async (id: string) => {
    try {
      setError(null);
      console.log('Deleting review from Firebase:', id);
      await reviewService.deleteReview(id);
      console.log('Review deleted successfully');
      // Refresh reviews from Firebase
      await loadReviews();
      console.log('Reviews refreshed after delete');
    } catch (err) {
      console.error('Error deleting review:', err);
      setError('Failed to delete review');
      throw err;
    }
  };

  const getReviewById = (id: string) => {
    return reviews.find(review => review.id === id);
  };

  const getReviewsByProductId = (productId: string) => {
    return reviews.filter(review => review.productId === productId);
  };

  const refreshReviews = async () => {
    await loadReviews();
  };

  const value = {
    reviews,
    loading,
    error,
    addReview,
    updateReview,
    deleteReview,
    getReviewById,
    getReviewsByProductId,
    refreshReviews
  };

  return (
    <ReviewContext.Provider value={value}>
      {children}
    </ReviewContext.Provider>
  );
}

export function useReviews() {
  const context = useContext(ReviewContext);
  if (context === undefined) {
    throw new Error('useReviews must be used within a ReviewProvider');
  }
  return context;
}
