export type AppTheme = 'professional' | 'warrior';

export type UserPersona = 'standard' | 'warrior' | 'senior' | 'pro_athlete';

export interface HealthProfileAssessment {
  age: number;
  gender: 'male' | 'female' | 'other';
  heightCm: number;
  weightKg: number;
  targetWeightKg: number;
  bmi: number;
  bmiCategory: 'Underweight' | 'Normal Weight' | 'Overweight' | 'Obese';
  recommendedFocus: string;
  activityLevel: 'Sedentary' | 'Lightly Active' | 'Moderately Active' | 'Very Active';
  sleepDurationHours: number;
  workoutExperience: 'Beginner' | 'Intermediate' | 'Advanced';
  primaryGoal: 'Fat Loss' | 'Muscle Gain' | 'Strength' | 'Endurance' | 'General Fitness';
}

export interface AdvancedRecoveryInputs {
  sleepHours: number;
  sleepQuality: number; // 1 to 5
  bloodPressureSys: number;
  bloodPressureDia: number;
  restingHr: number;
  fatigueLevel: number; // 1 to 10
  stressLevel: number; // 1 to 10
  moodLevel: number; // 1 to 5
  muscleSoreness: number; // 1 to 10
}

export interface ElderlyVitals {
  systolicBp: number;
  diastolicBp: number;
  fastingBloodSugar: number; // mg/dL
  postMealBloodSugar: number; // mg/dL
  restingHr: number; // BPM
  oxygenSaturation: number; // SpO2 %
  currentWeightKg: number;
  measurementDate: string;
}

export interface MedicationReminder {
  id: string;
  medicineName: string;
  dosage: string;
  timeSlot: string; // e.g. "08:00 AM"
  notes?: string;
  takenToday?: boolean;
}

export interface EmergencyProfile {
  contactName: string;
  contactPhone: string;
  relationship: string;
  doctorName?: string;
  doctorPhone?: string;
  bloodGroup?: string;
  importantConditions: string[];
  allergies: string[];
}

export interface ElderlyDailyCheckIn {
  energy: 'Excellent' | 'Good' | 'Low';
  pain: 'None' | 'Mild' | 'Moderate' | 'Severe';
  sleep: 'Poor' | 'Average' | 'Good';
  mood: 'Happy' | 'Normal' | 'Low';
}

export interface UserProfile {
  id: string;
  name: string;
  username: string;
  avatar: string;
  level: number;
  xp: number;
  nextLevelXp: number;
  streakDays: number;
  rankTitle: string;
  gymGroup?: string;
  persona: UserPersona;
  isElderlyMode: boolean;
  healthAssessment: HealthProfileAssessment;
  recoveryInputs: AdvancedRecoveryInputs;
  elderlyVitals?: ElderlyVitals;
  medications?: MedicationReminder[];
  emergencyProfile?: EmergencyProfile;
  dnaProfile: {
    primaryGoal: string;
    bodyFatTarget: string;
    fastTwitchRatio: string;
    recoverySpeed: string;
  };
  metrics: {
    caloriesBurnedToday: number;
    targetCalories: number;
    activeMinutesToday: number;
    targetMinutes: number;
    waterIntakeLiters: number;
    targetWaterLiters: number;
    sleepHours: number;
    recoveryScorePercent: number;
    readinessStatus: 'READY TO TRAIN' | 'MODERATE FATIGUE' | 'REST NEEDED';
    readinessExplanation: string;
    caloriesConsumedToday: number;
    targetCaloriesConsumed: number;
    proteinGramsToday: number;
    targetProteinGrams: number;
    carbsGramsToday: number;
    targetCarbsGrams: number;
    fatsGramsToday: number;
    targetFatsGrams: number;
    currentWeightKg: number;
    targetWeightKg: number;
  };
}

export interface Exercise {
  id: string;
  name: string;
  sets: number;
  reps: string;
  restSeconds: number;
  targetMuscle: string;
  equipment: string;
  demonstrationGif?: string;
}

export interface WorkoutPlan {
  id: string;
  title: string;
  category: 'strength' | 'muscle_building' | 'fat_loss' | 'cardio' | 'hiit' | 'mobility' | 'home_workout' | 'gym_workout' | 'elderly_mobility';
  durationMinutes: number;
  estimatedBurnCalories: number;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced' | 'Senior Safe';
  equipmentRequired: string[];
  locationCompatibility: ('gym' | 'home' | 'outdoor')[];
  description: string;
  selectionReason?: string;
  trainingSplit?: string;
  exercises: Exercise[];
}

export interface Comment {
  id: string;
  user: {
    name: string;
    avatar: string;
  };
  content: string;
  timestamp: string;
}

export interface FeedPost {
  id: string;
  user: {
    name: string;
    avatar: string;
    rankBadge?: string;
  };
  timestamp: string;
  content: string;
  workoutType?: string;
  groupCategory?: 'gym' | 'college' | 'city' | 'all';
  mediaUrl?: string;
  likesCount: number;
  commentsCount: number;
  sharesCount: number;
  isLiked?: boolean;
  achievementBadge?: string;
  commentsList?: Comment[];
}

export interface TeamChatMessage {
  id: string;
  senderName: string;
  senderAvatar: string;
  senderRank: string;
  message: string;
  timestamp: string;
  isMvp?: boolean;
}

export interface GymBattle {
  id: string;
  gym1Name: string;
  gym1Logo: string;
  gym1VolumeKg: number;
  gym2Name: string;
  gym2Logo: string;
  gym2VolumeKg: number;
  targetVolumeKg: number;
  hoursRemaining: number;
}

export interface GymGroup {
  id: string;
  name: string;
  logo: string;
  location: string;
  rank: number;
  battlePoints: number;
  wins: number;
  losses: number;
  membersCount: number;
  mvpMemberName: string;
  bannerImage: string;
  tagline?: string;
  activeBattle?: GymBattle;
  chatMessages?: TeamChatMessage[];
}

export interface FoodItem {
  id: string;
  name: string;
  category: 'Indian' | 'International' | 'Fitness Meal' | 'Snack' | 'Beverage';
  servingSize: string;
  calories: number;
  proteinGrams: number;
  carbsGrams: number;
  fatsGrams: number;
}

export interface LoggedMeal {
  id: string;
  mealType: 'breakfast' | 'lunch' | 'dinner' | 'snack';
  foodName: string;
  quantity: string;
  calories: number;
  proteinGrams: number;
  carbsGrams: number;
  fatsGrams: number;
  loggedAt: string;
}

export interface PersonalRecord {
  id: string;
  exerciseName: string;
  recordValue: string;
  reps: number;
  achievedDate: string;
  badgeTitle: string;
  icon: string;
  isNewPR?: boolean;
}

export interface WeightProgressEntry {
  id: string;
  date: string;
  weightKg: number;
  bodyFatPercent?: number;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  iconName: string;
  unlockedAt?: string;
  progressPercent: number;
  category: 'warrior' | 'fitness' | 'community' | 'wellness';
}
