export interface RecoveryInputParams {
  sleepHours: number;
  sleepQuality: number; // 1-5
  restingHr?: number;
  systolicBp?: number;
  fatigueLevel: number; // 1-10
  stressLevel: number; // 1-10
  muscleSoreness: number; // 1-10
  moodLevel: number; // 1-5
}

export function calculateRecoveryScore(params: RecoveryInputParams) {
  let base = 80;

  if (params.sleepHours >= 8) base += 10;
  else if (params.sleepHours < 6) base -= 15;

  base += (params.sleepQuality - 3) * 4;

  if (params.restingHr && params.restingHr < 60) base += 5;
  if (params.restingHr && params.restingHr > 75) base -= 10;

  base -= (params.stressLevel - 3) * 3;
  base -= (params.fatigueLevel - 3) * 3;
  base -= (params.muscleSoreness - 3) * 2;
  base += (params.moodLevel - 3) * 3;

  const scorePercent = Math.max(12, Math.min(99, Math.round(base)));
  const stressScore = Math.min(100, Math.max(10, Math.round((params.stressLevel / 10) * 80 + (params.fatigueLevel / 10) * 20)));

  let status: 'READY TO TRAIN' | 'MODERATE FATIGUE' | 'REST NEEDED' = 'READY TO TRAIN';
  let explanation = 'Your body appears ready for moderate-to-heavy strength training today.';

  if (scorePercent < 50) {
    status = 'REST NEEDED';
    explanation = 'Systemic fatigue and elevated stress detected. Prioritize sleep, hydration, and light stretching today.';
  } else if (scorePercent < 75) {
    status = 'MODERATE FATIGUE';
    explanation = 'Moderate readiness baseline. Recommended focus: Zone-2 cardio or controlled weight hypertrophy.';
  }

  return { scorePercent, stressScore, status, explanation };
}
