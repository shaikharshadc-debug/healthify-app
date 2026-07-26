import { config } from '../config';

export class AIService {
  private static aiChatsDb: Record<string, { query: string; reply: string; timestamp: string }[]> = {};

  /**
   * Generates workout advice based on goal, recovery score, and equipment setup
   */
  static generateWorkoutAdvice(userGoal: string, recoveryScore: number, equipment: string) {
    if (recoveryScore < 50) {
      return {
        title: 'Light Mobility & Active Recovery',
        category: 'mobility',
        durationMinutes: 20,
        estimatedBurnCalories: 120,
        difficulty: 'Beginner',
        selectionReason: `Calibrated for lower recovery baseline (${recoveryScore}%). Focus on gentle stretching and joint mobility.`,
      };
    }

    if (equipment === 'bodyweight') {
      return {
        title: 'Home Bodyweight Conditioning Circuit',
        category: 'hiit',
        durationMinutes: 30,
        estimatedBurnCalories: 320,
        difficulty: 'Intermediate',
        selectionReason: 'Tailored for bodyweight training and metabolic conditioning.',
      };
    }

    return {
      title: 'Push Hypertrophy & Strength',
      category: 'strength',
      durationMinutes: 45,
      estimatedBurnCalories: 450,
      difficulty: 'Intermediate',
      selectionReason: `Chosen because your recovery score is ${recoveryScore}% (Peak Readiness) and your goal is ${userGoal}.`,
    };
  }

  /**
   * Generates nutrition pacing & macro guidance
   */
  static generateNutritionAdvice(userGoal: string, targetCalories: number, proteinGrams: number) {
    return {
      dailyTargetCalories: targetCalories,
      dailyTargetProtein: proteinGrams,
      advice: `For your primary goal of ${userGoal}, aim for 1.8g to 2.2g of protein per kg of bodyweight. Prioritize high-quality protein sources like paneer, chicken breast, eggs, or whey protein shakes.`,
    };
  }

  /**
   * Generates CNS recovery advice
   */
  static generateRecoveryAdvice(recoveryScore: number, stressScore: number) {
    if (recoveryScore >= 80) {
      return 'Peak CNS readiness detected. Excellent baseline for heavy compound lifts and progressive overload.';
    } else if (recoveryScore >= 50) {
      return 'Moderate readiness. Focus on controlled hypertrophy weight work with standard rest intervals.';
    }
    return 'Elevated stress and fatigue detected. Prioritize active rest, gentle mobility, and 8+ hours of sleep.';
  }

  /**
   * Generates safe elderly mobility guidance with medical disclaimers
   */
  static generateElderlyAdvice(mobilityLevel: string, painLevel: string) {
    return {
      foodTip: 'Add suitable protein to your breakfast through eggs, dal, paneer, or Greek yogurt to maintain muscle strength.',
      safetyTip: 'Keep household walkways clear of loose rugs to reduce fall risk and stand up slowly to prevent dizziness.',
      mythText: 'Older adults should avoid physical exercise to protect their joints.',
      truthText: 'Safe, age-appropriate movement helps maintain strength, joint lubrication, balance, and independence.',
      exerciseRec:
        mobilityLevel === 'Limited Mobility' || painLevel === 'Severe'
          ? { title: 'Seated Mobility & Ankle Circles', duration: '12 min', intensity: 'Gentle' }
          : { title: 'Postural Balance & Chair Squats', duration: '20 min', intensity: 'Moderate' },
      medicalDisclaimer: 'Healthify provides wellness support and does not replace professional medical advice.',
    };
  }

  /**
   * Analyzes user fitness progress trends
   */
  static analyzeFitnessProgress(workoutCount: number, prCount: number, weightTrend: string) {
    return {
      summary: `You have completed ${workoutCount} workouts and logged ${prCount} personal records. Weight trend: ${weightTrend}.`,
      recommendation: 'Maintain continuous progressive overload while allowing adequate 48-hour recovery between major muscle groups.',
    };
  }

