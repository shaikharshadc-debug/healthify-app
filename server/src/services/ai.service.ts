export class AIService {
  static aiChatsDb: Record<string, { query: string; reply: string; timestamp: string }[]> = {};

  static generateWorkoutRecommendation(userGoal: string, recoveryScore: number, equipment: string) {
    if (recoveryScore < 50) {
      return {
        title: 'Light Mobility & Active Recovery',
        category: 'mobility',
        durationMinutes: 20,
        estimatedBurnCalories: 120,
        difficulty: 'Beginner',
        selectionReason: `Calibrated for low recovery score (${recoveryScore}%). Focus on gentle stretching and joint mobility.`,
      };
    }

    if (equipment === 'bodyweight') {
      return {
        title: 'Home Bodyweight Conditioning Circuit',
        category: 'hiit',
        durationMinutes: 30,
        estimatedBurnCalories: 320,
        difficulty: 'Intermediate',
        selectionReason: 'Generated for bodyweight setup and active metabolic conditioning.',
      };
    }

    return {
      title: 'Push Hypertrophy & Power',
      category: 'strength',
      durationMinutes: 45,
      estimatedBurnCalories: 450,
      difficulty: 'Intermediate',
      selectionReason: `Chosen because your recovery score is ${recoveryScore}% (Peak Readiness) and your goal is ${userGoal}.`,
    };
  }

  static async chatWithOpenAI(
    query: string,
    userContext: { userId: string; name: string; recoveryScore: number; streakDays: number; goal: string }
  ) {
    const apiKey = process.env.OPENAI_API_KEY;
    const history = this.aiChatsDb[userContext.userId] || [];

    if (apiKey) {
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
                content: `You are the Healthify AI Coach, a premium fitness & recovery coach for ${userContext.name}. Goal: ${userContext.goal}, Recovery Score: ${userContext.recoveryScore}%, Streak: ${userContext.streakDays} days. Provide motivating, scientific, personalized fitness advice. Do not make medical diagnoses.`,
              },
              { role: 'user', content: query },
            ],
          }),
        });

        const data = await response.json();
        const reply = data?.choices?.[0]?.message?.content || this.getFallbackReply(query, userContext);
        this.saveChat(userContext.userId, query, reply);
        return { reply, mode: this.detectMode(query) };
      } catch (e) {
        console.log('OpenAI API call failed, using fallback AI engine');
      }
    }

    const reply = this.getFallbackReply(query, userContext);
    this.saveChat(userContext.userId, query, reply);
    return { reply, mode: this.detectMode(query) };
  }

  static getFallbackReply(
    query: string,
    userContext: { name: string; recoveryScore: number; streakDays: number; goal: string }
  ) {
    const q = query.toLowerCase();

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
      return `Based on your goal of ${userContext.goal} and recovery score of ${userContext.recoveryScore}%, I recommend 4 sets of Barbell Bench Press followed by Incline Dumbbell Press focusing on controlled 3-second eccentric tempo.`;
    }

    return `As your Healthify AI Coach, I recommend staying aligned with your primary goal of ${userContext.goal}. Consistency on your ${userContext.streakDays}-day streak is your greatest advantage!`;
  }

  static detectMode(query: string): 'training' | 'recovery' | 'warrior' {
    const q = query.toLowerCase();
    if (q.includes('battle') || q.includes('pr') || q.includes('challenge') || q.includes('record')) return 'warrior';
    if (q.includes('recovery') || q.includes('sleep') || q.includes('rest')) return 'recovery';
    return 'training';
  }

  static saveChat(userId: string, query: string, reply: string) {
    if (!this.aiChatsDb[userId]) this.aiChatsDb[userId] = [];
    this.aiChatsDb[userId].push({ query, reply, timestamp: new Date().toISOString() });
  }

  static getHistory(userId: string) {
    return this.aiChatsDb[userId] || [];
  }
}
