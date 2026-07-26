import React, { createContext, useContext, useState } from 'react';
import { UserProfile, UserPersona, LoggedMeal, FoodItem, PersonalRecord, WeightProgressEntry } from '../types';
import { MOCK_USER_PERSONAS, INITIAL_MEAL_LOGS, MOCK_FOOD_DATABASE, MOCK_PERSONAL_RECORDS, MOCK_WEIGHT_PROGRESS } from '../data/mockData';
import confetti from 'canvas-confetti';

interface AuthContextType {
  user: UserProfile;
  isAuthenticated: boolean;
  isOnboarded: boolean;
  loginUser: (email?: string, password?: string) => void;
  registerUser: (name: string, email: string, password?: string) => void;
  logoutUser: () => void;
  switchPersonaDev: (personaKey: UserPersona) => void;
  toggleElderlyMode: () => void;
  addXP: (amount: number) => void;
  logWater: (amountLiters: number) => void;
  logWorkoutComplete: (calories: number, minutes: number) => void;
  mealLogs: LoggedMeal[];
  foodDatabase: FoodItem[];
  personalRecords: PersonalRecord[];
  weightProgress: WeightProgressEntry[];
  logMealItem: (mealType: 'breakfast' | 'lunch' | 'dinner' | 'snack', food: FoodItem, quantityLabel?: string) => void;
  logWeightEntry: (weightKg: number) => void;
  addPersonalRecord: (exerciseName: string, recordValue: string, reps: number) => void;
  loginModalOpen: boolean;
  setLoginModalOpen: (open: boolean) => void;
  onboardingModalOpen: boolean;
  setOnboardingModalOpen: (open: boolean) => void;
  devDemoModalOpen: boolean;
  setDevDemoModalOpen: (open: boolean) => void;
  completeOnboarding: (data: any) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile>(MOCK_USER_PERSONAS.standard);
  // Real consumer auth state defaults
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [isOnboarded, setIsOnboarded] = useState<boolean>(false);

  const [mealLogs, setMealLogs] = useState<LoggedMeal[]>(INITIAL_MEAL_LOGS);
  const [foodDatabase] = useState<FoodItem[]>(MOCK_FOOD_DATABASE);
  const [personalRecords, setPersonalRecords] = useState<PersonalRecord[]>(MOCK_PERSONAL_RECORDS);
  const [weightProgress, setWeightProgress] = useState<WeightProgressEntry[]>(MOCK_WEIGHT_PROGRESS);
  const [loginModalOpen, setLoginModalOpen] = useState<boolean>(false);
  const [onboardingModalOpen, setOnboardingModalOpen] = useState<boolean>(false);
  const [devDemoModalOpen, setDevDemoModalOpen] = useState<boolean>(false);

  const loginUser = (email = 'athlete@healthify.app', password = 'password') => {
    setIsAuthenticated(true);
    setLoginModalOpen(false);
    if (!isOnboarded) {
      setOnboardingModalOpen(true);
    }
  };

  const registerUser = (name: string, email: string, password = 'password') => {
    setUser((prev) => ({
      ...prev,
      name: name || 'New Athlete',
      username: `@${(name || 'athlete').toLowerCase().replace(/\s+/g, '_')}`,
    }));
    setIsAuthenticated(true);
    setIsOnboarded(false);
    setLoginModalOpen(false);
    setOnboardingModalOpen(true);
  };

  const logoutUser = () => {
    setIsAuthenticated(false);
  };

  // Developer Demo mode persona switcher (hidden from regular user header)
  const switchPersonaDev = (personaKey: UserPersona) => {
    if (MOCK_USER_PERSONAS[personaKey]) {
      setUser(MOCK_USER_PERSONAS[personaKey]);
      setIsAuthenticated(true);
      setIsOnboarded(true);
    }
  };

  const toggleElderlyMode = () => {
    setUser((prev) => ({
      ...prev,
      isElderlyMode: !prev.isElderlyMode,
    }));
  };

