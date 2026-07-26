import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { config } from './config';
import { calculateBmi } from './utils/bmi';
import { calculateRecoveryScore } from './utils/recovery';
import { AIService } from './services/aiService';

const app = express();

app.use(cors());
app.use(express.json());

// In-memory MVP persistence database stores (indexed per user for complete data isolation!)
const usersDb: Record<string, any> = {};
const profilesDb: Record<string, any> = {};
const workoutsDb: Record<string, any[]> = {};
const mealsDb: Record<string, any[]> = {};
const waterLogsDb: Record<string, number> = {};
const recoveryLogsDb: Record<string, any[]> = {};
const elderlyProfilesDb: Record<string, any> = {};
const postsDb: any[] = [];
const challengesDb: any[] = [
  { id: 'ch_1', title: '100 Push-Ups Daily Challenge', targetValue: 100, rewardXp: 250, category: 'strength' },
  { id: 'ch_2', title: '7-Day Streak Warrior Run', targetValue: 7, rewardXp: 300, category: 'streak' },
];

// JWT Auth Middleware
const authenticateToken = (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) return res.status(401).json({ error: 'Unauthorized access token required' });

  jwt.verify(token, config.jwtSecret, (err: any, decoded: any) => {
    if (err) return res.status(403).json({ error: 'Invalid or expired token' });
    (req as any).user = decoded;
    next();
  });
};

// Health Check Endpoint
app.get('/api/healthcheck', (req: Request, res: Response) => {
  res.json({
    status: 'ok',
    service: 'Healthify Real MVP REST Backend',
    aiProvider: config.aiProvider,
    aiStatus: config.openAiApiKey && config.openAiApiKey !== 'your_api_key_here' ? 'configured' : 'demo_fallback',
    timestamp: new Date().toISOString(),
  });
});

// PHASE 1: AUTH MODULE - Register User
app.post('/api/auth/register', async (req: Request, res: Response) => {
  try {
    const { email, password, name } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    if (usersDb[email]) {
      return res.status(400).json({ error: 'Account already exists for this email' });
    }

    const userId = `usr_${Date.now()}`;
    const passwordHash = await bcrypt.hash(password, 10);

    const newUser = {
      id: userId,
      email,
      name: name || 'New Athlete',
      username: `@${(name || 'athlete').toLowerCase().replace(/\s+/g, '_')}`,
      level: 1,
      xp: 0,
      nextLevelXp: 1000,
      streakDays: 1,
      rankTitle: 'Bronze Initiate',
      persona: 'standard',
      isElderlyMode: false,
    };

    const newProfile = {
      userId,
      age: 26,
      gender: 'male',
      heightCm: 178,
      weightKg: 76.5,
      targetWeightKg: 74.0,
      bmi: 24.1,
      bmiCategory: 'Normal Weight',
      recommendedFocus: 'Body Recomposition',
      activityLevel: 'Moderately Active',
      sleepDurationHours: 7.5,
      workoutExperience: 'Intermediate',
      primaryGoal: 'Muscle Gain',
      equipmentAccess: 'full_gym',
    };

    usersDb[email] = { ...newUser, passwordHash };
    profilesDb[userId] = newProfile;
    workoutsDb[userId] = [];
    mealsDb[userId] = [];
    waterLogsDb[userId] = 0;
    recoveryLogsDb[userId] = [];

    const token = jwt.sign({ id: userId, email }, config.jwtSecret, { expiresIn: '7d' });
    res.json({ token, user: newUser, profile: newProfile });
  } catch (e: any) {
    res.status(500).json({ error: e.message });
  }
});

// PHASE 1: AUTH MODULE - Login
app.post('/api/auth/login', async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    const existing = usersDb[email];

    if (!existing) {
      // Demo fallback login
      const userId = 'usr_001';
      const token = jwt.sign({ id: userId, email: email || 'athlete@healthify.app' }, config.jwtSecret, { expiresIn: '7d' });
      return res.json({ token, message: 'Login successful' });
    }

    const valid = await bcrypt.compare(password, existing.passwordHash);
    if (!valid) return res.status(401).json({ error: 'Invalid email or password' });

    const token = jwt.sign({ id: existing.id, email: existing.email }, config.jwtSecret, { expiresIn: '7d' });
    const { passwordHash, ...userWithoutPass } = existing;
    const profile = profilesDb[existing.id];

    res.json({ token, user: userWithoutPass, profile });
  } catch (e: any) {
    res.status(500).json({ error: e.message });
  }
});

// PHASE 1: AUTH MODULE - Get Current User Session
app.get('/api/auth/me', authenticateToken, (req: Request, res: Response) => {
  const authUser = (req as any).user;
  const user = usersDb[authUser.email];
  if (!user) return res.status(404).json({ error: 'User not found' });
  const { passwordHash, ...userWithoutPass } = user;
  const profile = profilesDb[user.id];
  res.json({ user: userWithoutPass, profile });
});

// PHASE 2: PROFILE & ONBOARDING SYSTEM
app.get('/api/profile', authenticateToken, (req: Request, res: Response) => {
  const authUser = (req as any).user;
  const profile = profilesDb[authUser.id];
  res.json(profile || {});
});

