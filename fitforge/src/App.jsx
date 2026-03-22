import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
import LandingPage from './pages/LandingPage';
import AuthPage from './pages/AuthPage';
import TrainerDashboard from './pages/trainer/TrainerDashboard';
import TrainerClients from './pages/trainer/TrainerClients';
import TrainerPlanBuilder from './pages/trainer/TrainerPlanBuilder';
import TrainerAnalytics from './pages/trainer/TrainerAnalytics';
import ClientDashboard from './pages/client/ClientDashboard';
import ClientWorkout from './pages/client/ClientWorkout';
import ClientNutrition from './pages/client/ClientNutrition';
import ClientProgress from './pages/client/ClientProgress';
import ClientChat from './pages/client/ClientChat';
import Layout from './components/shared/Layout';
import './index.css';

function AppRoutes() {
  const { user, role } = useApp();

  if (!user) return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/auth" element={<AuthPage />} />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );

  if (role === 'trainer') return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Navigate to="/dashboard" />} />
        <Route path="dashboard" element={<TrainerDashboard />} />
        <Route path="clients" element={<TrainerClients />} />
        <Route path="plan-builder" element={<TrainerPlanBuilder />} />
        <Route path="analytics" element={<TrainerAnalytics />} />
        <Route path="*" element={<Navigate to="/dashboard" />} />
      </Route>
    </Routes>
  );

  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Navigate to="/dashboard" />} />
        <Route path="dashboard" element={<ClientDashboard />} />
        <Route path="workout" element={<ClientWorkout />} />
        <Route path="nutrition" element={<ClientNutrition />} />
        <Route path="progress" element={<ClientProgress />} />
        <Route path="chat" element={<ClientChat />} />
        <Route path="*" element={<Navigate to="/dashboard" />} />
      </Route>
    </Routes>
  );
}

export default function App() {
  return (
    <AppProvider>
      <Router>
        <AppRoutes />
      </Router>
    </AppProvider>
  );
}
