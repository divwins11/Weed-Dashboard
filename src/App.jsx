import React from 'react';
import { DashboardProvider } from './context/DashboardContext';
import Dashboard from './pages/Dashboard/Dashboard';
import './index.css';

function App() {
  return (
    <DashboardProvider>
      <Dashboard />
    </DashboardProvider>
  );
}

export default App;
