import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

const AppContext = createContext(null);
export const useApp = () => useContext(AppContext);

const DEMO_TRAINER = {
  id: 'trainer-1',
  name: 'Marcus Reid',
  email: 'marcus@fitforge.io',
  role: 'trainer',
  avatar: 'MR',
  specialization: 'Strength & Conditioning',
  clients: 12,
  rating: 4.9,
  bio: 'NASM Certified | 8 Years Experience | 200+ Transformations',
};

const DEMO_CLIENT = {
  id: 'client-1',
  name: 'Arjun Mehta',
  email: 'arjun@email.com',
  role: 'client',
  avatar: 'AM',
  trainerId: 'trainer-1',
  trainerName: 'Marcus Reid',
  goal: 'Build Muscle',
  weight: 75,
  height: 178,
  targetWeight: 82,
  age: 26,
  fitnessLevel: 'Intermediate',
  streak: 12,
  completedWorkouts: 34,
  planStartDate: '2024-01-15',
};

const DEMO_CLIENTS = [
  { id: 'client-1', name: 'Arjun Mehta', avatar: 'AM', goal: 'Muscle Gain', level: 'Intermediate', streak: 12, lastActive: '2h ago', status: 'active', weight: 75, targetWeight: 82 },
  { id: 'client-2', name: 'Priya Sharma', avatar: 'PS', goal: 'Fat Loss', level: 'Beginner', streak: 5, lastActive: '1d ago', status: 'active', weight: 68, targetWeight: 60 },
  { id: 'client-3', name: 'Ravi Nair', avatar: 'RN', goal: 'Endurance', level: 'Advanced', streak: 28, lastActive: '3h ago', status: 'active', weight: 80, targetWeight: 78 },
  { id: 'client-4', name: 'Sneha Patil', avatar: 'SP', goal: 'Toning', level: 'Beginner', streak: 0, lastActive: '3d ago', status: 'inactive', weight: 62, targetWeight: 58 },
];

const DEMO_WEEKLY_PLAN = {
  Monday: {
    type: 'Push',
    exercises: [
      { name: 'Barbell Bench Press', sets: 4, reps: '8-10', rest: 90, videoId: 'SCVCLChPQFY', muscle: 'Chest' },
      { name: 'Incline Dumbbell Press', sets: 3, reps: '10-12', rest: 75, videoId: 'StCFE8ILbHU', muscle: 'Upper Chest' },
      { name: 'Overhead Press', sets: 4, reps: '8-10', rest: 90, videoId: '2yjwXTZQDDI', muscle: 'Shoulders' },
      { name: 'Lateral Raises', sets: 3, reps: '15', rest: 60, videoId: 'FeJMK2Xh6I4', muscle: 'Side Delts' },
      { name: 'Tricep Pushdowns', sets: 3, reps: '12-15', rest: 60, videoId: '6SS6K3lAwZ8', muscle: 'Triceps' },
    ],
  },
  Tuesday: {
    type: 'Pull',
    exercises: [
      { name: 'Deadlift', sets: 4, reps: '5', rest: 120, videoId: 'op9kVnSso6Q', muscle: 'Full Back' },
      { name: 'Barbell Row', sets: 4, reps: '8-10', rest: 90, videoId: 'vT2GjY_Umpw', muscle: 'Mid Back' },
      { name: 'Pull-ups', sets: 3, reps: '6-10', rest: 90, videoId: 'eGo4IYlbE5g', muscle: 'Lats' },
      { name: 'Face Pulls', sets: 3, reps: '15', rest: 60, videoId: 'V8dZ3zL5cQQ', muscle: 'Rear Delts' },
      { name: 'Barbell Curl', sets: 3, reps: '10-12', rest: 60, videoId: 'ykJmrZ5v0Oo', muscle: 'Biceps' },
    ],
  },
  Wednesday: { type: 'Rest', exercises: [] },
  Thursday: {
    type: 'Legs',
    exercises: [
      { name: 'Back Squat', sets: 5, reps: '5', rest: 120, videoId: 'bEv6CCg2BC8', muscle: 'Quads/Glutes' },
      { name: 'Romanian Deadlift', sets: 3, reps: '10', rest: 90, videoId: 'kHSAL2bLzHo', muscle: 'Hamstrings' },
      { name: 'Leg Press', sets: 3, reps: '12', rest: 75, videoId: 'IZxyjW7MPJQ', muscle: 'Quads' },
      { name: 'Walking Lunges', sets: 3, reps: '12 each', rest: 75, videoId: 'L8fvypPrzzs', muscle: 'Legs' },
      { name: 'Calf Raises', sets: 4, reps: '20', rest: 45, videoId: 'gwLzBJYoWlI', muscle: 'Calves' },
    ],
  },
  Friday: {
    type: 'Push',
    exercises: [
      { name: 'Dumbbell Bench Press', sets: 4, reps: '10-12', rest: 75, videoId: 'QsYre__-aro', muscle: 'Chest' },
      { name: 'Arnold Press', sets: 3, reps: '10', rest: 75, videoId: 'vj2w851ZHRM', muscle: 'Shoulders' },
      { name: 'Cable Flyes', sets: 3, reps: '12-15', rest: 60, videoId: 'Iwe6AmxVf7o', muscle: 'Chest' },
      { name: 'Skull Crushers', sets: 3, reps: '10-12', rest: 60, videoId: 'd_KZxkY_5cM', muscle: 'Triceps' },
    ],
  },
  Saturday: {
    type: 'Pull',
    exercises: [
      { name: 'Lat Pulldown', sets: 4, reps: '10-12', rest: 75, videoId: 'CAwf7n6Luuc', muscle: 'Lats' },
      { name: 'Seated Cable Row', sets: 3, reps: '10-12', rest: 75, videoId: 'GZbfZ033f74', muscle: 'Mid Back' },
      { name: 'Hammer Curls', sets: 3, reps: '12', rest: 60, videoId: 'TwD-YGVP4Bk', muscle: 'Biceps/Brachialis' },
      { name: 'Shrugs', sets: 3, reps: '15', rest: 60, videoId: 'g6qbq4Lf1FI', muscle: 'Traps' },
    ],
  },
  Sunday: { type: 'Rest', exercises: [] },
};

