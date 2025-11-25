import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Welcome, CreateAccount, HealthIntake, Subscription, Dashboard, WorkoutPlayer, VideoLibrary, DietPlan, Tracker } from './pages';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <Routes>
        <Route path="/" element={<Welcome />} />
        <Route path="/create-account" element={<CreateAccount />} />
        <Route path="/health-intake" element={<HealthIntake />} />
        <Route path="/subscription" element={<Subscription />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/workout/:id" element={<WorkoutPlayer />} />
        <Route path="/library" element={<VideoLibrary />} />
        <Route path="/diet" element={<DietPlan />} />
        <Route path="/tracker" element={<Tracker />} />
      </Routes>
    </div>
  );
}

export default App;