  /**
   * Main AI Coach Chat interface supporting OpenAI API integration & safe fallback engine
   */
  static async chat(
    message: string,
    userId: string,
    context?: { name?: string; recoveryScore?: number; streakDays?: number; goal?: string; age?: number; fitnessLevel?: string }
  ): Promise<{ reply: string; mode: 'training' | 'recovery' | 'warrior'; timestamp: string; isDemoMode: boolean }> {
    const userContext = {
      userId,
      name: context?.name || 'Athlete',
      recoveryScore: context?.recoveryScore || 88,
      streakDays: context?.streakDays || 12,
      goal: context?.goal || 'Muscle Gain',
      age: context?.age || 26,
      fitnessLevel: context?.fitnessLevel || 'Intermediate',
    };

    const apiKey = config.openAiApiKey;
    const isApiKeyValid = apiKey && apiKey !== 'your_api_key_here' && apiKey.startsWith('sk-');

    if (isApiKeyValid && config.aiProvider === 'openai') {
      try {
        const response = await fetch('https://api.openai.com/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${apiKey}`,
          },
          body: JSON.stringify({
            model: 'gpt-3.5-turbo',
            messages: [
              {
                role: 'system',
                content: `You are the Healthify AI Coach, a premium fitness & recovery coach for ${userContext.name} (Age: ${userContext.age}, Level: ${userContext.fitnessLevel}). Primary Goal: ${userContext.goal}, Recovery Score: ${userContext.recoveryScore}%, Streak: ${userContext.streakDays} days. Provide motivating, scientific, personalized fitness advice. Do not make medical diagnoses.`,
              },
              { role: 'user', content: message },
            ],
          }),
        });

        if (response.ok) {
          const data = await response.json();
          const reply = data?.choices?.[0]?.message?.content || this.getFallbackReply(message, userContext);
          this.saveChat(userId, message, reply);
          return { reply, mode: this.detectMode(message), timestamp: new Date().toISOString(), isDemoMode: false };
        }
      } catch (e) {
        console.log('OpenAI API request failed, switching to safe fallback AI engine');
      }
    }

    // Safe Fallback Engine when OpenAI API Key is missing or invalid
    const fallbackReply = this.getFallbackReply(message, userContext);
    this.saveChat(userId, message, fallbackReply);
    return {
      reply: fallbackReply,
      mode: this.detectMode(message),
      timestamp: new Date().toISOString(),
      isDemoMode: true,
    };
  }

  private static getFallbackReply(
    message: string,
    userContext: { name: string; recoveryScore: number; streakDays: number; goal: string }
  ) {
    const q = message.toLowerCase();

    if (q.includes('battle') || q.includes('pr') || q.includes('challenge') || q.includes('record')) {
      return `Prepare for victory, ${userContext.name}! You are on a ${userContext.streakDays}-day streak. Your next record is waiting—push every rep with maximum focus! 🛡️⚡`;
    }

    if (q.includes('recovery') || q.includes('sleep') || q.includes('rest') || q.includes('sore')) {
      return `Your recovery score is currently ${userContext.recoveryScore}%. Your nervous system efficiency requires adequate sleep (7.5+ hours) and low-impact active recovery today.`;
    }

    if (q.includes('protein') || q.includes('food') || q.includes('meal') || q.includes('nutrition')) {
      return `For your goal of ${userContext.goal}, aim for 1.8g to 2.2g of protein per kg of bodyweight. Lean paneer, chicken, eggs, or whey protein post-workout are excellent choices.`;
    }

    if (q.includes('chest') || q.includes('bench') || q.includes('workout') || q.includes('train')) {
      return `AI Coach is currently running in basic mode. Based on your goal of ${userContext.goal} and recovery score of ${userContext.recoveryScore}%, a chest strength workout with progressive overload is recommended.`;
    }

    return `AI Coach is currently running in basic mode. Based on your goal of ${userContext.goal}, consistency on your ${userContext.streakDays}-day streak is your greatest advantage!`;
  }

  private static detectMode(message: string): 'training' | 'recovery' | 'warrior' {
    const q = message.toLowerCase();
    if (q.includes('battle') || q.includes('pr') || q.includes('challenge') || q.includes('record')) return 'warrior';
    if (q.includes('recovery') || q.includes('sleep') || q.includes('rest')) return 'recovery';
    return 'training';
  }

  private static saveChat(userId: string, query: string, reply: string) {
    if (!this.aiChatsDb[userId]) this.aiChatsDb[userId] = [];
    this.aiChatsDb[userId].push({ query, reply, timestamp: new Date().toISOString() });
  }

  static getHistory(userId: string) {
    return this.aiChatsDb[userId] || [];
  }
}
