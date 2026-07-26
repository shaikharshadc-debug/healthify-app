import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { MOCK_WORKOUT_PLANS } from '../../data/mockData';
import { WorkoutPlan } from '../../types';
import { QuickActionModal } from '../dashboard/QuickActionModal';
import { Heart, AlertCircle, Sparkles, CheckCircle2, Stethoscope, Footprints, ShieldAlert, ArrowRight, Sun, Apple, Lightbulb, ShieldCheck, ChevronRight, Activity, RotateCcw } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const ElderlyWellnessView: React.FC = () => {
  const { user } = useAuth();

  // State to control flow: assessment completion gate
  const [hasSubmittedAssessment, setHasSubmittedAssessment] = useState<boolean>(false);
  const [assessmentStep, setAssessmentStep] = useState<1 | 2>(1);

  // Form State - Basic Info
  const [age, setAge] = useState<number>(user.healthAssessment?.age || 68);
  const [gender, setGender] = useState<'male' | 'female' | 'other'>(user.healthAssessment?.gender || 'female');
  const [heightCm, setHeightCm] = useState<number>(user.healthAssessment?.heightCm || 162);
  const [weightKg, setWeightKg] = useState<number>(user.healthAssessment?.weightKg || 62.0);
  const [mobilityLevel, setMobilityLevel] = useState<'Fully Active' | 'Mild Difficulty' | 'Limited Mobility' | 'Requires Assistance'>('Mild Difficulty');

  // Form State - Health Vitals & Metrics
  const [systolicBp, setSystolicBp] = useState<number>(124);
  const [diastolicBp, setDiastolicBp] = useState<number>(82);
  const [fastingSugar, setFastingSugar] = useState<number>(98);
  const [postMealSugar, setPostMealSugar] = useState<number>(135);
  const [restingHr, setRestingHr] = useState<number>(66);
  const [sleepHours, setSleepHours] = useState<number>(8.0);
  const [sleepQuality, setSleepQuality] = useState<'Poor' | 'Average' | 'Good'>('Good');
  const [fatigueLevel, setFatigueLevel] = useState<number>(3);
  const [jointPain, setJointPain] = useState<'None' | 'Mild' | 'Moderate' | 'Severe'>('Mild');
  const [previousFalls, setPreviousFalls] = useState<boolean>(false);
  const [userConditions, setUserConditions] = useState<string[]>(['Hypertension', 'Joint Problems']);

  // Active workout modal
  const [activeWorkoutModal, setActiveWorkoutModal] = useState<WorkoutPlan | null>(null);

  // Myth Buster State Index
  const [activeMythIndex, setActiveMythIndex] = useState<number>(0);

  const mythsList = [
    {
      myth: "Older adults should avoid all physical exercise to protect their joints.",
      truth: "Safe, age-appropriate movement helps maintain strength, joint lubrication, balance, and independence.",
    },
    {
      myth: "Joint pain means you must stop moving completely.",
      truth: "Appropriate low-impact exercise supports joint mobility, though sharp or severe pain should be evaluated by a doctor.",
    },
    {
      myth: "Protein is only important for young athletes and bodybuilders.",
      truth: "Protein is essential for seniors to prevent muscle loss (sarcopenia) and support tissue repair.",
    },
  ];

  const safetyTips = [
    "Keep household walkways and hallways clear of loose rugs to reduce fall risk.",
    "Stand up slowly from seated or sleeping positions to avoid sudden dizziness.",
    "Perform gentle ankle circles and light shoulder rolls before starting your morning walk.",
    "Wear supportive, non-slip footwear during exercise sessions and daily walks.",
  ];

  const foodAdviceList = [
    "Add suitable protein to your breakfast through eggs, dal, paneer, or Greek yogurt.",
    "Remember to sip water regularly throughout the day, even if you do not feel intensely thirsty.",
    "Include fiber-rich whole fruits and leafy vegetables to support gut health and blood sugar regulation.",
  ];

  const toggleCondition = (cond: string) => {
    setUserConditions((prev) =>
      prev.includes(cond) ? prev.filter((c) => c !== cond) : [...prev, cond]
    );
  };

  const handleAssessmentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setHasSubmittedAssessment(true);
  };

  // Workout Recommendation Logic tailored to mobility
  const getTailoredRecommendation = () => {
    if (mobilityLevel === 'Requires Assistance' || mobilityLevel === 'Limited Mobility' || jointPain === 'Severe') {
      return {
        activity: 'Chair Mobility & Supported Stability Holds',
        duration: '12 Minutes',
        intensity: 'Gentle & Supported',
        description: 'Seated leg extensions, ankle circles, and supported chair stands.',
      };
    }
    if (mobilityLevel === 'Mild Difficulty' || jointPain === 'Moderate') {
      return {
        activity: 'Postural Balance & Gentle Walking',
        duration: '20 Minutes',
        intensity: 'Moderate & Controlled',
        description: 'Chair squats, wall push-ups, and light indoor pacing.',
      };
    }
    return {
      activity: 'Active Senior Resistance Band Workout',
      duration: '30 Minutes',
      intensity: 'Light Strength Training',
      description: 'Band pull-aparts, bodyweight squats, and balance holds.',
    };
  };

  const exerciseRec = getTailoredRecommendation();
  const seniorWorkoutPlan = MOCK_WORKOUT_PLANS.find((w) => w.category === 'elderly_mobility') || MOCK_WORKOUT_PLANS[0];

  return (
    <div className="space-y-6 pb-20 max-w-5xl mx-auto text-slate-100 font-sans">
      {/* Prominent Mandatory Medical Safety Disclaimer */}
      <div className="p-4 rounded-3xl bg-rose-500/15 border-2 border-rose-500/40 flex items-start gap-3.5 shadow-lg">
        <AlertCircle className="w-6 h-6 text-rose-400 shrink-0 mt-0.5" />
        <div className="text-xs sm:text-sm">
          <strong className="text-rose-300 font-bold block mb-0.5">Healthify Medical & Safety Disclaimer:</strong>
          <span className="text-rose-100/90 leading-relaxed font-medium">
            Healthify provides wellness support and does not replace professional medical advice.
          </span>
        </div>
      </div>

      {/* Header Banner */}
      <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-rose-500/30 relative overflow-hidden shadow-2xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-rose-500/20 border border-rose-500/40 text-rose-300 text-xs font-bold uppercase tracking-wider">
              <Heart className="w-4 h-4 text-rose-400 fill-rose-500" />
              <span>Geriatric Wellness & Prevention Suite</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-black font-heading text-white">Elderly Wellness Hub</h1>
            <p className="text-xs sm:text-sm text-slate-300">
              Safe mobility guidance, vital awareness tracking, fall prevention, and daily health advice.
            </p>
          </div>

          {hasSubmittedAssessment && (
            <button
              onClick={() => setHasSubmittedAssessment(false)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-slate-900 border border-white/10 text-slate-300 hover:text-white text-xs font-bold shrink-0"
            >
              <RotateCcw className="w-4 h-4 text-rose-400" />
              <span>Re-Take Assessment</span>
            </button>
          )}
        </div>
      </div>

      {/* FLOW GATE: STEP 1 - WELCOME & HEALTH ASSESSMENT FORM */}
      {!hasSubmittedAssessment ? (
        <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/10 space-y-6">
          {/* Welcome / Intro Box */}
          <div className="p-5 rounded-2xl bg-gradient-to-br from-[#161f33] to-[#111827] border border-rose-500/30 space-y-2">
            <h2 className="text-xl font-extrabold text-white flex items-center gap-2">
              <Stethoscope className="w-5 h-5 text-rose-400" />
              <span>Welcome to Elderly Health Assessment</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              To generate your personalized wellness report, exercise recommendations, and safety indicators, please complete your health baseline assessment below.
            </p>
          </div>

          {/* Form Wizard Navigation */}
          <div className="flex items-center justify-between border-b border-white/10 pb-3 text-xs font-bold">
            <button
              type="button"
              onClick={() => setAssessmentStep(1)}
              className={`pb-2 border-b-2 transition-all ${
                assessmentStep === 1 ? 'border-rose-500 text-rose-300' : 'border-transparent text-slate-400'
              }`}
            >
              1. Basic Info & Mobility
            </button>
            <button
              type="button"
              onClick={() => setAssessmentStep(2)}
              className={`pb-2 border-b-2 transition-all ${
                assessmentStep === 2 ? 'border-rose-500 text-rose-300' : 'border-transparent text-slate-400'
              }`}
            >
              2. Health Vitals & Conditions
            </button>
          </div>

          <form onSubmit={handleAssessmentSubmit} className="space-y-6">
            {/* Step 1: Basic Info & Mobility */}
            {assessmentStep === 1 && (
              <div className="space-y-5 text-xs">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div>
                    <label className="text-slate-300 font-bold block mb-1">Age</label>
                    <input
                      type="number"
                      value={age}
                      onChange={(e) => setAge(Number(e.target.value))}
                      className="w-full p-3 rounded-xl bg-slate-900 border border-white/10 text-white font-bold"
                    />
                  </div>

                  <div>
                    <label className="text-slate-300 font-bold block mb-1">Gender</label>
                    <select
                      value={gender}
                      onChange={(e) => setGender(e.target.value as any)}
                      className="w-full p-3 rounded-xl bg-slate-900 border border-white/10 text-white font-bold"
                    >
                      <option value="female">Female</option>
                      <option value="male">Male</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-slate-300 font-bold block mb-1">Height (cm)</label>
                    <input
                      type="number"
                      value={heightCm}
                      onChange={(e) => setHeightCm(Number(e.target.value))}
                      className="w-full p-3 rounded-xl bg-slate-900 border border-white/10 text-white font-bold"
                    />
                  </div>

                  <div>
                    <label className="text-slate-300 font-bold block mb-1">Weight (kg)</label>
                    <input
                      type="number"
                      step="0.5"
                      value={weightKg}
                      onChange={(e) => setWeightKg(Number(e.target.value))}
                      className="w-full p-3 rounded-xl bg-slate-900 border border-white/10 text-white font-bold"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-slate-300 font-bold block mb-2">Current Mobility Level</label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {(['Fully Active', 'Mild Difficulty', 'Limited Mobility', 'Requires Assistance'] as const).map((m) => (
                      <button
                        type="button"
                        key={m}
                        onClick={() => setMobilityLevel(m)}
                        className={`p-3 rounded-xl font-bold text-center transition-all ${
                          mobilityLevel === m ? 'bg-rose-600 text-white shadow-md' : 'bg-slate-900 text-slate-400 border border-white/5'
                        }`}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex justify-end pt-4">
                  <button
                    type="button"
                    onClick={() => setAssessmentStep(2)}
                    className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-rose-600 text-white font-extrabold text-xs shadow-lg"
                  >
                    <span>Next: Health Vitals</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Step 2: Health Vitals & Existing Conditions */}
            {assessmentStep === 2 && (
              <div className="space-y-5 text-xs">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div>
                    <label className="text-slate-300 font-bold block mb-1">Systolic BP</label>
                    <input
                      type="number"
                      value={systolicBp}
                      onChange={(e) => setSystolicBp(Number(e.target.value))}
                      className="w-full p-3 rounded-xl bg-slate-900 border border-white/10 text-white font-bold"
                    />
                  </div>

                  <div>
                    <label className="text-slate-300 font-bold block mb-1">Diastolic BP</label>
                    <input
                      type="number"
                      value={diastolicBp}
                      onChange={(e) => setDiastolicBp(Number(e.target.value))}
                      className="w-full p-3 rounded-xl bg-slate-900 border border-white/10 text-white font-bold"
                    />
                  </div>

                  <div>
                    <label className="text-slate-300 font-bold block mb-1">Fasting Sugar (mg/dL)</label>
                    <input
                      type="number"
                      value={fastingSugar}
                      onChange={(e) => setFastingSugar(Number(e.target.value))}
                      className="w-full p-3 rounded-xl bg-slate-900 border border-white/10 text-white font-bold"
                    />
                  </div>

                  <div>
                    <label className="text-slate-300 font-bold block mb-1">Post Meal Sugar (mg/dL)</label>
                    <input
                      type="number"
                      value={postMealSugar}
                      onChange={(e) => setPostMealSugar(Number(e.target.value))}
                      className="w-full p-3 rounded-xl bg-slate-900 border border-white/10 text-white font-bold"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div>
                    <label className="text-slate-300 font-bold block mb-1">Resting HR (Optional)</label>
                    <input
                      type="number"
                      value={restingHr}
                      onChange={(e) => setRestingHr(Number(e.target.value))}
                      className="w-full p-3 rounded-xl bg-slate-900 border border-white/10 text-white font-bold"
                    />
                  </div>

                  <div>
                    <label className="text-slate-300 font-bold block mb-1">Sleep Duration (hrs)</label>
                    <input
                      type="number"
                      step="0.5"
                      value={sleepHours}
                      onChange={(e) => setSleepHours(Number(e.target.value))}
                      className="w-full p-3 rounded-xl bg-slate-900 border border-white/10 text-white font-bold"
                    />
                  </div>

                  <div>
                    <label className="text-slate-300 font-bold block mb-1">Joint Pain Level</label>
                    <select
                      value={jointPain}
                      onChange={(e) => setJointPain(e.target.value as any)}
                      className="w-full p-3 rounded-xl bg-slate-900 border border-white/10 text-white font-bold"
                    >
                      <option value="None">None</option>
                      <option value="Mild">Mild</option>
                      <option value="Moderate">Moderate</option>
                      <option value="Severe">Severe</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-slate-300 font-bold block mb-1">Previous Fall History?</label>
                    <div className="flex rounded-xl bg-slate-900 p-1 border border-white/10">
                      <button
                        type="button"
                        onClick={() => setPreviousFalls(false)}
                        className={`flex-1 py-1.5 rounded-lg font-bold text-center ${!previousFalls ? 'bg-emerald-600 text-white' : 'text-slate-400'}`}
                      >
                        No
                      </button>
                      <button
                        type="button"
                        onClick={() => setPreviousFalls(true)}
                        className={`flex-1 py-1.5 rounded-lg font-bold text-center ${previousFalls ? 'bg-amber-600 text-white' : 'text-slate-400'}`}
                      >
                        Yes
                      </button>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="text-slate-300 font-bold block mb-2">Existing Conditions</label>
                  <div className="flex flex-wrap gap-2">
                    {['Diabetes', 'Hypertension', 'Arthritis', 'Heart Conditions', 'Osteoporosis'].map((cond) => {
                      const isChecked = userConditions.includes(cond);
                      return (
                        <button
                          type="button"
                          key={cond}
                          onClick={() => toggleCondition(cond)}
                          className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all border ${
                            isChecked ? 'bg-rose-500/20 text-rose-300 border-rose-500/40' : 'bg-slate-900 text-slate-400 border-white/10'
                          }`}
                        >
                          {cond} {isChecked && '✓'}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex justify-between items-center pt-4 border-t border-white/10">
                  <button
                    type="button"
                    onClick={() => setAssessmentStep(1)}
                    className="px-4 py-2.5 rounded-xl bg-slate-800 text-slate-300 text-xs font-bold"
                  >
                    Back to Step 1
                  </button>

                  <button
                    type="submit"
                    className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-emerald-500 text-black font-extrabold text-xs shadow-lg hover:bg-emerald-400"
                  >
                    <span>Generate Elderly Wellness Report</span>
                    <CheckCircle2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </form>
        </div>
      ) : (
        /* FLOW GATE: STEP 2 - RESULTS REPORT & DAILY ADVISOR FEATURE */
        <div className="space-y-6">
          {/* Elderly Wellness Report Section */}
          <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/10 space-y-6">
            <div className="flex justify-between items-center pb-4 border-b border-white/10">
              <div>
                <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold uppercase">
                  Assessment Complete
                </span>
                <h2 className="text-2xl font-black font-heading text-white mt-1">Elderly Wellness Report</h2>
              </div>
              <div className="text-right text-xs text-slate-400">
                <span>Calculated for {age}y {gender}</span>
              </div>
            </div>

            {/* Health Summary Box */}
            <div className="p-4 rounded-2xl bg-slate-900/80 border border-white/5 space-y-1 text-xs">
              <div className="font-bold text-white text-sm">Health Summary</div>
              <p className="text-slate-300 leading-relaxed">
                Your wellness profile has been created. Current mobility status ({mobilityLevel}) suggests prioritizing gentle joint flexibility, posture balance, and safe stability exercises.
              </p>
            </div>

            {/* Wellness Indicators Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div className="p-4 rounded-2xl bg-slate-900/80 border border-white/5 space-y-1">
                <div className="text-slate-400 font-semibold">Blood Pressure</div>
                <div className="text-base font-bold text-rose-300">{systolicBp} / {diastolicBp} mmHg</div>
                <div className="text-[10px] text-emerald-400 font-bold">Normal Range</div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900/80 border border-white/5 space-y-1">
                <div className="text-slate-400 font-semibold">Blood Sugar</div>
                <div className="text-base font-bold text-amber-300">{fastingSugar} mg/dL</div>
                <div className="text-[10px] text-amber-400 font-bold">Fasting Tracked</div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900/80 border border-white/5 space-y-1">
                <div className="text-slate-400 font-semibold">Energy Status</div>
                <div className="text-base font-bold text-emerald-400">Stable Readiness</div>
                <div className="text-[10px] text-slate-400">{sleepHours}h Sleep</div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900/80 border border-white/5 space-y-1">
                <div className="text-slate-400 font-semibold">Mobility Score</div>
                <div className="text-base font-bold text-violet-300">85 / 100</div>
                <div className="text-[10px] text-slate-400">{mobilityLevel}</div>
              </div>
            </div>

            {/* Tailored Daily Exercise Recommendation */}
            <div className="p-5 rounded-2xl bg-gradient-to-br from-[#161f33] to-[#111827] border border-rose-500/30 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <span className="text-[10px] font-bold text-rose-300 uppercase tracking-wider">
                  Tailored Daily Exercise Recommendation
                </span>
                <h3 className="text-lg font-bold text-white mt-0.5">{exerciseRec.activity}</h3>
                <p className="text-xs text-slate-300 mt-1 max-w-xl">{exerciseRec.description}</p>
                <div className="flex gap-3 text-xs text-slate-400 mt-2 font-medium">
                  <span>Duration: <strong className="text-white">{exerciseRec.duration}</strong></span>
                  <span>• Intensity: <strong className="text-rose-300">{exerciseRec.intensity}</strong></span>
                </div>
              </div>

              <button
                onClick={() => setActiveWorkoutModal(seniorWorkoutPlan)}
                className="px-6 py-3 rounded-2xl bg-rose-600 text-white font-extrabold text-xs shadow-lg hover:bg-rose-500 transition-colors shrink-0"
              >
                Start Safe Routine
              </button>
            </div>
          </div>

          {/* FEATURE 2: DAILY WELLNESS ADVISOR */}
          <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/10 space-y-6">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-amber-500/20 text-amber-300 border border-amber-500/30">
                <Sun className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold font-heading text-white">Daily Wellness Advisor</h3>
                <p className="text-xs text-slate-400">Daily nutrition advice, safety tips, and senior myth busters.</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              {/* Daily Food Advice Card */}
              <div className="p-5 rounded-2xl bg-slate-900/80 border border-white/5 space-y-3">
                <div className="flex items-center gap-2 font-bold text-amber-300 text-sm">
                  <Apple className="w-4 h-4 text-amber-400" />
                  <span>Today's Food Advice</span>
                </div>
                <p className="text-slate-200 leading-relaxed font-medium">
                  "{foodAdviceList[0]}"
                </p>
                <div className="text-[10px] text-slate-400 pt-2 border-t border-white/5">
                  General nutritional guidance for vitality.
                </div>
              </div>

              {/* Myth Buster Interactive Card */}
              <div className="p-5 rounded-2xl bg-slate-900/80 border border-white/5 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 font-bold text-violet-300 text-sm">
                    <Lightbulb className="w-4 h-4 text-violet-400" />
                    <span>Senior Myth Buster</span>
                  </div>
                  <button
                    onClick={() => setActiveMythIndex((prev) => (prev + 1) % mythsList.length)}
                    className="text-[10px] font-bold text-violet-400 hover:underline"
                  >
                    Next Myth
                  </button>
                </div>

                <div className="space-y-2">
                  <div className="p-2.5 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-300 font-semibold">
                    Myth: "{mythsList[activeMythIndex].myth}"
                  </div>
                  <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 font-semibold">
                    Truth: "{mythsList[activeMythIndex].truth}"
                  </div>
                </div>
              </div>

              {/* Today's Safety Tip Card */}
              <div className="p-5 rounded-2xl bg-slate-900/80 border border-white/5 space-y-3">
                <div className="flex items-center gap-2 font-bold text-sky-300 text-sm">
                  <ShieldCheck className="w-4 h-4 text-sky-400" />
                  <span>Today's Safety Tip</span>
                </div>
                <p className="text-slate-200 leading-relaxed font-medium">
                  "{safetyTips[0]}"
                </p>
                <div className="text-[10px] text-slate-400 pt-2 border-t border-white/5">
                  Preventive advice to lower fall risks.
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal for Senior Workout */}
      {activeWorkoutModal && (
        <QuickActionModal activeWorkoutPlan={activeWorkoutModal} onClose={() => setActiveWorkoutModal(null)} />
      )}
    </div>
  );
};