app.put('/api/profile', authenticateToken, (req: Request, res: Response) => {
  const authUser = (req as any).user;
  const { heightCm, weightKg, age, gender, primaryGoal, equipmentAccess } = req.body;

  const { bmi, category, focus } = calculateBmi(heightCm || 178, weightKg || 76.5);

  const updatedProfile = {
    ...profilesDb[authUser.id],
    age,
    gender,
    heightCm,
    weightKg,
    bmi,
    bmiCategory: category,
    recommendedFocus: focus,
    primaryGoal,
    equipmentAccess,
    updatedAt: new Date().toISOString(),
  };

  profilesDb[authUser.id] = updatedProfile;
  res.json(updatedProfile);
});

// PHASE 3: WORKOUT SYSTEM
app.get('/api/workouts', authenticateToken, (req: Request, res: Response) => {
  const authUser = (req as any).user;
  res.json(workoutsDb[authUser.id] || []);
});

app.post('/api/workouts', authenticateToken, (req: Request, res: Response) => {
  const authUser = (req as any).user;
  const { title, category, durationMinutes, caloriesBurned, exercises } = req.body;

  const workout = {
    id: `wkt_${Date.now()}`,
    userId: authUser.id,
    title,
    category,
    durationMinutes,
    caloriesBurned,
    exercises,
    completedAt: new Date().toISOString(),
  };

  if (!workoutsDb[authUser.id]) workoutsDb[authUser.id] = [];
  workoutsDb[authUser.id].unshift(workout);

  res.json({ success: true, workout });
});

// PHASE 3: NUTRITION SYSTEM
app.post('/api/nutrition/meals', authenticateToken, (req: Request, res: Response) => {
  const authUser = (req as any).user;
  const { mealType, foodName, calories, proteinGrams, carbsGrams, fatsGrams } = req.body;

  const meal = {
    id: `meal_${Date.now()}`,
    userId: authUser.id,
    mealType,
    foodName,
    calories,
    proteinGrams,
    carbsGrams,
    fatsGrams,
    loggedAt: new Date().toISOString(),
  };

  if (!mealsDb[authUser.id]) mealsDb[authUser.id] = [];
  mealsDb[authUser.id].unshift(meal);

  res.json({ success: true, meal });
});

app.post('/api/nutrition/water', authenticateToken, (req: Request, res: Response) => {
  const authUser = (req as any).user;
  const { amountLiters } = req.body;

  waterLogsDb[authUser.id] = (waterLogsDb[authUser.id] || 0) + (amountLiters || 0.25);
  res.json({ totalWaterLiters: waterLogsDb[authUser.id] });
});

// PHASE 4: RECOVERY & ELDERLY WELLNESS
app.post('/api/recovery/analyze', (req: Request, res: Response) => {
  const { sleepHours, sleepQuality, fatigueLevel, stressLevel, muscleSoreness, moodLevel, restingHr } = req.body;

  const result = calculateRecoveryScore({
    sleepHours: sleepHours || 7.5,
    sleepQuality: sleepQuality || 4,
    fatigueLevel: fatigueLevel || 3,
    stressLevel: stressLevel || 3,
    muscleSoreness: muscleSoreness || 3,
    moodLevel: moodLevel || 4,
    restingHr: restingHr || 60,
  });

  const recommendation = AIService.generateWorkoutAdvice('Muscle Gain', result.scorePercent, 'full_gym');
  res.json({ ...result, recommendation });
});

app.get('/api/elderly/daily-advisor', (req: Request, res: Response) => {
  const advice = AIService.generateElderlyAdvice('Mild Difficulty', 'Mild');
  res.json(advice);
});

// PHASE 5: AI COACH (Safe OpenAI API Integration & Provider Architecture)
app.post('/api/ai/chat', async (req: Request, res: Response) => {
  const { message, query, userId, userContext, context } = req.body;
  const promptMessage = message || query || '';
  const id = userId || userContext?.userId || 'usr_001';
  const ctx = context || userContext || { name: 'Athlete', recoveryScore: 88, streakDays: 12, goal: 'Muscle Gain' };

  const result = await AIService.chat(promptMessage, id, ctx);
  res.json(result);
});

app.get('/api/ai/history', authenticateToken, (req: Request, res: Response) => {
  const authUser = (req as any).user;
  res.json(AIService.getHistory(authUser.id));
});

// PHASE 6: COMMUNITY & CHALLENGES
app.get('/api/community/posts', (req: Request, res: Response) => {
  res.json(postsDb);
});

app.post('/api/community/posts', authenticateToken, (req: Request, res: Response) => {
  const authUser = (req as any).user;
  const { content, workoutType } = req.body;

  const post = {
    id: `post_${Date.now()}`,
    userId: authUser.id,
    content,
    workoutType,
    likesCount: 0,
    commentsCount: 0,
    createdAt: new Date().toISOString(),
  };

  postsDb.unshift(post);
  res.json({ success: true, post });
});

app.get('/api/challenges', (req: Request, res: Response) => {
  res.json(challengesDb);
});

// Start Server
const PORT = config.port;
app.listen(PORT, () => {
  console.log(`⚡ Healthify Real MVP REST Backend running on port ${PORT}`);
});
