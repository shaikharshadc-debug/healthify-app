import React, { useState } from 'react';
import { MOCK_FOOD_DATABASE } from '../../data/mockData';
import { FoodItem } from '../../types';
import { useAuth } from '../../context/AuthContext';
import { Utensils, Search, Plus, Droplet, Sparkles, Flame, CheckCircle, PieChart, ChevronRight } from 'lucide-react';
import { ProgressRing } from '../ui/ProgressRing';

export const NutritionView: React.FC = () => {
  const { user, mealLogs, logMealItem, logWater } = useAuth();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeMealTab, setActiveMealTab] = useState<'breakfast' | 'lunch' | 'dinner' | 'snack'>('breakfast');

  // Custom meal input modal
  const [customFoodModalOpen, setCustomFoodModalOpen] = useState(false);
  const [customName, setCustomName] = useState('');
  const [customCalories, setCustomCalories] = useState('350');
  const [customProtein, setCustomProtein] = useState('25');
  const [customCarbs, setCustomCarbs] = useState('40');
  const [customFats, setCustomFats] = useState('10');

  const foodCategories = [
    { id: 'all', label: 'All Items' },
    { id: 'Indian', label: 'Indian Cuisine' },
    { id: 'International', label: 'Global Meals' },
    { id: 'Fitness Meal', label: 'Fitness High Protein' },
    { id: 'Snack', label: 'Snacks & Beverages' },
  ];

  const filteredFoods = MOCK_FOOD_DATABASE.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCat = selectedCategory === 'all' ? true : item.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  const handleAddMealLog = (item: FoodItem) => {
    logMealItem(activeMealTab, item);
  };

  const handleAddCustomFood = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customName.trim()) return;

    const customItem: FoodItem = {
      id: `custom_${Date.now()}`,
      name: customName,
      category: 'Fitness Meal',
      servingSize: '1 Serving',
      calories: parseInt(customCalories) || 300,
      proteinGrams: parseFloat(customProtein) || 20,
      carbsGrams: parseFloat(customCarbs) || 30,
      fatsGrams: parseFloat(customFats) || 10,
    };

    logMealItem(activeMealTab, customItem, '1 Serving');
    setCustomName('');
    setCustomFoodModalOpen(false);
  };

  const getMealTypeLogs = (type: 'breakfast' | 'lunch' | 'dinner' | 'snack') =>
    mealLogs.filter((m) => m.mealType === type);

  const calPercent = Math.min(100, Math.round((user.metrics.caloriesConsumedToday / user.metrics.targetCaloriesConsumed) * 100));
  const proteinPercent = Math.min(100, Math.round((user.metrics.proteinGramsToday / user.metrics.targetProteinGrams) * 100));
  const carbsPercent = Math.min(100, Math.round((user.metrics.carbsGramsToday / user.metrics.targetCarbsGrams) * 100));
  const fatsPercent = Math.min(100, Math.round((user.metrics.fatsGramsToday / user.metrics.targetFatsGrams) * 100));

  return (
    <div className="space-y-6 pb-16">
      {/* Header Banner */}
      <div className="glass-panel p-6 rounded-3xl border border-white/10 relative overflow-hidden shadow-2xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-500/15 border border-violet-500/30 text-violet-300 text-xs font-semibold mb-2">
              <Utensils className="w-3.5 h-3.5" />
              <span>Nutrition & Caloric Balance Engine</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black font-heading text-white">Daily Macronutrients & Hydration</h1>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              Search Indian and international database items to track protein, carbs, fats, and water intake.
            </p>
          </div>

          <button
            onClick={() => setCustomFoodModalOpen(true)}
            className="px-4 py-2.5 rounded-xl logo-gradient-bg text-white text-xs font-bold shadow-lg hover:scale-105 transition-transform flex items-center justify-center gap-2"
          >
            <Plus className="w-4 h-4" />
            <span>Add Custom Meal</span>
          </button>
        </div>
      </div>

      {/* Daily Nutrition Dashboard Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Main Calorie Ring */}
        <div className="md:col-span-1 glass-panel p-5 rounded-3xl border border-white/10 flex flex-col items-center justify-center text-center space-y-2">
          <ProgressRing progressPercent={calPercent} radius={60} strokeWidth={10} colorGradient="brand">
            <div className="text-center">
              <div className="text-xl font-black font-heading text-white">{user.metrics.caloriesConsumedToday}</div>
              <div className="text-[10px] text-slate-400 font-semibold uppercase">of {user.metrics.targetCaloriesConsumed} kcal</div>
            </div>
          </ProgressRing>
          <div className="text-xs font-bold text-slate-200 mt-1">Daily Energy Intake</div>
        </div>

        {/* Macro Progress Bars */}
        <div className="md:col-span-3 glass-panel p-5 rounded-3xl border border-white/10 space-y-4 flex flex-col justify-center">
          <div className="text-xs font-bold text-slate-300 uppercase tracking-wider">Macronutrient Target Balance</div>

          {/* Protein Bar */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs font-semibold">
              <span className="text-violet-300">Protein ({user.metrics.proteinGramsToday}g / {user.metrics.targetProteinGrams}g)</span>
              <span className="text-violet-400 font-bold">{proteinPercent}%</span>
            </div>
            <div className="w-full h-2.5 rounded-full bg-slate-800 p-0.5 border border-white/5">
              <div className="h-full rounded-full bg-gradient-to-r from-violet-500 to-indigo-400 transition-all duration-500" style={{ width: `${proteinPercent}%` }} />
            </div>
          </div>

          {/* Carbs Bar */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs font-semibold">
              <span className="text-amber-300">Carbohydrates ({user.metrics.carbsGramsToday}g / {user.metrics.targetCarbsGrams}g)</span>
              <span className="text-amber-400 font-bold">{carbsPercent}%</span>
            </div>
            <div className="w-full h-2.5 rounded-full bg-slate-800 p-0.5 border border-white/5">
              <div className="h-full rounded-full bg-gradient-to-r from-amber-500 to-yellow-300 transition-all duration-500" style={{ width: `${carbsPercent}%` }} />
            </div>
          </div>

          {/* Fats Bar */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs font-semibold">
              <span className="text-emerald-300">Healthy Fats ({user.metrics.fatsGramsToday}g / {user.metrics.targetFatsGrams}g)</span>
              <span className="text-emerald-400 font-bold">{fatsPercent}%</span>
            </div>
            <div className="w-full h-2.5 rounded-full bg-slate-800 p-0.5 border border-white/5">
              <div className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-300 transition-all duration-500" style={{ width: `${fatsPercent}%` }} />
            </div>
          </div>
        </div>
      </div>

      {/* Hydration Tracker Section */}
      <div className="glass-panel p-5 rounded-3xl border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 flex items-center justify-center text-xl shrink-0">
            💧
          </div>
          <div>
            <div className="text-xs text-slate-400 uppercase font-bold tracking-wider">Hydration Tracker</div>
            <div className="text-lg font-black text-white">
              {user.metrics.waterIntakeLiters} L <span className="text-xs font-normal text-slate-400">/ {user.metrics.targetWaterLiters} L Target</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <button
            onClick={() => logWater(0.25)}
            className="flex-1 sm:flex-none px-4 py-2 rounded-xl bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 text-xs font-bold hover:bg-cyan-500/30 transition-colors"
          >
            + 250ml Glass
          </button>
          <button
            onClick={() => logWater(0.5)}
            className="flex-1 sm:flex-none px-4 py-2 rounded-xl bg-cyan-600 text-white text-xs font-bold shadow-lg hover:scale-105 transition-transform"
          >
            + 500ml Bottle
          </button>
        </div>
      </div>

      {/* Food Database & Logged Meals Two-Column Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Column: Food Search Database */}
        <div className="glass-panel p-5 rounded-3xl border border-white/10 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold font-heading text-white">Searchable Food Database</h2>
            <span className="text-[10px] text-slate-400">{filteredFoods.length} Items</span>
          </div>

          {/* Search bar */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Paneer, Chicken, Oats, Dal, Whey..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900/90 border border-white/10 text-xs text-white placeholder-slate-500 outline-none focus:border-violet-500"
            />
          </div>

          {/* Category Tabs */}
          <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-none text-xs">
            {foodCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3 py-1.5 rounded-xl font-medium whitespace-nowrap transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-violet-600 text-white font-bold'
                    : 'bg-slate-900 text-slate-400 hover:text-slate-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Food Item Cards List */}
          <div className="space-y-2.5 max-h-96 overflow-y-auto pr-1">
            {filteredFoods.map((food) => (
              <div
                key={food.id}
                className="p-3 rounded-2xl bg-slate-900/60 border border-white/5 hover:border-violet-500/30 flex items-center justify-between gap-3 transition-colors"
              >
                <div>
                  <div className="font-bold text-xs text-slate-100">{food.name}</div>
                  <div className="text-[10px] text-slate-400 mt-0.5">
                    {food.servingSize} • {food.calories} kcal | P: {food.proteinGrams}g C: {food.carbsGrams}g F: {food.fatsGrams}g
                  </div>
                </div>

                <button
                  onClick={() => handleAddMealLog(food)}
                  className="px-3 py-1.5 rounded-xl bg-violet-600/30 text-violet-300 border border-violet-500/40 text-xs font-bold hover:bg-violet-600 hover:text-white transition-all shrink-0 flex items-center gap-1"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Log</span>
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Logged Meals History */}
        <div className="glass-panel p-5 rounded-3xl border border-white/10 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold font-heading text-white">Today's Logged Meals</h2>
            <span className="text-[10px] text-violet-300 font-semibold bg-violet-500/20 px-2 py-0.5 rounded-full">
              {mealLogs.length} Meals Logged
            </span>
          </div>

          {/* Meal Type Tabs */}
          <div className="grid grid-cols-4 gap-1 p-1 bg-slate-950 rounded-2xl text-xs">
            {(['breakfast', 'lunch', 'dinner', 'snack'] as const).map((m) => (
              <button
                key={m}
                onClick={() => setActiveMealTab(m)}
                className={`py-2 rounded-xl capitalize font-bold transition-all ${
                  activeMealTab === m ? 'bg-violet-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {m}
              </button>
            ))}
          </div>

          {/* Logged Meal Cards */}
          <div className="space-y-2 max-h-96 overflow-y-auto pr-1">
            {getMealTypeLogs(activeMealTab).length === 0 ? (
              <div className="p-8 rounded-2xl border border-dashed border-white/10 text-center space-y-3">
                <p className="text-xs text-slate-400 max-w-xs mx-auto">
                  Log your first meal to calculate daily macronutrients.
                </p>
                <button
                  onClick={() => setCustomFoodModalOpen(true)}
                  className="px-4 py-2 rounded-xl logo-gradient-bg text-white text-xs font-bold shadow-lg"
                >
                  Add Meal
                </button>
              </div>
            ) : (
              getMealTypeLogs(activeMealTab).map((item) => (
                <div key={item.id} className="p-3 rounded-2xl bg-slate-900/80 border border-white/5 flex items-center justify-between text-xs">
                  <div>
                    <div className="font-bold text-slate-100">{item.foodName}</div>
                    <div className="text-[10px] text-slate-400">
                      Logged at {item.loggedAt} • P:{item.proteinGrams}g C:{item.carbsGrams}g F:{item.fatsGrams}g
                    </div>
                  </div>
                  <span className="font-black text-amber-400">{item.calories} kcal</span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Custom Food Modal */}
      {customFoodModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl">
          <div className="w-full max-w-md glass-panel rounded-3xl p-6 space-y-4 relative">
            <h3 className="text-xl font-bold font-heading text-white">Log Custom Food Item</h3>
            <form onSubmit={handleAddCustomFood} className="space-y-3 text-xs">
              <div>
                <label className="text-slate-300 font-semibold block mb-1">Food Name</label>
                <input
                  type="text"
                  value={customName}
                  onChange={(e) => setCustomName(e.target.value)}
                  placeholder="e.g. Homemade Protein Bowl"
                  className="w-full p-2.5 rounded-xl bg-slate-900 border border-white/10 text-white outline-none"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-slate-300 font-semibold block mb-1">Calories (kcal)</label>
                  <input
                    type="number"
                    value={customCalories}
                    onChange={(e) => setCustomCalories(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-slate-900 border border-white/10 text-white outline-none"
                  />
                </div>
                <div>
                  <label className="text-slate-300 font-semibold block mb-1">Protein (g)</label>
                  <input
                    type="number"
                    value={customProtein}
                    onChange={(e) => setCustomProtein(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-slate-900 border border-white/10 text-white outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-slate-300 font-semibold block mb-1">Carbs (g)</label>
                  <input
                    type="number"
                    value={customCarbs}
                    onChange={(e) => setCustomCarbs(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-slate-900 border border-white/10 text-white outline-none"
                  />
                </div>
                <div>
                  <label className="text-slate-300 font-semibold block mb-1">Fats (g)</label>
                  <input
                    type="number"
                    value={customFats}
                    onChange={(e) => setCustomFats(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-slate-900 border border-white/10 text-white outline-none"
                  />
                </div>
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setCustomFoodModalOpen(false)}
                  className="flex-1 py-2.5 rounded-xl bg-slate-800 text-slate-300 font-bold"
                >
                  Cancel
                </button>
                <button type="submit" className="flex-1 py-2.5 rounded-xl logo-gradient-bg text-white font-bold shadow-lg">
                  Save Meal Log
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
