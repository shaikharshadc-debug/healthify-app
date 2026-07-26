import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowRight, Check, X, Scale, User, Dumbbell, MapPin } from 'lucide-react';
import confetti from 'canvas-confetti';

export const OnboardingWizard: React.FC = () => {
  const { onboardingModalOpen, setOnboardingModalOpen, completeOnboarding } = useAuth();
  const [step, setStep] = useState(1);

  // Basic Profile Setup Form State (No stress/recovery questions during account creation)
  const [name, setName] = useState('Alex Morgan');
  const [age, setAge] = useState<number>(26);
  const [gender, setGender] = useState<'male' | 'female' | 'other'>('male');

  const [heightCm, setHeightCm] = useState<number>(178);
  const [weightKg, setWeightKg] = useState<number>(76.5);
  const [targetWeightKg, setTargetWeightKg] = useState<number>(74.0);

  const [primaryGoal, setPrimaryGoal] = useState('Muscle Gain');

  const [activityLevel, setActivityLevel] = useState('Moderately Active');
  const [sleepHours, setSleepHours] = useState<number>(7.5);
  const [experience, setExperience] = useState('Intermediate');

  const [equipmentAccess, setEquipmentAccess] = useState<'full_gym' | 'dumbbells_only' | 'bodyweight'>('full_gym');
  const [isElderlyMode, setIsElderlyMode] = useState<boolean>(false);

  if (!onboardingModalOpen) return null;

  // Calculate BMI dynamically
  const heightMeters = heightCm / 100;
  const bmi = Number((weightKg / (heightMeters * heightMeters)).toFixed(1));

  const getBmiCategory = (bmiVal: number) => {
    if (bmiVal < 18.5) return { category: 'Underweight', focus: 'Healthy Caloric Surplus & Strength Building', color: 'text-sky-400' };
    if (bmiVal < 25.0) return { category: 'Normal Weight', focus: 'Body Recomposition & Muscle Hypertrophy', color: 'text-emerald-400' };
    if (bmiVal < 30.0) return { category: 'Overweight', focus: 'Fat Loss & Moderate Strength Training', color: 'text-amber-400' };
    return { category: 'Obese', focus: 'Low-Impact Cardio & Controlled Caloric Deficit', color: 'text-rose-400' };
  };

  const bmiResult = getBmiCategory(bmi);

  const handleFinish = () => {
    try {
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.5 },
        colors: ['#FF3B5C', '#8B5CF6', '#00F5D4', '#FFD700'],
      });
    } catch (e) {
      console.log('Onboarding complete confetti');
    }

    completeOnboarding({
      name,
      age,
      gender,
      heightCm,
      weightKg,
      targetWeightKg,
      bmi,
      bmiCategory: bmiResult.category,
      recommendedFocus: bmiResult.focus,
      primaryGoal,
      activityLevel,
      sleepHours,
      experience,
      equipmentAccess,
      isElderlyMode,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl">
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.92 }}
        className="w-full max-w-xl glass-panel rounded-3xl border border-white/10 p-6 sm:p-8 shadow-2xl relative overflow-hidden"
      >
        <button
          onClick={() => setOnboardingModalOpen(false)}
          className="absolute top-4 right-4 p-2 rounded-xl bg-slate-800/80 text-slate-400 hover:text-white"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Wizard Header & Progress Bar */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-500/15 border border-violet-500/30 text-violet-300 text-xs font-semibold mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Profile Setup • Step {step} of 5</span>
          </div>
          <h2 className="text-2xl font-black font-heading text-white">
            {step === 1 && 'Personal Information'}
            {step === 2 && 'Body Metrics & BMI Engine'}
            {step === 3 && 'Fitness Goal Selection'}
            {step === 4 && 'Lifestyle & Routine'}
            {step === 5 && 'Equipment & Workout Setup'}
          </h2>

          <div className="w-full h-1.5 rounded-full bg-slate-800 mt-4 overflow-hidden">
            <div className="h-full logo-gradient-bg transition-all duration-300" style={{ width: `${(step / 5) * 100}%` }} />
          </div>
        </div>

        {/* Step 1: Personal Information */}
        {step === 1 && (
          <div className="space-y-4 text-xs">
            <div>
              <label className="text-slate-300 font-semibold block mb-1">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full p-3 rounded-xl bg-slate-900 border border-white/10 text-white outline-none text-xs"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-slate-300 font-semibold block mb-1">Age</label>
                <input
                  type="number"
                  value={age}
                  onChange={(e) => setAge(Number(e.target.value))}
                  className="w-full p-3 rounded-xl bg-slate-900 border border-white/10 text-white outline-none text-xs"
                />
              </div>

              <div>
                <label className="text-slate-300 font-semibold block mb-1">Gender</label>
                <select
                  value={gender}
                  onChange={(e) => setGender(e.target.value as any)}
                  className="w-full p-3 rounded-xl bg-slate-900 border border-white/10 text-white outline-none text-xs"
                >
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Body Metrics & Automatic BMI Engine */}
        {step === 2 && (
          <div className="space-y-4 text-xs">
            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="text-slate-300 font-semibold block mb-1">Height (cm)</label>
                <input
                  type="number"
                  value={heightCm}
                  onChange={(e) => setHeightCm(Number(e.target.value))}
                  className="w-full p-3 rounded-xl bg-slate-900 border border-white/10 text-white outline-none text-xs"
                />
              </div>

              <div>
                <label className="text-slate-300 font-semibold block mb-1">Weight (kg)</label>
                <input
                  type="number"
                  step="0.5"
                  value={weightKg}
                  onChange={(e) => setWeightKg(Number(e.target.value))}
                  className="w-full p-3 rounded-xl bg-slate-900 border border-white/10 text-white outline-none text-xs"
                />
              </div>

              <div>
                <label className="text-slate-300 font-semibold block mb-1">Target (kg)</label>
                <input
                  type="number"
                  step="0.5"
                  value={targetWeightKg}
                  onChange={(e) => setTargetWeightKg(Number(e.target.value))}
                  className="w-full p-3 rounded-xl bg-slate-900 border border-white/10 text-white outline-none text-xs"
                />
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-gradient-to-br from-[#161f33] to-[#111827] border border-violet-500/30 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Scale className="w-5 h-5 text-violet-400" />
                  <span className="font-bold text-white text-sm">Calculated BMI: {bmi}</span>
                </div>
                <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border border-white/10 ${bmiResult.color}`}>
                  {bmiResult.category}
                </span>
              </div>
              <p className="text-[11px] text-slate-300">
                Your body profile is classified as <strong>{bmiResult.category}</strong>. <br />
                <span className="text-violet-300 font-medium">Recommended focus: {bmiResult.focus}</span>
              </p>
            </div>
          </div>
        )}

        {/* Step 3: Fitness Goal */}
        {step === 3 && (
          <div className="space-y-3">
            {[
              { id: 'Fat Loss', title: 'Fat Loss & Shred', desc: 'Caloric deficit, metabolic conditioning & body recomposition' },
              { id: 'Muscle Gain', title: 'Muscle Gain & Hypertrophy', desc: 'Progressive overload strength training & hypertrophy' },
              { id: 'Strength', title: 'Maximum Power & Strength', desc: 'Heavy compound lifts & Warrior Arena dominance' },
              { id: 'Endurance', title: 'Endurance & Cardio Pacing', desc: 'Interval running & cardiovascular stamina' },
              { id: 'General Fitness', title: 'General Fitness & Longevity', desc: 'Balanced health, mobility & joint preservation' },
            ].map((g) => {
              const isSelected = primaryGoal === g.id;
              return (
                <div
                  key={g.id}
                  onClick={() => setPrimaryGoal(g.id)}
                  className={`p-3 rounded-2xl border cursor-pointer transition-all flex items-center justify-between ${
                    isSelected
                      ? 'bg-violet-600/20 border-violet-500 text-white shadow-lg'
                      : 'bg-slate-900/60 border-white/10 text-slate-300 hover:bg-white/5'
                  }`}
                >
                  <div>
                    <div className="text-xs font-bold">{g.title}</div>
                    <div className="text-[10px] text-slate-400">{g.desc}</div>
                  </div>
                  {isSelected && <Check className="w-4 h-4 text-violet-400" />}
                </div>
              );
            })}
          </div>
        )}

        {/* Step 4: Lifestyle */}
        {step === 4 && (
          <div className="space-y-4 text-xs">
            <div>
              <label className="text-slate-300 font-semibold block mb-1">Daily Activity Level</label>
              <select
                value={activityLevel}
                onChange={(e) => setActivityLevel(e.target.value)}
                className="w-full p-3 rounded-xl bg-slate-900 border border-white/10 text-white outline-none text-xs"
              >
                <option value="Sedentary">Sedentary (Desk job, under 4,000 steps)</option>
                <option value="Lightly Active">Lightly Active (1-2 workouts / week)</option>
                <option value="Moderately Active">Moderately Active (3-5 workouts / week)</option>
                <option value="Very Active">Very Active (Heavy training / active job)</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-slate-300 font-semibold block mb-1">Average Sleep (Hours)</label>
                <input
                  type="number"
                  step="0.5"
                  value={sleepHours}
                  onChange={(e) => setSleepHours(Number(e.target.value))}
                  className="w-full p-3 rounded-xl bg-slate-900 border border-white/10 text-white outline-none text-xs"
                />
              </div>

              <div>
                <label className="text-slate-300 font-semibold block mb-1">Workout Experience</label>
                <select
                  value={experience}
                  onChange={(e) => setExperience(e.target.value)}
                  className="w-full p-3 rounded-xl bg-slate-900 border border-white/10 text-white outline-none text-xs"
                >
                  <option value="Beginner">Beginner (Under 6 months)</option>
                  <option value="Intermediate">Intermediate (1 - 3 years)</option>
                  <option value="Advanced">Advanced (3+ years)</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Step 5: Equipment Access */}
        {step === 5 && (
          <div className="space-y-3">
            {[
              { id: 'full_gym', title: 'Full Commercial Gym Access', desc: 'Barbells, dumbbells, cables & machines' },
              { id: 'dumbbells_only', title: 'Home Dumbbell Setup', desc: 'Adjustable dumbbells & bench' },
              { id: 'bodyweight', title: 'No Equipment (Bodyweight Only)', desc: 'Calisthenics, push-ups, squats & outdoor cardio' },
            ].map((eq) => {
              const isSelected = equipmentAccess === eq.id;
              return (
                <div
                  key={eq.id}
                  onClick={() => setEquipmentAccess(eq.id as any)}
                  className={`p-3.5 rounded-2xl border cursor-pointer transition-all flex items-center justify-between ${
                    isSelected
                      ? 'bg-violet-600/20 border-violet-500 text-white shadow-lg'
                      : 'bg-slate-900/60 border-white/10 text-slate-300 hover:bg-white/5'
                  }`}
                >
                  <div>
                    <div className="text-xs font-bold text-white">{eq.title}</div>
                    <div className="text-[10px] text-slate-400">{eq.desc}</div>
                  </div>
                  {isSelected && <Check className="w-4 h-4 text-violet-400" />}
                </div>
              );
            })}

            <label className="flex items-center gap-3 p-3 rounded-2xl bg-rose-500/10 border border-rose-500/30 cursor-pointer mt-2">
              <input
                type="checkbox"
                checked={isElderlyMode}
                onChange={(e) => setIsElderlyMode(e.target.checked)}
                className="w-4 h-4 accent-rose-500 rounded"
              />
              <span className="text-xs font-semibold text-rose-300">
                Activate Senior Safe Mobility Mode (Focus on joint preservation)
              </span>
            </label>
          </div>
        )}

        {/* Wizard Controls */}
        <div className="flex items-center justify-between mt-6 pt-4 border-t border-white/10">
          {step > 1 ? (
            <button
              onClick={() => setStep(step - 1)}
              className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs font-semibold hover:bg-slate-700"
            >
              Back
            </button>
          ) : (
            <div />
          )}

          {step < 5 ? (
            <button
              onClick={() => setStep(step + 1)}
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl logo-gradient-bg text-white text-xs font-bold shadow-lg"
            >
              <span>Next Step</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={handleFinish}
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-emerald-500 text-black font-extrabold text-xs shadow-lg hover:bg-emerald-400"
            >
              <span>Save Setup & Enter Dashboard</span>
              <Check className="w-4 h-4" />
            </button>
          )}
        </div>
      </motion.div>
    </div>
  );
};