  const addXP = (amount: number) => {
    setUser((prev) => {
      let newXp = prev.xp + amount;
      let newLevel = prev.level;
      let newNextXp = prev.nextLevelXp;

      if (newXp >= prev.nextLevelXp) {
        newLevel += 1;
        newNextXp = Math.round(prev.nextLevelXp * 1.3);
        try {
          confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#FF3B5C', '#8B5CF6', '#00F5D4', '#FFD700'],
          });
        } catch (e) {
          console.log('Confetti level up');
        }
      }

      return {
        ...prev,
        xp: newXp,
        level: newLevel,
        nextLevelXp: newNextXp,
      };
    });
  };

  const logWater = (amountLiters: number) => {
    setUser((prev) => ({
      ...prev,
      metrics: {
        ...prev.metrics,
        waterIntakeLiters: Number((prev.metrics.waterIntakeLiters + amountLiters).toFixed(1)),
      },
    }));
  };

  const logWorkoutComplete = (calories: number, minutes: number) => {
    setUser((prev) => ({
      ...prev,
      metrics: {
        ...prev.metrics,
        caloriesBurnedToday: prev.metrics.caloriesBurnedToday + calories,
        activeMinutesToday: prev.metrics.activeMinutesToday + minutes,
      },
    }));
    addXP(150);
  };

  const logMealItem = (mealType: 'breakfast' | 'lunch' | 'dinner' | 'snack', food: FoodItem, quantityLabel = '1 serving') => {
    const newMeal: LoggedMeal = {
      id: `meal_${Date.now()}`,
      mealType,
      foodName: food.name,
      quantity: quantityLabel,
      calories: food.calories,
      proteinGrams: food.proteinGrams,
      carbsGrams: food.carbsGrams,
      fatsGrams: food.fatsGrams,
      loggedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMealLogs((prev) => [newMeal, ...prev]);

    setUser((prev) => ({
      ...prev,
      metrics: {
        ...prev.metrics,
        caloriesConsumedToday: prev.metrics.caloriesConsumedToday + food.calories,
        proteinGramsToday: prev.metrics.proteinGramsToday + food.proteinGrams,
        carbsGramsToday: prev.metrics.carbsGramsToday + food.carbsGrams,
        fatsGramsToday: prev.metrics.fatsGramsToday + food.fatsGrams,
      },
    }));

    addXP(30);
  };

  const logWeightEntry = (weightKg: number) => {
    const newEntry: WeightProgressEntry = {
      id: `w_${Date.now()}`,
      date: new Date().toLocaleDateString([], { month: 'short', day: 'numeric' }),
      weightKg,
    };
    setWeightProgress((prev) => [...prev, newEntry]);
    setUser((prev) => ({
      ...prev,
      metrics: {
        ...prev.metrics,
        currentWeightKg: weightKg,
      },
    }));
  };

  const addPersonalRecord = (exerciseName: string, recordValue: string, reps: number) => {
    const newPR: PersonalRecord = {
      id: `pr_${Date.now()}`,
      exerciseName,
      recordValue,
      reps,
      achievedDate: new Date().toISOString().split('T')[0],
      badgeTitle: 'PR Breakthrough',
      icon: '⚡',
      isNewPR: true,
    };
    setPersonalRecords((prev) => [newPR, ...prev]);
    addXP(300);

    try {
      confetti({
        particleCount: 150,
        spread: 90,
        origin: { y: 0.5 },
        colors: ['#FFD700', '#00F5D4', '#FF2E63', '#A855F7'],
      });
    } catch (e) {
      console.log('PR Celebration Confetti');
    }
  };

  const completeOnboarding = (data: any) => {
    setIsOnboarded(true);
    setOnboardingModalOpen(false);
    setUser((prev) => ({
      ...prev,
      isElderlyMode: data?.isElderlyMode || false,
      healthAssessment: {
        ...prev.healthAssessment,
        ...data,
      },
    }));
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        isOnboarded,
        loginUser,
        registerUser,
        logoutUser,
        switchPersonaDev,
        toggleElderlyMode,
        addXP,
        logWater,
        logWorkoutComplete,
        mealLogs,
        foodDatabase,
        personalRecords,
        weightProgress,
        logMealItem,
        logWeightEntry,
        addPersonalRecord,
        loginModalOpen,
        setLoginModalOpen,
        onboardingModalOpen,
        setOnboardingModalOpen,
        devDemoModalOpen,
        setDevDemoModalOpen,
        completeOnboarding,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
