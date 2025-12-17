"use client";

import React, { useState, useEffect } from 'react';

interface DeliveryTrackingPopupProps {
  isOpen: boolean;
  onClose: () => void;
  order: any;
}

const DeliveryTrackingPopup: React.FC<DeliveryTrackingPopupProps> = ({ isOpen, onClose, order }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [trackingCode, setTrackingCode] = useState('');

  useEffect(() => {
    if (order) {
      // Generate tracking code based on order ID
      setTrackingCode('WM' + order.id.slice(-8).toUpperCase());
      
      // Determine current step based on order status and deliveryStep
      if (order.status === 'delivered') {
        setCurrentStep(3);
      } else if (order.status === 'out_for_delivery') {
        setCurrentStep(order.deliveryStep || 1);
      } else if (order.status === 'preparing') {
        setCurrentStep(0);
      } else {
        setCurrentStep(0);
      }
    }
  }, [order]);

  if (!isOpen || !order) return null;

  const deliverySteps = [
    {
      title: "Order Confirmed",
      description: "Your order has been confirmed and is being prepared",
      icon: "📦",
      status: "completed"
    },
    {
      title: "Dispatched",
      description: "Package has been dispatched from our warehouse",
      icon: "🚚",
      status: currentStep >= 1 ? "completed" : "pending"
    },
    {
      title: "In Transit",
      description: "Package is on the way with delivery partner",
      icon: "🚛",
      status: currentStep >= 2 ? "completed" : currentStep === 1 ? "current" : "pending"
    },
    {
      title: "Delivered",
      description: "Package has been successfully delivered",
      icon: "🎉",
      status: currentStep >= 3 ? "completed" : currentStep === 2 ? "current" : "pending"
    }
  ];

  const getStepStatusClass = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-500 text-white border-green-500";
      case "current":
        return "bg-blue-500 text-white border-blue-500 animate-pulse";
      case "pending":
        return "bg-gray-200 text-gray-400 border-gray-300";
      default:
        return "bg-gray-200 text-gray-400 border-gray-300";
    }
  };

  const getConnectorClass = (index: number) => {
    if (index >= currentStep) {
      return "bg-gray-300";
    }
    return "bg-green-500";
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-2xl max-w-md w-full mx-4 p-6 relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Header */}
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Order Tracking</h2>
          <div className="bg-gray-100 rounded-lg p-3">
            <p className="text-sm text-gray-600">Order ID</p>
            <p className="font-mono text-lg font-bold text-gray-900">#{order.id.slice(-8)}</p>
          </div>
          <div className="mt-3 bg-blue-50 rounded-lg p-3">
            <p className="text-sm text-blue-600">Tracking Code</p>
            <p className="font-mono text-lg font-bold text-blue-900">{trackingCode}</p>
          </div>
        </div>

        {/* Delivery Steps */}
        <div className="space-y-4">
          {deliverySteps.map((step, index) => (
            <div key={index} className="relative">
              {/* Connector Line */}
              {index < deliverySteps.length - 1 && (
                <div 
                  className={`absolute left-6 top-12 w-0.5 h-8 ${getConnectorClass(index)} transition-all duration-500`}
                />
              )}
              
              {/* Step Container */}
              <div className="flex items-start space-x-4">
                {/* Step Icon */}
                <div 
                  className={`w-12 h-12 rounded-full border-2 flex items-center justify-center text-xl transition-all duration-500 ${getStepStatusClass(step.status)}`}
                >
                  {step.status === "completed" ? (
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  ) : step.status === "current" ? (
                    <div className="w-3 h-3 bg-white rounded-full animate-pulse" />
                  ) : (
                    <span className="text-sm">{index + 1}</span>
                  )}
                </div>

                {/* Step Content */}
                <div className="flex-1">
                  <div className="flex items-center space-x-2">
                    <span className="text-2xl">{step.icon}</span>
                    <h3 className={`font-semibold ${step.status === "completed" ? "text-green-700" : step.status === "current" ? "text-blue-700" : "text-gray-500"}`}>
                      {step.title}
                    </h3>
                  </div>
                  <p className={`text-sm mt-1 ${step.status === "completed" ? "text-green-600" : step.status === "current" ? "text-blue-600" : "text-gray-400"}`}>
                    {step.description}
                  </p>
                  
                  {/* Timestamp for completed steps */}
                  {step.status === "completed" && (
                    <p className="text-xs text-gray-500 mt-1">
                      {index === 0 ? new Date(order.date).toLocaleDateString() : 'Recently completed'}
                    </p>
                  )}
                  
                  {/* Current step animation */}
                  {step.status === "current" && (
                    <div className="mt-2">
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                        <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                        <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Progress Bar */}
        <div className="mt-6">
          <div className="flex justify-between text-xs text-gray-500 mb-2">
            <span>Progress</span>
            <span>{Math.round((currentStep / 3) * 100)}% Complete</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-gradient-to-r from-green-400 to-blue-500 h-2 rounded-full transition-all duration-1000 ease-out"
              style={{ width: `${(currentStep / 3) * 100}%` }}
            />
          </div>
        </div>

        {/* Estimated Delivery */}
        {currentStep < 3 && (
          <div className="mt-4 p-3 bg-yellow-50 rounded-lg">
            <div className="flex items-center space-x-2">
              <svg className="w-4 h-4 text-yellow-600" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
              </svg>
              <p className="text-sm text-yellow-800">
                <span className="font-semibold">Estimated Delivery:</span> Within 24-48 hours
              </p>
            </div>
          </div>
        )}

        {/* Success Message */}
        {currentStep >= 3 && (
          <div className="mt-4 p-3 bg-green-50 rounded-lg">
            <div className="flex items-center space-x-2">
              <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <p className="text-sm text-green-800">
                <span className="font-semibold">Delivered Successfully!</span> Thank you for shopping with us.
              </p>
            </div>
          </div>
        )}

        {/* Close Button */}
        <div className="mt-6 text-center">
          <button
            onClick={onClose}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            Close Tracking
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeliveryTrackingPopup;