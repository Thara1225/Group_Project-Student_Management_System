"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface UserLevel {
  id: string;
  level: number;
  experience: number;
  totalOrders: number;
  totalSpent: number;
  levelTitle: string;
  nextLevelExp: number;
  lastUpdated: string;
}

export interface LevelConfig {
  level: number;
  title: string;
  requiredExp: number;
  requiredOrders: number;
  benefits: string[];
  color: string;
  icon: string;
}

const LEVEL_CONFIGS: LevelConfig[] = [
  {
    level: 1,
    title: "Newcomer",
    requiredExp: 0,
    requiredOrders: 0,
    benefits: ["Welcome to our community!"],
    color: "bg-gray-100 text-gray-800",
    icon: "🌱"
  },
  {
    level: 2,
    title: "Regular Customer",
    requiredExp: 50,
    requiredOrders: 1,
    benefits: ["Priority customer support", "5% discount on next order"],
    color: "bg-blue-100 text-blue-800",
    icon: "🛒"
  },
  {
    level: 3,
    title: "Loyal Customer",
    requiredExp: 300,
    requiredOrders: 8,
    benefits: ["10% discount on all orders", "Free shipping", "Early access to sales"],
    color: "bg-green-100 text-green-800",
    icon: "⭐"
  },
  {
    level: 4,
    title: "VIP Customer",
    requiredExp: 600,
    requiredOrders: 15,
    benefits: ["15% discount on all orders", "Free premium shipping", "Exclusive products access"],
    color: "bg-purple-100 text-purple-800",
    icon: "👑"
  },
  {
    level: 5,
    title: "Elite Customer",
    requiredExp: 1000,
    requiredOrders: 25,
    benefits: ["20% discount on all orders", "Personal shopping assistant", "Birthday rewards"],
    color: "bg-yellow-100 text-yellow-800",
    icon: "💎"
  },
  {
    level: 6,
    title: "Diamond Customer",
    requiredExp: 1500,
    requiredOrders: 40,
    benefits: ["25% discount on all orders", "Exclusive events access", "Custom product requests"],
    color: "bg-red-100 text-red-800",
    icon: "💍"
  }
];

interface UserLevelContextType {
  getUserLevel: (userId: string) => UserLevel | null;
  updateUserLevel: (userId: string, orderValue: number) => Promise<void>;
  getLevelConfig: (level: number) => LevelConfig | undefined;
  getAllLevelConfigs: () => LevelConfig[];
  getCurrentLevelProgress: (userLevel: UserLevel) => {
    currentLevel: LevelConfig;
    nextLevel: LevelConfig | null;
    expProgress: number;
    orderProgress: number;
  };
  getCODLimit: (userId: string) => number;
  debugUserLevels: () => void;
}

const UserLevelContext = createContext<UserLevelContextType | undefined>(undefined);

export function UserLevelProvider({ children }: { children: ReactNode }) {
  
  const getUserLevel = (userId: string): UserLevel | null => {
    if (typeof window === 'undefined') return null;
    
    console.log('🎯 getUserLevel: Looking for level with userId:', userId);
    
    const savedLevel = localStorage.getItem(`userLevel_${userId}`);
    console.log('🎯 getUserLevel: Raw saved level from localStorage:', savedLevel);
    
    if (savedLevel) {
      try {
        const parsedLevel = JSON.parse(savedLevel);
        console.log('🎯 getUserLevel: Parsed level:', parsedLevel);
        return parsedLevel;
      } catch (error) {
        console.error('🎯 getUserLevel: Error parsing saved level:', error);
      }
    }
    
    console.log('🎯 getUserLevel: No saved level found, returning default level');
    
    // Return default level for new users
    return {
      id: userId,
      level: 1,
      experience: 0,
      totalOrders: 0,
      totalSpent: 0,
      levelTitle: "Newcomer",
      nextLevelExp: 100,
      lastUpdated: new Date().toISOString()
    };
  };

  const updateUserLevel = async (userId: string, orderValue: number): Promise<void> => {
    console.log('🎯 UserLevelContext: updateUserLevel called');
    console.log('🎯 UserID:', userId);
    console.log('🎯 Order Value:', orderValue);
    
    const currentLevel = getUserLevel(userId);
    console.log('🎯 Current Level:', currentLevel);
    
    if (!currentLevel) {
      console.log('❌ No current level found, creating default level');
      // Create default level for new users
      const defaultLevel: UserLevel = {
        id: userId,
        level: 1,
        experience: 0,
        totalOrders: 0,
        totalSpent: 0,
        levelTitle: "Newcomer",
        nextLevelExp: 100,
        lastUpdated: new Date().toISOString()
      };
      
      localStorage.setItem(`userLevel_${userId}`, JSON.stringify(defaultLevel));
      console.log('✅ Created default level for user');
      return;
    }

    // Calculate new stats
    const newTotalOrders = currentLevel.totalOrders + 1;
    const newTotalSpent = currentLevel.totalSpent + orderValue;
    
    // Calculate experience gained (base exp + order value bonus)
    const baseExp = 50; // Base experience per order
    const valueBonus = Math.floor(orderValue / 10); // 1 exp per $10 spent
    const newExperience = currentLevel.experience + baseExp + valueBonus;
    
    console.log('🎯 Level Calculation:');
    console.log('🎯 New Total Orders:', newTotalOrders);
    console.log('🎯 New Total Spent:', newTotalSpent);
    console.log('🎯 Base EXP:', baseExp);
    console.log('🎯 Value Bonus EXP:', valueBonus);
    console.log('🎯 New Experience:', newExperience);

    // Determine new level
    let newLevel = currentLevel.level;
    let newLevelTitle = currentLevel.levelTitle;
    let newNextLevelExp = currentLevel.nextLevelExp;

    // Check if user should level up
    console.log('🎯 Checking for level up...');
    for (let i = LEVEL_CONFIGS.length - 1; i >= 0; i--) {
      const config = LEVEL_CONFIGS[i];
      console.log(`🎯 Checking Level ${config.level}: Need ${config.requiredExp} EXP and ${config.requiredOrders} orders`);
      console.log(`🎯 User has: ${newExperience} EXP and ${newTotalOrders} orders`);
      
      if (newExperience >= config.requiredExp && newTotalOrders >= config.requiredOrders) {
        newLevel = config.level;
        newLevelTitle = config.title;
        newNextLevelExp = LEVEL_CONFIGS[i + 1]?.requiredExp || config.requiredExp;
        console.log(`🎯 Level up to: ${newLevel} (${newLevelTitle})`);
        break;
      }
    }

    const updatedLevel: UserLevel = {
      id: userId,
      level: newLevel,
      experience: newExperience,
      totalOrders: newTotalOrders,
      totalSpent: newTotalSpent,
      levelTitle: newLevelTitle,
      nextLevelExp: newNextLevelExp,
      lastUpdated: new Date().toISOString()
    };

    // Save to localStorage
    console.log('🎯 Saving updated level:', updatedLevel);
    localStorage.setItem(`userLevel_${userId}`, JSON.stringify(updatedLevel));
    console.log('✅ Level saved to localStorage');

    // Show level up notification if leveled up
    if (newLevel > currentLevel.level) {
      console.log(`🎉 LEVEL UP! User leveled up from ${currentLevel.level} to ${newLevel}`);
      showLevelUpNotification(newLevel, newLevelTitle);
    } else {
      console.log('📈 User gained experience but did not level up');
    }
  };

  const showLevelUpNotification = (level: number, title: string) => {
    // Create a temporary notification element
    const notification = document.createElement('div');
    notification.className = 'fixed top-4 right-4 bg-gradient-to-r from-green-500 to-blue-500 text-white px-6 py-4 rounded-lg shadow-lg z-50 transform transition-all duration-500';
    notification.innerHTML = `
      <div class="flex items-center space-x-3">
        <div class="text-2xl">🎉</div>
        <div>
          <div class="font-bold text-lg">Level Up!</div>
          <div class="text-sm">You're now a ${title} (Level ${level})</div>
        </div>
      </div>
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
      notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 5 seconds
    setTimeout(() => {
      notification.style.transform = 'translateX(100%)';
      setTimeout(() => {
        document.body.removeChild(notification);
      }, 500);
    }, 5000);
  };

  const getLevelConfig = (level: number): LevelConfig | undefined => {
    return LEVEL_CONFIGS.find(config => config.level === level);
  };

  const getAllLevelConfigs = (): LevelConfig[] => {
    return LEVEL_CONFIGS;
  };

  const getCurrentLevelProgress = (userLevel: UserLevel) => {
    const currentLevel = getLevelConfig(userLevel.level);
    const nextLevel = getLevelConfig(userLevel.level + 1) || null;
    
    if (!currentLevel) {
      return {
        currentLevel: LEVEL_CONFIGS[0],
        nextLevel: LEVEL_CONFIGS[1] || null,
        expProgress: 0,
        orderProgress: 0
      };
    }

    const expProgress = nextLevel
      ? ((userLevel.experience - currentLevel.requiredExp) / (nextLevel.requiredExp - currentLevel.requiredExp)) * 100
      : 100;

    const orderProgress = nextLevel
      ? ((userLevel.totalOrders - currentLevel.requiredOrders) / (nextLevel.requiredOrders - currentLevel.requiredOrders)) * 100
      : 100;

    return {
      currentLevel,
      nextLevel,
      expProgress: Math.min(Math.max(expProgress, 0), 100),
      orderProgress: Math.min(Math.max(orderProgress, 0), 100)
    };
  };

  const getCODLimit = (userId: string): number => {
    console.log('💰 getCODLimit: Getting COD limit for userId:', userId);
    
    const userLevel = getUserLevel(userId);
    console.log('💰 getCODLimit: User level:', userLevel);
    
    if (!userLevel) {
      // Default COD limit for new users (Level 1)
      const defaultLimit = 3000;
      console.log('💰 getCODLimit: No level found, returning default limit:', defaultLimit);
      return defaultLimit;
    }
    
    // Calculate COD limit: Base 3000 + (3000 * (level - 1))
    // Level 1: 3000, Level 2: 6000, Level 3: 9000, etc.
    const codLimit = 3000 + (3000 * (userLevel.level - 1));
    console.log('💰 getCODLimit: Calculated COD limit:', codLimit, 'for level:', userLevel.level);
    
    return codLimit;
  };

  const debugUserLevels = () => {
    console.log('🔍 DEBUG: User Levels in localStorage:');
    if (typeof window === 'undefined') {
      console.log('🔍 DEBUG: Not in browser environment');
      return;
    }
    
    const currentUserData = localStorage.getItem('currentUser');
    console.log('🔍 DEBUG: Current user data:', currentUserData);
    
    if (currentUserData) {
      const currentUser = JSON.parse(currentUserData);
      console.log('🔍 DEBUG: Parsed current user:', currentUser);
      console.log('🔍 DEBUG: User ID:', currentUser.id);
      console.log('🔍 DEBUG: User UID:', currentUser.uid);
      
      // Check all possible level keys
      const possibleKeys = [`userLevel_${currentUser.id}`, `userLevel_${currentUser.uid}`];
      possibleKeys.forEach(key => {
        const level = localStorage.getItem(key);
        console.log(`🔍 DEBUG: Level data for ${key}:`, level);
      });
    }
    
    // List all localStorage keys that start with 'userLevel_'
    const allKeys = Object.keys(localStorage);
    const levelKeys = allKeys.filter(key => key.startsWith('userLevel_'));
    console.log('🔍 DEBUG: All level keys in localStorage:', levelKeys);
    
    levelKeys.forEach(key => {
      const level = localStorage.getItem(key);
      console.log(`🔍 DEBUG: ${key}:`, level);
    });
  };

  const value = {
    getUserLevel,
    updateUserLevel,
    getLevelConfig,
    getAllLevelConfigs,
    getCurrentLevelProgress,
    getCODLimit,
    debugUserLevels
  };

  return (
    <UserLevelContext.Provider value={value}>
      {children}
    </UserLevelContext.Provider>
  );
}

export function useUserLevel() {
  const context = useContext(UserLevelContext);
  if (context === undefined) {
    throw new Error('useUserLevel must be used within a UserLevelProvider');
  }
  return context;
}
