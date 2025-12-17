"use client";

import { useState } from 'react';
import { useUserLevel, UserLevel } from '@/context/UserLevelContext';

interface UserLevelDisplayProps {
  userId: string;
  compact?: boolean;
}

export default function UserLevelDisplay({ userId, compact = false }: UserLevelDisplayProps) {
  const { getUserLevel, getCurrentLevelProgress, getAllLevelConfigs, getCODLimit } = useUserLevel();
  const [showLevelDetails, setShowLevelDetails] = useState(false);
  
  // Debug logging
  console.log('🎯 UserLevelDisplay: userId received:', userId);
  
  // Try to get user level with the provided userId
  let userLevel = getUserLevel(userId);
  console.log('🎯 UserLevelDisplay: userLevel with provided ID:', userLevel);
  
  // If no level found and we're in the browser, try to get the current user's ID from localStorage
  if (!userLevel && typeof window !== 'undefined') {
    const currentUserData = localStorage.getItem('currentUser');
    if (currentUserData) {
      const currentUser = JSON.parse(currentUserData);
      console.log('🎯 UserLevelDisplay: currentUser from localStorage:', currentUser);
      
      // Try with uid if available
      if (currentUser.uid && currentUser.uid !== userId) {
        console.log('🎯 UserLevelDisplay: trying with uid:', currentUser.uid);
        userLevel = getUserLevel(currentUser.uid);
        console.log('🎯 UserLevelDisplay: userLevel with uid:', userLevel);
      }
      
      // Try with id if available and different from userId
      if (!userLevel && currentUser.id && currentUser.id !== userId) {
        console.log('🎯 UserLevelDisplay: trying with id:', currentUser.id);
        userLevel = getUserLevel(currentUser.id);
        console.log('🎯 UserLevelDisplay: userLevel with id:', userLevel);
      }
    }
  }
  
  const allLevels = getAllLevelConfigs();
  
  if (!userLevel) {
    console.log('🎯 UserLevelDisplay: No user level found for any ID format');
    return (
      <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
        <p className="text-gray-600 text-sm">Level information not available</p>
        <p className="text-gray-500 text-xs mt-1">Make a purchase to start earning experience!</p>
      </div>
    );
  }
  
  const progress = getCurrentLevelProgress(userLevel);
  const currentLevelConfig = progress.currentLevel;
  
  if (compact) {
    const codLimit = getCODLimit(userId);
    return (
      <div className="flex items-center space-x-2">
        <span className="text-lg">{currentLevelConfig.icon}</span>
        <div className="text-sm">
          <div className="font-semibold text-gray-700">{currentLevelConfig.title}</div>
          <div className="text-xs text-gray-500">Level {userLevel.level} • COD: Rs {codLimit.toLocaleString()}</div>
        </div>
      </div>
    );
  }
  
  return (
    <div className="bg-white rounded-lg shadow-md p-4 border border-gray-200">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <span className="text-2xl">{currentLevelConfig.icon}</span>
          <div>
            <h3 className="font-bold text-lg text-gray-800">{currentLevelConfig.title}</h3>
            <p className="text-sm text-gray-600">Level {userLevel.level}</p>
          </div>
        </div>
        <button
          onClick={() => setShowLevelDetails(!showLevelDetails)}
          className="text-blue-600 hover:text-blue-800 text-sm font-medium"
        >
          {showLevelDetails ? 'Hide Details' : 'View Details'}
        </button>
      </div>
      
      {/* Progress Bars */}
      <div className="space-y-3">
        <div>
          <div className="flex justify-between text-sm mb-1">
            <span className="text-gray-600">Experience</span>
            <span className="text-gray-800">{userLevel.experience} / {userLevel.nextLevelExp}</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-500"
              style={{ width: `${Math.min(progress.expProgress, 100)}%` }}
            ></div>
          </div>
        </div>
        
        <div>
          <div className="flex justify-between text-sm mb-1">
            <span className="text-gray-600">Orders</span>
            <span className="text-gray-800">{userLevel.totalOrders} orders</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-gradient-to-r from-green-500 to-blue-500 h-2 rounded-full transition-all duration-500"
              style={{ width: `${Math.min(progress.orderProgress, 100)}%` }}
            ></div>
          </div>
        </div>
      </div>
      
      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mt-4 pt-4 border-t border-gray-200">
        <div className="text-center">
          <div className="text-2xl font-bold text-gray-800">${userLevel.totalSpent.toFixed(0)}</div>
          <div className="text-xs text-gray-600">Total Spent</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-gray-800">{userLevel.totalOrders}</div>
          <div className="text-xs text-gray-600">Total Orders</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-blue-600">Rs {getCODLimit(userId).toLocaleString()}</div>
          <div className="text-xs text-gray-600">COD Limit</div>
        </div>
      </div>
      
      {/* Current Level Benefits */}
      <div className="mt-4 pt-4 border-t border-gray-200">
        <h4 className="font-semibold text-gray-800 mb-2">Current Benefits</h4>
        <ul className="space-y-1">
          {currentLevelConfig.benefits.map((benefit, index) => (
            <li key={index} className="text-sm text-gray-600 flex items-center">
              <span className="text-green-500 mr-2">✓</span>
              {benefit}
            </li>
          ))}
          <li className="text-sm text-blue-600 flex items-center">
            <span className="text-blue-500 mr-2">💰</span>
            Cash on Delivery limit: Rs {getCODLimit(userId).toLocaleString()}
          </li>
        </ul>
      </div>
      
      {/* Next Level Preview */}
      {progress.nextLevel && (
        <div className="mt-4 pt-4 border-t border-gray-200">
          <h4 className="font-semibold text-gray-800 mb-2">
            Next Level: {progress.nextLevel.title} {progress.nextLevel.icon}
          </h4>
          <div className="text-sm text-gray-600 mb-2">
            Need {progress.nextLevel.requiredExp - userLevel.experience} more XP and {progress.nextLevel.requiredOrders - userLevel.totalOrders} more orders
          </div>
          <div className="space-y-1">
            {progress.nextLevel.benefits.map((benefit, index) => (
              <li key={index} className="text-sm text-gray-500 flex items-center">
                <span className="text-blue-400 mr-2">→</span>
                {benefit}
              </li>
            ))}
            <li className="text-sm text-blue-500 flex items-center">
              <span className="text-blue-400 mr-2">💰</span>
              COD limit will increase to: Rs {(3000 + (3000 * (progress.nextLevel.level - 1))).toLocaleString()}
            </li>
          </div>
        </div>
      )}
      
      {/* All Levels Modal */}
      {showLevelDetails && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[80vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-800">Level System</h2>
                <button
                  onClick={() => setShowLevelDetails(false)}
                  className="text-gray-500 hover:text-gray-700 text-2xl"
                >
                  ×
                </button>
              </div>
              
              <div className="space-y-4">
                {allLevels.map((level) => (
                  <div 
                    key={level.level}
                    className={`p-4 rounded-lg border-2 ${
                      userLevel.level === level.level 
                        ? 'border-blue-500 bg-blue-50' 
                        : userLevel.level > level.level
                        ? 'border-green-300 bg-green-50'
                        : 'border-gray-200 bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <span className="text-2xl">{level.icon}</span>
                        <div>
                          <h3 className="font-bold text-lg text-gray-800">
                            {level.title} (Level {level.level})
                          </h3>
                          <p className="text-sm text-gray-600">
                            {level.requiredExp} XP • {level.requiredOrders} Orders
                          </p>
                        </div>
                      </div>
                      <div className={`px-3 py-1 rounded-full text-sm font-medium ${level.color}`}>
                        {userLevel.level === level.level ? 'Current' : 
                         userLevel.level > level.level ? 'Achieved' : 'Locked'}
                      </div>
                    </div>
                    
                    <div className="mt-3">
                      <h4 className="font-semibold text-gray-700 mb-2">Benefits:</h4>
                      <ul className="space-y-1">
                        {level.benefits.map((benefit, index) => (
                          <li key={index} className="text-sm text-gray-600 flex items-center">
                            <span className={`mr-2 ${userLevel.level >= level.level ? 'text-green-500' : 'text-gray-400'}`}>
                              {userLevel.level >= level.level ? '✓' : '○'}
                            </span>
                            {benefit}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}



