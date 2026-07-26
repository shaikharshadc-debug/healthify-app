export function calculateBmi(heightCm: number, weightKg: number) {
  const heightM = heightCm / 100;
  const bmi = Number((weightKg / (heightM * heightM)).toFixed(1));

  let category = 'Normal Weight';
  let focus = 'Body Recomposition & Muscle Hypertrophy';

  if (bmi < 18.5) {
    category = 'Underweight';
    focus = 'Healthy Caloric Surplus & Strength Building';
  } else if (bmi < 25.0) {
    category = 'Normal Weight';
    focus = 'Body Recomposition & Muscle Hypertrophy';
  } else if (bmi < 30.0) {
    category = 'Overweight';
    focus = 'Fat Loss & Moderate Strength Training';
  } else {
    category = 'Obese';
    focus = 'Low-Impact Cardio & Controlled Caloric Deficit';
  }

  return { bmi, category, focus };
}