const DEMO_MEAL_PLAN = {
  Monday: [
    { meal: 'Breakfast', time: '7:30 AM', name: 'Oats + Eggs + Banana', cals: 520, protein: 32, carbs: 65, fat: 12, items: ['1 cup oats', '3 whole eggs', '1 banana', '1 tbsp honey'] },
    { meal: 'Lunch', time: '1:00 PM', name: 'Chicken Rice Bowl', cals: 680, protein: 48, carbs: 72, fat: 16, items: ['200g chicken breast', '1.5 cups brown rice', 'Mixed vegetables', 'Olive oil'] },
    { meal: 'Pre-Workout', time: '4:30 PM', name: 'Protein Shake + Apple', cals: 280, protein: 28, carbs: 30, fat: 4, items: ['1 scoop whey protein', '1 medium apple', '250ml milk'] },
    { meal: 'Dinner', time: '8:00 PM', name: 'Salmon + Sweet Potato', cals: 620, protein: 44, carbs: 55, fat: 18, items: ['180g salmon', '1 large sweet potato', 'Broccoli', 'Lemon'] },
  ],
};

const DEMO_PROGRESS = [
  { week: 'W1', weight: 75, muscle: 34, fat: 18 },
  { week: 'W2', weight: 75.5, muscle: 34.5, fat: 17.8 },
  { week: 'W3', weight: 76, muscle: 35.2, fat: 17.5 },
  { week: 'W4', weight: 76.8, muscle: 36, fat: 17.1 },
  { week: 'W5', weight: 77.2, muscle: 36.8, fat: 16.8 },
  { week: 'W6', weight: 77.5, muscle: 37.5, fat: 16.5 },
];

const DEMO_NOTIFICATIONS = [
  { id: 1, type: 'workout', title: 'Time to train!', body: "Push day starts in 30 min. Don't skip!", time: '4:30 PM', read: false },
  { id: 2, type: 'meal', title: 'Pre-workout meal', body: 'Have your protein shake + apple now.', time: '4:00 PM', read: false },
  { id: 3, type: 'trainer', title: 'Trainer note from Marcus', body: 'Great work this week! Increase bench by 2.5kg on Monday.', time: 'Yesterday', read: true },
  { id: 4, type: 'milestone', title: 'Streak unlocked!', body: "12 days consistent. You're on fire!", time: '2d ago', read: true },
];

export function AppProvider({ children }) {
  const [user, setUser] = useState(null);
  const [role, setRole] = useState(null);
  const [clients] = useState(DEMO_CLIENTS);
  const [weeklyPlan] = useState(DEMO_WEEKLY_PLAN);
  const [mealPlan] = useState(DEMO_MEAL_PLAN);
  const [progress] = useState(DEMO_PROGRESS);
  const [notifications, setNotifications] = useState(DEMO_NOTIFICATIONS);
  const [chatMessages, setChatMessages] = useState([
    { id: 1, role: 'assistant', content: "Hey Arjun! I'm your AI coach. I can answer questions about your workouts, nutrition, form, recovery — anything. What's on your mind?", time: '10:00 AM' }
  ]);
  const [completedWorkouts, setCompletedWorkouts] = useState({});
  const [activeDay, setActiveDay] = useState('Monday');

  useEffect(() => {
    const days = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
    setActiveDay(days[new Date().getDay()] || 'Monday');
  }, []);

  const login = useCallback((selectedRole) => {
    if (selectedRole === 'trainer') {
      setUser(DEMO_TRAINER);
      setRole('trainer');
    } else {
      setUser(DEMO_CLIENT);
      setRole('client');
    }
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    setRole(null);
  }, []);

  const markNotificationRead = useCallback((id) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  }, []);

  const addChatMessage = useCallback((msg) => {
    setChatMessages(prev => [...prev, { id: Date.now(), ...msg, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }]);
  }, []);

  const toggleExerciseDone = useCallback((day, exerciseName) => {
    setCompletedWorkouts(prev => {
      const dayDone = prev[day] || {};
      return { ...prev, [day]: { ...dayDone, [exerciseName]: !dayDone[exerciseName] } };
    });
  }, []);

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <AppContext.Provider value={{
      user, role, login, logout,
      clients, weeklyPlan, mealPlan, progress,
      notifications, unreadCount, markNotificationRead,
      chatMessages, addChatMessage,
      completedWorkouts, toggleExerciseDone,
      activeDay, setActiveDay,
      clientData: DEMO_CLIENT,
      trainerData: DEMO_TRAINER,
    }}>
      {children}
    </AppContext.Provider>
  );
}
