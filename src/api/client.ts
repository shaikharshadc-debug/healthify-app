const API_BASE_URL = 'http://localhost:5000/api';

export const apiClient = {
  async healthCheck() {
    try {
      const res = await fetch(`${API_BASE_URL}/healthcheck`);
      return await res.json();
    } catch (e) {
      return { status: 'offline_fallback' };
    }
  },

  async register(name: string, email: string, password?: string) {
    try {
      const res = await fetch(`${API_BASE_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password: password || 'password' }),
      });
      return await res.json();
    } catch (e) {
      return { token: 'demo_jwt_token', user: { id: `usr_${Date.now()}`, name, email } };
    }
  },

  async login(email: string, password?: string) {
    try {
      const res = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password: password || 'password' }),
      });
      return await res.json();
    } catch (e) {
      return { token: 'demo_jwt_token' };
    }
  },

  async updateProfile(profileData: any, token?: string) {
    try {
      const res = await fetch(`${API_BASE_URL}/profile`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify(profileData),
      });
      return await res.json();
    } catch (e) {
      return { success: true, profile: profileData };
    }
  },

  async analyzeRecovery(recoveryParams: any) {
    try {
      const res = await fetch(`${API_BASE_URL}/recovery/analyze`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(recoveryParams),
      });
      return await res.json();
    } catch (e) {
      return { scorePercent: 88, stressScore: 30, status: 'READY TO TRAIN' };
    }
  },

  async saveWorkout(workoutData: any, token?: string) {
    try {
      const res = await fetch(`${API_BASE_URL}/workouts`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify(workoutData),
      });
      return await res.json();
    } catch (e) {
      return { success: true, workout: workoutData };
    }
  },

  async logMeal(mealData: any, token?: string) {
    try {
      const res = await fetch(`${API_BASE_URL}/nutrition/meals`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify(mealData),
      });
      return await res.json();
    } catch (e) {
      return { success: true, meal: mealData };
    }
  },

  async getAICoachReply(query: string, userContext: any) {
    try {
      const res = await fetch(`${API_BASE_URL}/ai/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query, userContext }),
      });
      return await res.json();
    } catch (e) {
      return { reply: 'Keep pushing your daily consistency!', mode: 'training' };
    }
  },

  async getChallenges() {
    try {
      const res = await fetch(`${API_BASE_URL}/challenges`);
      return await res.json();
    } catch (e) {
      return [];
    }
  },
};
